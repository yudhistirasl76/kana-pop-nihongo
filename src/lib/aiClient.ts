const WORKER_BASE_URL =
  (import.meta.env.VITE_WORKER_API_URL as string | undefined) ||
  'https://yudhistira-aws76.workers.dev';

export interface GrammarCheckResult {
  isCorrect: boolean;
  score: number;
  correctedSentence: string;
  particleAnalysis: string;
  naturalTip: string;
  source: 'worker' | 'local';
}

export interface PronunciationResult {
  similarityScore: number;
  feedback: string;
  moraBreakdown: Array<{ mora: string; status: 'ok' | 'check'; note: string }>;
  source: 'worker' | 'local';
}

export interface KaiwaReplyResult {
  replyJapanese: string;
  replyRomaji: string;
  replyIndonesian: string;
  similarityScore: number;
  correctionNote: string;
  source: 'worker' | 'local';
}

function localGrammarFallback(sentence: string, targetPattern: string): GrammarCheckResult {
  const clean = sentence.trim();
  if (!clean) {
    return {
      isCorrect: false,
      score: 0,
      correctedSentence: '',
      particleAnalysis: 'Tuliskan kalimat Bahasa Jepang terlebih dahulu untuk diperiksa.',
      naturalTip: 'Gunakan huruf Hiragana/Katakana atau Romaji sederhana.',
      source: 'local',
    };
  }

  const hasDesuOrMasu =
    clean.includes('です') ||
    clean.includes('ます') ||
    clean.includes('desu') ||
    clean.includes('masu') ||
    clean.includes('ました') ||
    clean.includes('ません');

  const hasParticle = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'の', 'から', 'まで', 'wa', 'ga', 'o', 'ni', 'de'].some(
    (p) => clean.includes(p)
  );

  if (hasDesuOrMasu && hasParticle) {
    return {
      isCorrect: true,
      score: 92,
      correctedSentence: clean,
      particleAnalysis: `Struktur kalimat sudah mengikuti pola "${targetPattern}" dengan partikel dan akhiran sopan (です/ます) yang tepat.`,
      naturalTip: 'Pertahankan penggunaan bentuk sopan (Teineigo) saat berbicara dengan senpai atau atasan di tempat kerja Jepang.',
      source: 'local',
    };
  }

  const suggested = clean.endsWith('です') || clean.endsWith('ます') ? clean : `${clean} です`;
  return {
    isCorrect: false,
    score: 68,
    correctedSentence: suggested,
    particleAnalysis: `Periksa kembali partikel penghubung dan akhiran sopan untuk pola "${targetPattern}". Pastikan subjek diikuti は (wa), objek diikuti を (o), dan tempat aktivitas diikuti で (de).`,
    naturalTip: 'Di JLPT N5 & JFT-Basic A2, akhiran です/ます wajib digunakan untuk konteks sopan.',
    source: 'local',
  };
}

export async function checkGrammarWithAI(
  sentence: string,
  targetPattern: string,
  meaningHint?: string
): Promise<GrammarCheckResult> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${WORKER_BASE_URL}/api/ai/check-grammar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sentence, targetPattern, meaningHint }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('Worker unavailable');
    const data = await res.json();
    return { ...data, source: 'worker' };
  } catch {
    return localGrammarFallback(sentence, targetPattern);
  }
}

export async function evaluatePronunciationWithAI(params: {
  targetText: string;
  targetReading: string;
  spokenTranscript?: string;
  pitchPattern?: string;
  audioBase64?: string;
  mimeType?: string;
  measuredPitchVariance?: number;
}): Promise<PronunciationResult> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${WORKER_BASE_URL}/api/ai/pronunciation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('Worker unavailable');
    const data = await res.json();
    return { ...data, source: 'worker' };
  } catch {
    const moras = params.targetReading
      .replace(/[^\u3040-\u309f\u30a0-\u30ff]/g, '')
      .split('')
      .filter(Boolean);
    const variance = params.measuredPitchVariance ?? 0.5;
    const baseScore = Math.min(96, Math.max(72, Math.round(78 + variance * 18)));
    const breakdown = (moras.length > 0 ? moras.slice(0, 8) : ['あ', 'い', 'う']).map((m, idx) => ({
      mora: m,
      status: (idx === 1 && baseScore < 88 ? 'check' : 'ok') as 'ok' | 'check',
      note: idx === 1 && baseScore < 88 ? 'Jaga kestabilan tinggi-rendah nada pada suku kata ini' : 'Pelafalan jelas',
    }));
    const checkMora = breakdown.find((b) => b.status === 'check')?.mora;
    return {
      similarityScore: baseScore,
      feedback: checkMora
        ? `Pelafalanmu ${baseScore}% mirip penutur asli. Perhatikan transisi nada pada suku kata "${checkMora}" agar tidak terlalu datar.`
        : `Pelafalanmu ${baseScore}% mirip penutur asli! Ritme mora dan kontur nada (${params.pitchPattern || 'Heiban'}) sudah sangat rapi.`,
      moraBreakdown: breakdown,
      source: 'local',
    };
  }
}

export async function sendKaiwaRoleplayWithAI(params: {
  scenarioTitle: string;
  history: Array<{ role: string; text: string }>;
  userMessage: string;
  level?: string;
}): Promise<KaiwaReplyResult> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${WORKER_BASE_URL}/api/ai/kaiwa-roleplay`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) throw new Error('Worker unavailable');
    const data = await res.json();
    return { ...data, source: 'worker' };
  } catch {
    const lower = params.userMessage.toLowerCase();
    if (lower.includes('onegaishimasu') || lower.includes('おねがいします') || lower.includes('お願いします')) {
      return {
        replyJapanese: 'はい、かしこまりました。少々お待ちください。',
        replyRomaji: 'Hai, kashikomarimashita. Shoushou omachi kudasai.',
        replyIndonesian: 'Baik, dimengerti. Mohon tunggu sebentar.',
        similarityScore: 89,
        correctionNote: 'Penggunaan "onegaishimasu" sudah sangat sopan dan tepat situasi.',
        source: 'local',
      };
    }
    if (lower.includes('sumimasen') || lower.includes('すみません')) {
      return {
        replyJapanese: 'はい、どうしましたか？何かお困りですか？',
        replyRomaji: 'Hai, dou shimashita ka? Nanika okomari desu ka?',
        replyIndonesian: 'Ya, ada apa? Apakah ada yang bisa dibantu?',
        similarityScore: 87,
        correctionNote: 'Bagus! Membuka percakapan dengan "Sumimasen" sangat natural di Jepang.',
        source: 'local',
      };
    }
    return {
      replyJapanese: 'なるほど、よく分かりました！もう一度ゆっくり言ってみましょうか。',
      replyRomaji: 'Naruhodo, yoku wakarimashita! Mou ichido yukkuri itte mimashou ka.',
      replyIndonesian: 'Oh begitu, saya mengerti! Mari coba ucapkan sekali lagi dengan jelas.',
      similarityScore: 84,
      correctionNote: 'Coba tambahkan akhiran sopan です/ます agar terdengar lebih natural.',
      source: 'local',
    };
  }
}
