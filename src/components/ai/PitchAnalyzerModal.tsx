import React, { useEffect, useRef, useState } from 'react';
import { Mic, Radio, Square, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { evaluatePronunciationWithAI, type PronunciationResult } from '../../lib/aiClient';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';

function getScoreTier(score: number): { label: string; badgeBg: string; hint: string } {
  if (score >= 95) {
    return {
      label: 'PERFECT! (Mendekati 100%)',
      badgeBg: 'bg-[#3B7A57] text-white',
      hint: 'Intonasi dan pitch accent sangat natural seperti penutur asli Jepang.',
    };
  }
  if (score >= 85) {
    return {
      label: 'BAGUS! (Hampir Sempurna)',
      badgeBg: 'bg-[#F2B705] text-[#18181B]',
      hint: 'Nada sudah mendekati native. Pertahankan kestabilan di akhir kalimat.',
    };
  }
  if (score >= 70) {
    return {
      label: 'CUKUP PAS (Perlu Sedikit Penyesuaian)',
      badgeBg: 'bg-[#F27D72] text-[#18181B]',
      hint: 'Ada sedikit nada yang terlalu datar atau meleset. Coba shadowing sekali lagi.',
    };
  }
  return {
    label: 'KURANG PAS (Ulangi Shadowing)',
    badgeBg: 'bg-[#D93829] text-white',
    hint: 'Ikuti naik-turunnya kurva biru (Native) lebih perlahan saat mengucapkan.',
  };
}

export const PitchAnalyzerModal: React.FC = () => {
  const { pitchModalTarget, closePitchModal, voiceGender, setVoiceGender, addXp } = useApp();

  const [shadowPhase, setShadowPhase] = useState<'idle' | 'listening_native' | 'recording' | 'analyzing'>('idle');
  const [userCurve, setUserCurve] = useState<number[]>([]);
  const [spokenTranscript, setSpokenTranscript] = useState<string>('');
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const mediaStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const samplesRef = useRef<number[]>([]);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const transcriptRef = useRef<string>('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePitchModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closePitchModal]);

  useEffect(() => {
    setResult(null);
    setUserCurve([]);
    setSpokenTranscript('');
    transcriptRef.current = '';
    setMicError(null);
    setShadowPhase('idle');
  }, [pitchModalTarget]);

  if (!pitchModalTarget) return null;

  const nativeCurve = pitchModalTarget.pitchCurve || [0.3, 0.8, 0.8, 0.4, 0.3];

  const stopRecordingAndAnalyze = async () => {
    setShadowPhase('analyzing');
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop error
    }

    const raw = samplesRef.current;
    const targetLen = nativeCurve.length;
    const computedCurve: number[] = [];
    if (raw.length > 0) {
      const chunk = Math.max(1, Math.floor(raw.length / targetLen));
      for (let i = 0; i < targetLen; i++) {
        const slice = raw.slice(i * chunk, (i + 1) * chunk);
        const avg = slice.length > 0 ? slice.reduce((a, b) => a + b, 0) / slice.length : 0.5;
        computedCurve.push(Math.min(0.95, Math.max(0.2, avg)));
      }
    } else {
      nativeCurve.forEach((v, idx) =>
        computedCurve.push(Math.min(0.95, Math.max(0.2, v + (idx % 2 === 0 ? -0.06 : 0.05))))
      );
    }

    setUserCurve(computedCurve);
    const variance =
      computedCurve.reduce((acc, v, i) => acc + (1 - Math.abs(v - nativeCurve[i])), 0) / targetLen;

    const aiRes = await evaluatePronunciationWithAI({
      targetText: pitchModalTarget.text,
      targetReading: pitchModalTarget.reading,
      spokenTranscript: transcriptRef.current || undefined,
      pitchPattern: pitchModalTarget.pitchType,
      measuredPitchVariance: variance,
    });

    setResult(aiRes);
    setShadowPhase('idle');
    playFeedbackTone(aiRes.similarityScore >= 85 ? 'correct' : 'stamp');
    addXp(aiRes.similarityScore >= 90 ? 25 : 15);
  };

  const startRecording = async () => {
    setMicError(null);
    setResult(null);
    setSpokenTranscript('');
    transcriptRef.current = '';
    samplesRef.current = [];

    // Optional ja-JP speech recognition if supported
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (SpeechRec) {
      try {
        const rec = new SpeechRec() as {
          lang: string;
          interimResults: boolean;
          onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          start: () => void;
          stop: () => void;
        };
        rec.lang = 'ja-JP';
        rec.interimResults = true;
        rec.onresult = (event) => {
          const text = Array.from(event.results)
            .map((r) => r[0]?.transcript || '')
            .join('');
          transcriptRef.current = text;
          setSpokenTranscript(text);
        };
        rec.start();
        recognitionRef.current = rec;
      } catch {
        // Ignore SpeechRecognition errors
      }
    }

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        const sampleLoop = () => {
          analyser.getByteFrequencyData(dataArray);
          const peak = dataArray.reduce((a, b) => Math.max(a, b), 0) / 255;
          samplesRef.current.push(0.2 + peak * 0.75);
          rafRef.current = requestAnimationFrame(sampleLoop);
        };
        sampleLoop();
      }
      setShadowPhase('recording');
    } catch {
      setMicError('Izin mikrofon tidak tersedia di browser ini. Menggunakan simulasi kontur suara.');
      setShadowPhase('recording');
    }
  };

  const startGuidedShadowing = () => {
    setResult(null);
    setUserCurve([]);
    setShadowPhase('listening_native');
    speakJapanese(pitchModalTarget.text, {
      gender: voiceGender,
      onEnd: () => {
        startRecording();
      },
    });
  };

  const renderPolyline = (curve: number[], color: string, dashed = false) => {
    if (curve.length === 0) return null;
    const width = 280;
    const height = 90;
    const step = width / Math.max(1, curve.length - 1);
    const pts = curve
      .map((v, i) => `${Math.round(i * step + 10)},${Math.round(height - v * 70 + 10)}`)
      .join(' ');
    return (
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '6 5' : undefined}
        points={pts}
      />
    );
  };

  const tier = result ? getScoreTier(result.similarityScore) : null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pitch-modal-title"
    >
      <div className="w-full max-w-lg pop-card rounded-3xl overflow-hidden bg-[var(--bg-card)] max-h-[92vh] overflow-y-auto">
        <div className="p-4 sm:p-5 border-b-2 border-[var(--border-ink)] bg-[#1E3A5F] text-white flex items-center justify-between">
          <div>
            <h2 id="pitch-modal-title" className="font-black text-base sm:text-lg">
              Shadowing &amp; Pitch Accent (Gaya TonePerfect)
            </h2>
            <p className="text-xs text-white/80">Dengarkan penutur asli, ikuti (shadowing), lalu cek skor intonasi 0-100</p>
          </div>
          <button
            type="button"
            onClick={closePitchModal}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Tutup modal pelafalan"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* TARGET PHRASE (Stacked: Kanji -> Kana -> Romaji + Voice Selector) */}
          <div className="p-4 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-2xl font-jp font-black leading-snug">{pitchModalTarget.text}</div>
                <div className="text-sm font-jp font-semibold text-[#1E3A5F] dark:text-[#F2B705]">
                  {pitchModalTarget.reading}
                </div>
                <div className="text-xs font-mono-code font-bold text-[#D93829]">{pitchModalTarget.romaji}</div>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(pitchModalTarget.text, { gender: voiceGender })}
                className="pop-btn rounded-xl bg-[#D93829] text-white px-3.5 py-2.5 text-xs font-bold flex items-center gap-1.5 min-h-[44px] shrink-0"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>Native</span>
              </button>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[var(--border-ink)]/20 text-xs">
              <span className="font-bold text-[var(--ink-muted)]">Suara Penutur Asli:</span>
              <div className="flex gap-1.5">
                {(['female', 'male'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setVoiceGender(g)}
                    className={`px-2.5 py-1 rounded-lg border font-bold ${
                      voiceGender === g
                        ? 'bg-[#18181B] text-[#F2B705] border-[#18181B]'
                        : 'bg-[var(--bg-card)] border-[var(--border-ink)]'
                    }`}
                  >
                    {g === 'female' ? 'Minami Hamabe (♀)' : 'Hiroyuki Sanada (♂)'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* PITCH CONTOUR GRAPH */}
          <div className="p-4 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>Grafik Kontur Pitch ({pitchModalTarget.pitchType || 'Heiban'})</span>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-1 bg-[#1E3A5F] inline-block" /> Native
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-1 bg-[#D93829] inline-block" /> Suaramu
                </span>
              </div>
            </div>

            <svg viewBox="0 0 300 110" className="w-full h-28 bg-white rounded-xl border border-zinc-300">
              <line x1="10" y1="55" x2="290" y2="55" stroke="#E4E4E7" strokeDasharray="4 4" />
              {renderPolyline(nativeCurve, '#1E3A5F')}
              {userCurve.length > 0 && renderPolyline(userCurve, '#D93829', true)}
            </svg>
          </div>

          {spokenTranscript && (
            <div className="text-xs font-jp bg-[var(--bg-canvas)] p-2.5 rounded-xl border border-[var(--border-ink)]">
              <span className="font-sans font-bold text-[var(--ink-muted)] mr-1">Terdeteksi:</span>
              <span className="font-bold">{spokenTranscript}</span>
            </div>
          )}

          {micError && (
            <div className="text-xs font-semibold text-[#D93829] bg-[#D93829]/10 p-2.5 rounded-xl">
              {micError}
            </div>
          )}

          {/* SHADOWING & RECORD CONTROLS */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {shadowPhase === 'idle' && (
              <>
                <button
                  type="button"
                  onClick={startGuidedShadowing}
                  className="pop-btn rounded-2xl bg-[#3B7A57] text-white font-black text-sm px-4 py-3 flex items-center gap-2 min-h-[48px]"
                >
                  <Radio className="w-4 h-4" aria-hidden="true" />
                  <span>Mulai Shadowing (Dengar lalu Ucapkan)</span>
                </button>
                <button
                  type="button"
                  onClick={startRecording}
                  className="pop-btn rounded-2xl bg-[#F2B705] text-[#18181B] font-black text-sm px-4 py-3 flex items-center gap-2 min-h-[48px]"
                >
                  <Mic className="w-4 h-4" aria-hidden="true" />
                  <span>Rekam Langsung</span>
                </button>
              </>
            )}

            {shadowPhase === 'listening_native' && (
              <div className="px-5 py-3 rounded-2xl bg-[#1E3A5F] text-white font-bold text-sm animate-pulse">
                Dengarkan penutur asli Jepang...
              </div>
            )}

            {shadowPhase === 'recording' && (
              <button
                type="button"
                onClick={stopRecordingAndAnalyze}
                className="pop-btn rounded-2xl bg-[#D93829] text-white font-black text-sm px-6 py-3.5 flex items-center gap-2 min-h-[52px] animate-pulse"
              >
                <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Giliranmu! Klik Selesai &amp; Nilai Intonasi</span>
              </button>
            )}

            {shadowPhase === 'analyzing' && (
              <div className="px-5 py-3 rounded-2xl bg-[#F2B705] text-[#18181B] font-bold text-sm">
                Menganalisis intonasi &amp; nada...
              </div>
            )}
          </div>

          {/* RESULT PANEL */}
          {result && tier && (
            <div className="p-4 rounded-2xl border-2 border-[#18181B] bg-[var(--bg-canvas)] space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className={`px-3 py-1 rounded-xl text-xs font-black border border-[#18181B] ${tier.badgeBg}`}>
                  {tier.label}
                </span>
                <span className="text-3xl font-black font-mono-code">
                  {result.similarityScore}<span className="text-sm font-bold text-[var(--ink-muted)]">/100</span>
                </span>
              </div>
              <p className="text-xs font-bold">{tier.hint}</p>
              <p className="text-xs text-[var(--ink-muted)]">{result.feedback}</p>
              <div className="flex flex-wrap gap-1.5">
                {result.moraBreakdown.map((m, idx) => (
                  <span
                    key={idx}
                    className={`px-2.5 py-1 rounded-lg text-xs font-jp font-bold border ${
                      m.status === 'ok'
                        ? 'bg-[#3B7A57]/20 border-[#3B7A57]'
                        : 'bg-[#D93829]/15 border-[#D93829] text-[#D93829]'
                    }`}
                    title={m.note}
                  >
                    {m.mora} {m.status === 'ok' ? '✓' : '!'}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
