export type VoiceGender = 'female' | 'male';

export const VOICE_PERSONAS: Record<VoiceGender, { name: string; label: string; style: string }> = {
  male: { name: 'Hiroyuki Sanada', label: 'Hiroyuki Sanada (Pria)', style: 'Bariton & berwibawa' },
  female: { name: 'Minami Hamabe', label: 'Minami Hamabe (Wanita)', style: 'Jernih & natural' },
};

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

export function speakJapanese(
  text: string,
  options: {
    gender?: VoiceGender;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  } = {}
): void {
  const { gender = 'female', rate, onStart, onEnd } = options;

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onStart?.();
    setTimeout(() => onEnd?.(), 600);
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  // Hiroyuki Sanada persona: measured, authoritative cadence; Minami Hamabe persona: crisp, natural cadence
  utterance.rate = rate ?? (gender === 'male' ? 0.90 : 0.96);

  const voices = loadVoices();
  const jpVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));

  if (jpVoices.length > 0) {
    const femaleHints = ['nanami', 'haruka', 'kyoko', 'o-ren', 'ayumi', 'female', 'woman', 'google 日本語'];
    const maleHints = ['keita', 'ichiro', 'otoya', 'daichi', 'male', 'man'];

    const hints = gender === 'male' ? maleHints : femaleHints;
    const matched = jpVoices.find((v) =>
      hints.some((h) => v.name.toLowerCase().includes(h))
    );

    if (matched) {
      utterance.voice = matched;
      utterance.pitch = gender === 'male' ? 0.85 : 1.08;
    } else {
      utterance.voice = jpVoices[0];
      utterance.pitch = gender === 'male' ? 0.68 : 1.16;
    }
  } else {
    utterance.pitch = gender === 'male' ? 0.68 : 1.16;
  }

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
}

export function playFeedbackTone(type: 'correct' | 'wrong' | 'stamp'): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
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
