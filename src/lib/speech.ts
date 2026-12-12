export type VoiceGender = 'female' | 'male';

const WORKER_BASE_URL =
  (import.meta.env.VITE_WORKER_API_URL as string | undefined) ||
  'https://yudhistira-aws76.workers.dev';

const IDB_NAME = 'kana_pop_tts_cache_v1';
const IDB_STORE = 'audio_blobs';

const memoryAudioCache = new Map<string, string>();
let activeAudioEl: HTMLAudioElement | null = null;
let sharedAudioCtx: AudioContext | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) cachedVoices = voices;
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

// IndexedDB helpers for instant audio replay
function openTtsDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function getCachedBlobFromIdb(key: string): Promise<Blob | null> {
  const db = await openTtsDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve((req.result as Blob) || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function saveBlobToIdb(key: string, blob: Blob): Promise<void> {
  const db = await openTtsDb();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put(blob, key);
  } catch {
    // Ignore IDB quota errors
  }
}

/**
 * Web Audio API BiquadFilterNode post-processing for Male mode:
 * +3dB low-shelf boost at 180Hz and -3dB high-shelf roll-off above 4500Hz
 * to remove metallic/tinny resonance.
 */
function attachMaleBaritoneEq(audio: HTMLAudioElement): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }

    const source = sharedAudioCtx.createMediaElementSource(audio);

    const lowShelf = sharedAudioCtx.createBiquadFilter();
    lowShelf.type = 'lowshelf';
    lowShelf.frequency.value = 180;
    lowShelf.gain.value = 3;

    const highShelf = sharedAudioCtx.createBiquadFilter();
    highShelf.type = 'highshelf';
    highShelf.frequency.value = 4500;
    highShelf.gain.value = -3;

    source.connect(lowShelf);
    lowShelf.connect(highShelf);
    highShelf.connect(sharedAudioCtx.destination);
  } catch {
    // Fallback to direct <audio> playback if MediaElementSource cannot attach
  }
}

/**
 * Strict Fallback Rule:
 * Explicitly filter for known MALE Japanese voices (Otoya, Ichiro, Keita, Naoki, Hattori, Male).
 * NEVER fall back to Kyoko, Haruka, Nanami, or Google 日本語 when Male mode is selected.
 */
function findStrictFallbackVoice(gender: VoiceGender): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  const jpVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
  if (jpVoices.length === 0) return null;

  const explicitMaleHints = ['otoya', 'ichiro', 'keita', 'naoki', 'hattori', 'male'];
  const forbiddenFemaleForMale = ['kyoko', 'haruka', 'nanami', 'ayumi', 'sayaka', 'o-ren', 'google', 'female', 'woman'];

  if (gender === 'male') {
    const maleVoice = jpVoices.find((v) => {
      const lower = v.name.toLowerCase();
      const isMale = explicitMaleHints.some((h) => lower.includes(h));
      const isForbidden = forbiddenFemaleForMale.some((f) => lower.includes(f));
      return isMale && !isForbidden;
    });
    return maleVoice || null;
  }

  const femaleVoice = jpVoices.find((v) =>
    ['nanami', 'kyoko', 'haruka', 'ayumi', 'sayaka', 'google', 'female'].some((h) =>
      v.name.toLowerCase().includes(h)
    )
  );
  return femaleVoice || jpVoices[0];
}

function speakWithStrictFallback(
  text: string,
  gender: VoiceGender,
  rateOverride?: number,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onStart?.();
    setTimeout(() => onEnd?.(), 400);
    return;
  }

  const voice = findStrictFallbackVoice(gender);

  // Strict rule: never play a female OS voice when Male mode is selected
  if (gender === 'male' && !voice) {
    console.warn('[KANA-POP Audio] Tidak ada voice Pria OS yang tersedia dan Worker /api/tts tidak terjangkau.');
    onStart?.();
    setTimeout(() => onEnd?.(), 300);
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  if (voice) utterance.voice = voice;
  utterance.pitch = gender === 'male' ? 0.92 : 0.98;
  utterance.rate = rateOverride ?? (gender === 'male' ? 0.92 : 0.95);

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
}

export async function speakJapanese(
  text: string,
  options: {
    gender?: VoiceGender;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  } = {}
): Promise<void> {
  const { gender = 'female', rate, onStart, onEnd } = options;
  const cleanText = text.trim();
  if (!cleanText) return;

  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }

  const cacheKey = `${gender}:${cleanText}`;

  const playBlobUrl = (blobUrl: string) => {
    const audio = new Audio(blobUrl);
    audio.crossOrigin = 'anonymous';
    if (rate) audio.playbackRate = rate;
    if (gender === 'male') {
      attachMaleBaritoneEq(audio);
    }
    activeAudioEl = audio;
    audio.onplay = () => onStart?.();
    audio.onended = () => {
      activeAudioEl = null;
      onEnd?.();
    };
    audio.onerror = () => {
      activeAudioEl = null;
      speakWithStrictFallback(cleanText, gender, rate, onStart, onEnd);
    };
    audio.play().catch(() => {
      speakWithStrictFallback(cleanText, gender, rate, onStart, onEnd);
    });
  };

  // 1. Instant memory cache
  const memUrl = memoryAudioCache.get(cacheKey);
  if (memUrl) {
    playBlobUrl(memUrl);
    return;
  }

  // 2. Instant IndexedDB cache
  const idbBlob = await getCachedBlobFromIdb(cacheKey);
  if (idbBlob && idbBlob.size > 0) {
    const url = URL.createObjectURL(idbBlob);
    memoryAudioCache.set(cacheKey, url);
    playBlobUrl(url);
    return;
  }

  // 3. Fetch from Cloudflare Worker /api/tts (Gemini 2.5 Flash Audio / Cloud Neural TTS)
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(`${WORKER_BASE_URL}/api/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleanText, gender }),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) throw new Error(`Worker TTS failed (${res.status})`);
    const blob = await res.blob();
    if (!blob || blob.size === 0) throw new Error('Empty audio blob');

    await saveBlobToIdb(cacheKey, blob);
    const blobUrl = URL.createObjectURL(blob);
    memoryAudioCache.set(cacheKey, blobUrl);
    playBlobUrl(blobUrl);
  } catch {
    speakWithStrictFallback(cleanText, gender, rate, onStart, onEnd);
  }
}

export function playFeedbackTone(type: 'correct' | 'wrong' | 'stamp'): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.start(now);
      osc.stop(now + 0.32);
    } else if (type === 'stamp') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.12);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.14);
    } else {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(185, now + 0.12);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch {
    // Ignore audio context restriction errors
  }
}
