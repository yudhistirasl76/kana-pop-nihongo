export type VoiceGender = 'female' | 'male';

const WORKER_BASE_URL =
  (import.meta.env.VITE_WORKER_API_URL as string | undefined) ||
  'https://yudhistira-aws76.workers.dev';

const audioCache = new Map<string, string>();
let activeAudioEl: HTMLAudioElement | null = null;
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

function selectJapaneseVoice(gender: VoiceGender): {
  voice: SpeechSynthesisVoice | null;
  pitch: number;
  rate: number;
} {
  const voices = loadVoices();
  const jpVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));

  if (jpVoices.length === 0) {
    return {
      voice: null,
      pitch: gender === 'male' ? 0.78 : 1.06,
      rate: gender === 'male' ? 0.88 : 0.96,
    };
  }

  const femaleHints = ['nanami', 'haruka', 'kyoko', 'o-ren', 'ayumi', 'sayaka', 'female', 'woman'];
  const maleHints = ['keita', 'otoya', 'ichiro', 'daichi', 'hattori', 'takumi', 'kenji', 'male', 'man'];

  if (gender === 'male') {
    // 1. Prefer genuine adult male Japanese voice
    const exactMale = jpVoices.find((v) =>
      maleHints.some((h) => v.name.toLowerCase().includes(h))
    );
    if (exactMale) {
      return { voice: exactMale, pitch: 0.90, rate: 0.88 };
    }

    // 2. Prefer local non-female voice (Google cloud voice ignores pitch and stays high-pitched female)
    const localNonFemale = jpVoices.find(
      (v) =>
        v.localService &&
        !femaleHints.some((h) => v.name.toLowerCase().includes(h))
    );
    if (localNonFemale) {
      return { voice: localNonFemale, pitch: 0.78, rate: 0.88 };
    }

    // 3. Fallback to any local voice (respects pitch shifting) before remote cloud voices
    const anyLocal = jpVoices.find((v) => v.localService);
    if (anyLocal) {
      return { voice: anyLocal, pitch: 0.76, rate: 0.88 };
    }

    return { voice: jpVoices[0], pitch: 0.76, rate: 0.88 };
  }

  // Female voice selection
  const exactFemale = jpVoices.find((v) =>
    femaleHints.some((h) => v.name.toLowerCase().includes(h))
  );
  if (exactFemale) {
    return { voice: exactFemale, pitch: 1.04, rate: 0.96 };
  }

  return { voice: jpVoices[0], pitch: 1.06, rate: 0.96 };
}

function speakWithWebSpeech(
  text: string,
  gender: VoiceGender,
  rateOverride?: number,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onStart?.();
    setTimeout(() => onEnd?.(), 600);
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';

  const { voice, pitch, rate } = selectJapaneseVoice(gender);
  if (voice) utterance.voice = voice;
  utterance.pitch = pitch;
  utterance.rate = rateOverride ?? rate;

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
    if (rate) audio.playbackRate = rate;
    else if (gender === 'male') audio.playbackRate = 0.94;
    activeAudioEl = audio;
    audio.onplay = () => onStart?.();
    audio.onended = () => {
      activeAudioEl = null;
      onEnd?.();
    };
    audio.onerror = () => {
      activeAudioEl = null;
      speakWithWebSpeech(cleanText, gender, rate, onStart, onEnd);
    };
    audio.play().catch(() => {
      speakWithWebSpeech(cleanText, gender, rate, onStart, onEnd);
    });
  };

  const cachedUrl = audioCache.get(cacheKey);
  if (cachedUrl) {
    playBlobUrl(cachedUrl);
    return;
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${WORKER_BASE_URL}/api/tts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleanText, gender }),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) throw new Error('TTS unavailable');
    const blob = await res.blob();
    if (!blob || blob.size === 0) throw new Error('Empty audio');
    const blobUrl = URL.createObjectURL(blob);
    audioCache.set(cacheKey, blobUrl);
    playBlobUrl(blobUrl);
  } catch {
    speakWithWebSpeech(cleanText, gender, rate, onStart, onEnd);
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
