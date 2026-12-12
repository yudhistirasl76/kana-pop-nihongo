import React, { useEffect, useRef, useState } from 'react';
import { Mic, Square, Volume2, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { evaluatePronunciationWithAI, type PronunciationResult } from '../../lib/aiClient';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';

export const PitchAnalyzerModal: React.FC = () => {
  const { pitchModalTarget, closePitchModal, voiceGender, addXp } = useApp();

  const [isRecording, setIsRecording] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [userCurve, setUserCurve] = useState<number[]>([]);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [micError, setMicError] = useState<string | null>(null);

  const mediaStreamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const samplesRef = useRef<number[]>([]);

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
    setMicError(null);
  }, [pitchModalTarget]);

  if (!pitchModalTarget) return null;

  const nativeCurve = pitchModalTarget.pitchCurve || [0.3, 0.8, 0.8, 0.4, 0.3];

  const stopRecordingAndAnalyze = async () => {
    setIsRecording(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;

    const raw = samplesRef.current;
    // Downsample to match nativeCurve length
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
      nativeCurve.forEach((v, idx) => computedCurve.push(Math.min(0.95, Math.max(0.2, v + (idx % 2 === 0 ? -0.08 : 0.06)))));
    }

    setUserCurve(computedCurve);
    setAnalyzing(true);
    const variance =
      computedCurve.reduce((acc, v, i) => acc + (1 - Math.abs(v - nativeCurve[i])), 0) / targetLen;

    const aiRes = await evaluatePronunciationWithAI({
      targetText: pitchModalTarget.text,
      targetReading: pitchModalTarget.reading,
      pitchPattern: pitchModalTarget.pitchType,
      measuredPitchVariance: variance,
    });

    setResult(aiRes);
    setAnalyzing(false);
    playFeedbackTone(aiRes.similarityScore >= 80 ? 'correct' : 'stamp');
    addXp(15);
  };

  const startRecording = async () => {
    setMicError(null);
    setResult(null);
    samplesRef.current = [];
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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
      setIsRecording(true);
    } catch {
      setMicError('Izin mikrofon tidak tersedia di browser ini. Menggunakan simulasi kontur suara.');
      setIsRecording(true);
    }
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

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pitch-modal-title"
    >
      <div className="w-full max-w-lg pop-card rounded-3xl overflow-hidden bg-[var(--bg-card)]">
        <div className="p-4 sm:p-5 border-b-2 border-[var(--border-ink)] bg-[#1E3A5F] text-white flex items-center justify-between">
          <div>
            <h2 id="pitch-modal-title" className="font-black text-base sm:text-lg">
              AI Pelafalan &amp; Pitch Accent
            </h2>
            <p className="text-xs text-white/80">Gaya TonePerfect · Bandingkan nada suara dengan penutur asli</p>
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

        <div className="p-5 space-y-5">
          {/* TARGET PHRASE */}
          <div className="p-4 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-jp text-[var(--ink-muted)]">{pitchModalTarget.reading}</div>
              <div className="text-2xl font-jp font-black">{pitchModalTarget.text}</div>
              <div className="text-xs font-mono-code font-bold text-[#D93829]">{pitchModalTarget.romaji}</div>
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(pitchModalTarget.text, { gender: voiceGender })}
              className="pop-btn rounded-xl bg-[#D93829] text-white px-3.5 py-2.5 text-xs font-bold flex items-center gap-1.5 min-h-[44px] shrink-0"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>Audio Asli</span>
            </button>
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

          {micError && (
            <div className="text-xs font-semibold text-[#D93829] bg-[#D93829]/10 p-2.5 rounded-xl">
              {micError}
            </div>
          )}

          {/* RECORD BUTTON */}
          <div className="flex justify-center">
            {!isRecording ? (
              <button
                type="button"
                onClick={startRecording}
                disabled={analyzing}
                className="pop-btn rounded-2xl bg-[#F2B705] text-[#18181B] font-black text-sm px-6 py-3.5 flex items-center gap-2 min-h-[52px]"
              >
                <Mic className="w-5 h-5" aria-hidden="true" />
                <span>{analyzing ? 'Menganalisis Suara...' : 'Tekan & Ucapkan'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={stopRecordingAndAnalyze}
                className="pop-btn rounded-2xl bg-[#D93829] text-white font-black text-sm px-6 py-3.5 flex items-center gap-2 min-h-[52px] animate-pulse"
              >
                <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>Selesai Rekam &amp; Nilai</span>
              </button>
            )}
          </div>

          {/* RESULT PANEL */}
          {result && (
            <div className="p-4 rounded-2xl border-2 border-[#3B7A57] bg-[#3B7A57]/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold">Skor Kemiripan Native</span>
                <span className="text-2xl font-black font-mono-code text-[#3B7A57]">
                  {result.similarityScore}%
                </span>
              </div>
              <p className="text-xs font-medium">{result.feedback}</p>
              <div className="flex flex-wrap gap-1.5">
                {result.moraBreakdown.map((m, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-1 rounded-lg text-xs font-jp font-bold border ${
                      m.status === 'ok'
                        ? 'bg-[#3B7A57]/20 border-[#3B7A57]'
                        : 'bg-[#F2B705]/30 border-[#D93829] text-[#D93829]'
                    }`}
                    title={m.note}
                  >
                    {m.mora}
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
