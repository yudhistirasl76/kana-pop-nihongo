import React, { useEffect, useRef, useState } from 'react';
import { Check, Eraser, Mic, Play, RotateCcw, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { HIRAGANA_LIST, KATAKANA_LIST, type KanaChar, SIMILAR_SOUND_PAIRS } from '../../data/kanaData';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';

export const KanaModule: React.FC = () => {
  const { voiceGender, masteredKana, markKanaMastered, openPitchModal, addXp } = useApp();
  const [kanaType, setKanaType] = useState<'hiragana' | 'katakana'>('hiragana');
  const [subMode, setSubMode] = useState<'write' | 'quiz' | 'contrast'>('write');

  const list = kanaType === 'hiragana' ? HIRAGANA_LIST : KATAKANA_LIST;
  const [selected, setSelected] = useState<KanaChar>(list[0]);

  useEffect(() => {
    setSelected(kanaType === 'hiragana' ? HIRAGANA_LIST[0] : KATAKANA_LIST[0]);
  }, [kanaType]);

  // Stroke animation state
  const [activeStrokeIdx, setActiveStrokeIdx] = useState<number>(-1);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!isAnimating) return;
    if (activeStrokeIdx >= selected.strokes.length - 1) {
      const t = setTimeout(() => {
        setIsAnimating(false);
        setActiveStrokeIdx(-1);
      }, 900);
      return () => clearTimeout(t);
    }
    const timer = setTimeout(() => {
      setActiveStrokeIdx((i) => i + 1);
    }, 750);
    return () => clearTimeout(timer);
  }, [isAnimating, activeStrokeIdx, selected.strokes.length]);

  const startStrokeAnimation = () => {
    setActiveStrokeIdx(0);
    setIsAnimating(true);
  };

  // HTML5 Drawing Canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeCountDrawn, setStrokeCountDrawn] = useState(0);
  const [drawFeedback, setDrawFeedback] = useState<string | null>(null);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCountDrawn(0);
    setDrawFeedback(null);
  };

  useEffect(() => {
    clearCanvas();
  }, [selected.char]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const pt = getPoint(e);
    ctx.strokeStyle = '#18181B';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    setIsDrawing(true);
    setDrawFeedback(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    setStrokeCountDrawn((c) => c + 1);
  };

  const handleValidateDrawing = () => {
    const expected = selected.strokes.length;
    if (strokeCountDrawn === 0) {
      setDrawFeedback('Silakan tulis huruf di atas kanvas terlebih dahulu.');
      return;
    }
    if (Math.abs(strokeCountDrawn - expected) <= 1) {
      setDrawFeedback(`Mantap! Jumlah goresan (${strokeCountDrawn}/${expected}) sudah sesuai urutan.`);
      markKanaMastered(selected.char);
      playFeedbackTone('correct');
    } else {
      setDrawFeedback(`Tercatat ${strokeCountDrawn} goresan. Huruf "${selected.char}" idealnya ${expected} goresan. Coba lagi!`);
      playFeedbackTone('wrong');
    }
  };

  // Quiz Sound-Tile state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelectedTile, setQuizSelectedTile] = useState<string | null>(null);
  const quizTarget = list[quizIdx % list.length];
  const quizOptions = React.useMemo(() => {
    const distractors = list
      .filter((k) => k.romaji !== quizTarget.romaji)
      .slice((quizIdx * 3) % (list.length - 5), ((quizIdx * 3) % (list.length - 5)) + 5)
      .map((k) => k.romaji);
    const all = [quizTarget.romaji, ...distractors];
    return all.sort((a, b) => a.localeCompare(b));
  }, [list, quizTarget, quizIdx]);

  const handlePickTile = (tile: string) => {
    setQuizSelectedTile(tile);
    if (tile === quizTarget.romaji) {
      playFeedbackTone('correct');
      markKanaMastered(quizTarget.char);
      addXp(10);
    } else {
      playFeedbackTone('wrong');
    }
  };

  return (
    <div className="space-y-5">
      {/* HEADER CONTROLS */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Modul Huruf Dasar (Kana)</h1>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
            46 Hiragana &amp; 46 Katakana lengkap dengan animasi urutan goresan dan latihan bunyi.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-card)] p-0.5">
            {(['hiragana', 'katakana'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setKanaType(t)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold capitalize min-h-[38px] ${
                  kanaType === t ? 'bg-[#D93829] text-white' : 'text-[var(--ink-muted)]'
                }`}
              >
                {t} (46)
              </button>
            ))}
          </div>

          <div className="flex rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-card)] p-0.5">
            {[
              { id: 'write' as const, label: 'Tulis & Goresan' },
              { id: 'quiz' as const, label: 'Kuis Bunyi' },
              { id: 'contrast' as const, label: 'Bunyi Mirip' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSubMode(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold min-h-[38px] ${
                  subMode === m.id ? 'bg-[#F2B705] text-[#18181B]' : 'text-[var(--ink-muted)]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MODE 1: WRITE & STROKE ORDER (Dual-pane on Tablet & Desktop) */}
      {subMode === 'write' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* LEFT PANE: 46 KANA GRID */}
          <div className="md:col-span-6 lg:col-span-7 pop-card rounded-3xl p-4 sm:p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--ink-muted)]">
                Pilih Huruf {kanaType === 'hiragana' ? 'Hiragana' : 'Katakana'}
              </span>
              <span className="text-xs font-mono-code font-bold text-[#3B7A57]">
                Dikuasai: {masteredKana.filter((c) => list.some((l) => l.char === c)).length}/46
              </span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {list.map((item) => {
                const isSelected = selected.char === item.char;
                const isMastered = masteredKana.includes(item.char);
                return (
                  <button
                    key={item.char}
                    type="button"
                    onClick={() => {
                      setSelected(item);
                      speakJapanese(item.char, { gender: voiceGender });
                    }}
                    className={`relative p-2 rounded-xl border-2 text-center transition-all min-h-[56px] flex flex-col items-center justify-center ${
                      isSelected
                        ? 'bg-[#F2B705] text-[#18181B] border-[#18181B] shadow-[2px_2px_0px_#18181B]'
                        : 'bg-[var(--bg-canvas)] border-[var(--border-ink)] hover:bg-[#F2B705]/20'
                    }`}
                  >
                    <span className="text-xl font-jp font-black leading-none">{item.char}</span>
                    <span className="text-[10px] font-mono-code font-bold mt-1 opacity-75">{item.romaji}</span>
                    {isMastered && (
                      <span
                        className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#3B7A57]"
                        title="Sudah dikuasai"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT PANE: STROKE ORDER + TOUCH CANVAS */}
          <div className="md:col-span-6 lg:col-span-5 pop-card rounded-3xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-jp font-black">{selected.char}</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#1E3A5F] text-white font-mono-code text-sm font-bold">
                    {selected.romaji}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-muted)] mt-1">{selected.tip}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => speakJapanese(selected.char, { gender: voiceGender })}
                  className="pop-btn rounded-xl bg-[#D93829] text-white p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Putar suara huruf"
                >
                  <Volume2 className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openPitchModal({
                      text: selected.char,
                      reading: selected.char,
                      romaji: selected.romaji,
                      pitchType: 'Heiban',
                      pitchCurve: [0.5, 0.8],
                    })
                  }
                  className="pop-btn rounded-xl bg-[#F2B705] text-[#18181B] p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Latih pelafalan dengan AI"
                >
                  <Mic className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Stroke Order SVG Preview */}
            <div className="flex items-center justify-between gap-3 p-3 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)]">
              <div className="flex items-center gap-3">
                <svg viewBox="0 0 100 100" className="w-16 h-16 bg-white rounded-xl border border-zinc-300 shrink-0">
                  <line x1="50" y1="0" x2="50" y2="100" stroke="#E4E4E7" strokeDasharray="3 3" />
                  <line x1="0" y1="50" x2="100" y2="50" stroke="#E4E4E7" strokeDasharray="3 3" />
                  {selected.strokes.map((d, idx) => (
                    <path
                      key={idx}
                      d={d}
                      fill="none"
                      stroke={activeStrokeIdx === idx ? '#D93829' : idx < activeStrokeIdx || !isAnimating ? '#18181B' : '#D4D4D8'}
                      strokeWidth={activeStrokeIdx === idx ? 8 : 6}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ))}
                </svg>
                <div className="text-xs">
                  <div className="font-extrabold">Urutan Goresan ({selected.strokes.length} langkah)</div>
                  <div className="text-[var(--ink-muted)] mt-0.5">
                    {isAnimating ? `Menampilkan goresan ke-${activeStrokeIdx + 1}...` : 'Putar animasi sebelum menulis.'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={startStrokeAnimation}
                className="pop-btn rounded-xl bg-[#1E3A5F] text-white px-3 py-2 text-xs font-bold flex items-center gap-1 min-h-[40px] shrink-0"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Animasi</span>
              </button>
            </div>

            {/* Touch / Mouse Drawing Canvas */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Kanvas Latihan Menulis ({strokeCountDrawn} goresan)</span>
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="inline-flex items-center gap-1 text-[#D93829] hover:underline"
                >
                  <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bersihkan</span>
                </button>
              </div>
              <div className="relative w-full aspect-square max-w-[260px] mx-auto bg-white rounded-2xl border-2 border-[#18181B] overflow-hidden touch-none">
                {/* Guide Watermark + Crosshair */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                  <span className="text-[140px] font-jp font-black text-zinc-200 leading-none">{selected.char}</span>
                </div>
                <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-zinc-300 pointer-events-none" />
                <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-zinc-300 pointer-events-none" />
                <canvas
                  ref={canvasRef}
                  width={260}
                  height={260}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  className="relative z-10 w-full h-full cursor-crosshair"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleValidateDrawing}
                  className="flex-1 pop-btn rounded-xl bg-[#3B7A57] text-white font-extrabold text-sm py-2.5 flex items-center justify-center gap-1.5 min-h-[44px]"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Periksa Goresan</span>
                </button>
                <button
                  type="button"
                  onClick={clearCanvas}
                  className="pop-btn rounded-xl bg-[var(--bg-canvas)] px-3 py-2.5 min-h-[44px]"
                  aria-label="Ulangi tulisan"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {drawFeedback && (
                <div className="p-3 rounded-xl border-2 border-[#18181B] bg-[#F2B705]/20 text-xs font-bold">
                  {drawFeedback}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: SOUND-TILE QUIZ (Inspired by Prototypr UI Page 6) */}
      {subMode === 'quiz' && (
        <div className="max-w-lg mx-auto pop-card rounded-3xl p-6 text-center space-y-5">
          <div className="flex items-center justify-between text-xs font-bold text-[var(--ink-muted)]">
            <span>Kuis Susun Bunyi {kanaType === 'hiragana' ? 'Hiragana' : 'Katakana'}</span>
            <span className="font-mono-code px-2 py-0.5 rounded bg-[#D93829] text-white">
              {(quizIdx % 10) + 1}/10
            </span>
          </div>
          <h2 className="text-lg font-extrabold">Bunyi apa yang dihasilkan huruf ini?</h2>

          <div className="relative mx-auto w-44 h-44 rounded-3xl border-2 border-[#18181B] bg-[var(--bg-canvas)] shadow-[4px_4px_0px_#18181B] flex items-center justify-center">
            <span className="text-8xl font-jp font-black">{quizTarget.char}</span>
            <button
              type="button"
              onClick={() => speakJapanese(quizTarget.char, { gender: voiceGender })}
              className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-[var(--bg-card)] border-2 border-[#18181B]"
              aria-label="Putar audio huruf"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {quizOptions.map((opt) => {
              const isPicked = quizSelectedTile === opt;
              const isCorrect = opt === quizTarget.romaji;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePickTile(opt)}
                  className={`pop-btn rounded-xl py-3 font-mono-code font-black text-base min-h-[48px] ${
                    isPicked
                      ? isCorrect
                        ? 'bg-[#3B7A57] text-white'
                        : 'bg-[#D93829] text-white'
                      : 'bg-[#1E3A5F] text-white'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {quizSelectedTile && (
            <div className="space-y-3 pt-1">
              <div
                className={`text-sm font-extrabold ${
                  quizSelectedTile === quizTarget.romaji ? 'text-[#3B7A57]' : 'text-[#D93829]'
                }`}
              >
                {quizSelectedTile === quizTarget.romaji
                  ? `Benar! "${quizTarget.char}" dibaca "${quizTarget.romaji}".`
                  : `Kurang tepat. "${quizTarget.char}" dibaca "${quizTarget.romaji}".`}
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuizIdx((i) => i + 1);
                  setQuizSelectedTile(null);
                }}
                className="w-full pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-black py-3 min-h-[48px]"
              >
                Soal Berikutnya
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 3: SIMILAR SOUND CONTRASTS */}
      {subMode === 'contrast' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SIMILAR_SOUND_PAIRS.map((group) => (
            <div key={group.title} className="pop-card rounded-2xl p-5 space-y-3">
              <h3 className="font-extrabold text-base text-[#D93829]">{group.title}</h3>
              <p className="text-xs text-[var(--ink-muted)]">{group.desc}</p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {group.pair.map((p) => (
                  <button
                    key={p.jp}
                    type="button"
                    onClick={() => speakJapanese(p.jp, { gender: voiceGender })}
                    className="pop-btn rounded-xl bg-[var(--bg-canvas)] p-3 text-left space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-jp font-black">{p.jp}</span>
                      <Volume2 className="w-4 h-4 text-[#D93829]" aria-hidden="true" />
                    </div>
                    <div className="text-xs font-mono-code font-bold">{p.romaji}</div>
                    <div className="text-xs text-[var(--ink-muted)]">{p.meaning}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
