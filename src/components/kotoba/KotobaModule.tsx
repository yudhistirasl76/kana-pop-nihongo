import React, { useMemo, useState } from 'react';
import { Eye, EyeOff, Mic, RotateCw, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KOTOBA_LIST, type KotobaItem } from '../../data/kotobaData';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';
import { JapanesePhraseBlock } from '../common/JapanesePhraseBlock';

const CATEGORIES: Array<'Semua' | KotobaItem['category']> = [
  'Semua',
  'Aktivitas Harian',
  'Tempat',
  'Kerja & Pabrik',
  'Kaigo & Klinik',
  'Restoran & Konbini',
  'Sifat & Waktu',
];

export const KotobaModule: React.FC = () => {
  const { targetLevel, voiceGender, srsRecords, rateSrsCard, openPitchModal } = useApp();
  const [onlyMyLevel, setOnlyMyLevel] = useState(true);
  const [category, setCategory] = useState<'Semua' | KotobaItem['category']>('Semua');
  const [showRomaji, setShowRomaji] = useState(true);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filtered = useMemo(() => {
    const byLevel = onlyMyLevel
      ? KOTOBA_LIST.filter((k) => (targetLevel === 'KANA' ? k.level === 'N5' : k.level === targetLevel))
      : KOTOBA_LIST;
    const base = byLevel.length > 0 ? byLevel : KOTOBA_LIST;
    const byCat = category === 'Semua' ? base : base.filter((k) => k.category === category);
    return byCat.length > 0 ? byCat : base;
  }, [onlyMyLevel, targetLevel, category]);

  const currentCard = filtered[cardIndex % filtered.length] || KOTOBA_LIST[0];
  const record = srsRecords[currentCard.id];

  const handleRate = (rating: 'lupa' | 'sulit' | 'lumayan' | 'mudah') => {
    rateSrsCard(currentCard.id, rating);
    playFeedbackTone(rating === 'lupa' ? 'wrong' : 'correct');
    setFlipped(false);
    setCardIndex((i) => (i + 1) % filtered.length);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Kotoba &amp; SRS Flashcards</h1>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
            60+ kosakata inti N5, N4, dan JFT-Basic A2 dengan penjadwalan ulang otomatis (Spaced Repetition).
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setOnlyMyLevel((v) => !v);
              setCardIndex(0);
              setFlipped(false);
            }}
            className={`pop-btn rounded-xl px-3.5 py-2 text-xs font-extrabold min-h-[40px] ${
              onlyMyLevel ? 'bg-[#1E3A5F] text-white' : 'bg-[var(--bg-card)]'
            }`}
          >
            {onlyMyLevel ? `Fokus Level: ${targetLevel}` : 'Semua Level'}
          </button>
          <button
            type="button"
            onClick={() => setShowRomaji((v) => !v)}
            className="pop-btn rounded-xl bg-[var(--bg-card)] px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 min-h-[40px]"
          >
            {showRomaji ? <Eye className="w-4 h-4" aria-hidden="true" /> : <EyeOff className="w-4 h-4" aria-hidden="true" />}
            <span>Romaji: {showRomaji ? 'Aktif' : 'Sembunyi'}</span>
          </button>
        </div>
      </div>

      {/* CATEGORY FILTER */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setCardIndex(0);
              setFlipped(false);
            }}
            className={`px-3.5 py-1.5 rounded-xl border-2 text-xs font-extrabold whitespace-nowrap min-h-[38px] ${
              category === cat
                ? 'bg-[#F2B705] text-[#18181B] border-[#18181B] shadow-[2px_2px_0px_#18181B]'
                : 'bg-[var(--bg-card)] border-[var(--border-ink)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* SRS FLASHCARD WORKSPACE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="pop-card rounded-3xl p-6 sm:p-8 min-h-[300px] flex flex-col justify-between relative">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#1E3A5F] text-white text-xs font-black">
                  {currentCard.level}
                </span>
                <span className="text-xs font-bold text-[var(--ink-muted)]">{currentCard.category}</span>
              </div>
              <span className="text-xs font-mono-code font-bold text-[var(--ink-muted)]">
                {(cardIndex % filtered.length) + 1} / {filtered.length}
              </span>
            </div>

            {!flipped ? (
              <div className="text-center py-8 space-y-3">
                <div className="text-xs font-jp text-[var(--ink-muted)]">{currentCard.reading}</div>
                <div className="text-5xl sm:text-6xl font-jp font-black tracking-tight">{currentCard.kanji}</div>
                {showRomaji && (
                  <div className="text-base font-mono-code font-bold text-[#D93829]">{currentCard.romaji}</div>
                )}
                <div className="pt-2">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-[var(--bg-canvas)] border border-[var(--border-ink)] text-[11px] font-bold">
                    Pitch: {currentCard.pitchType}
                  </span>
                </div>
              </div>
            ) : (
              <div className="py-5 space-y-4">
                <div>
                  <div className="text-xs font-bold uppercase text-[var(--ink-muted)]">Arti Bahasa Indonesia</div>
                  <div className="text-3xl font-black text-[#3B7A57] mt-1">{currentCard.meaningId}</div>
                </div>
                <JapanesePhraseBlock
                  japanese={currentCard.exampleJp}
                  kana={currentCard.exampleReading}
                  indonesian={currentCard.exampleId}
                  pitchType={currentCard.pitchType}
                  pitchCurve={currentCard.pitchCurve}
                  compact
                />
                {currentCard.practicalTip && (
                  <div className="text-xs font-semibold text-[#1E3A5F] dark:text-[#F2B705]">
                    Tips Kerja: {currentCard.practicalTip}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t-2 border-[var(--border-ink)]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakJapanese(flipped ? currentCard.exampleJp : currentCard.reading, { gender: voiceGender })}
                  className="pop-btn rounded-xl bg-[#D93829] text-white px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 min-h-[42px]"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Dengar ({voiceGender === 'female' ? 'Wanita' : 'Pria'})</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openPitchModal({
                      text: currentCard.kanji,
                      reading: currentCard.reading,
                      romaji: currentCard.romaji,
                      pitchType: currentCard.pitchType,
                      pitchCurve: currentCard.pitchCurve,
                    })
                  }
                  className="pop-btn rounded-xl bg-[#F2B705] text-[#18181B] px-3.5 py-2 text-xs font-bold flex items-center gap-1.5 min-h-[42px]"
                >
                  <Mic className="w-4 h-4" aria-hidden="true" />
                  <span>Cek Pelafalan</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="pop-btn rounded-xl bg-[var(--bg-canvas)] px-4 py-2 text-xs font-extrabold flex items-center gap-1.5 min-h-[42px]"
              >
                <RotateCw className="w-4 h-4" aria-hidden="true" />
                <span>{flipped ? 'Lihat Depan' : 'Balik Kartu'}</span>
              </button>
            </div>
          </div>

          {/* 4 SRS RATING BUTTONS */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'lupa' as const, label: 'Lupa', sub: 'Ulangi segera', bg: 'bg-[#D93829] text-white' },
              { id: 'sulit' as const, label: 'Sulit', sub: '1 hari lagi', bg: 'bg-[#F27D72] text-[#18181B]' },
              { id: 'lumayan' as const, label: 'Lumayan', sub: '3-6 hari lagi', bg: 'bg-[#F2B705] text-[#18181B]' },
              { id: 'mudah' as const, label: 'Mudah', sub: 'Interval panjang', bg: 'bg-[#3B7A57] text-white' },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => handleRate(btn.id)}
                className={`pop-btn rounded-2xl p-3 text-center min-h-[58px] ${btn.bg}`}
              >
                <div className="font-black text-sm">{btn.label}</div>
                <div className="text-[11px] opacity-90">{btn.sub}</div>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: SRS STATUS & QUICK LIST */}
        <div className="lg:col-span-5 pop-card rounded-3xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-base">Daftar Kosakata ({filtered.length})</h2>
            {record && (
              <span className="text-xs font-mono-code font-bold px-2 py-0.5 rounded bg-[#3B7A57]/20 text-[#3B7A57]">
                Interval: {record.intervalDays}h
              </span>
            )}
          </div>
          <div className="max-h-[340px] overflow-y-auto space-y-2 pr-1">
            {filtered.map((item, idx) => {
              const active = item.id === currentCard.id;
              const itemSrs = srsRecords[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setCardIndex(idx);
                    setFlipped(false);
                  }}
                  className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between gap-2 min-h-[48px] ${
                    active
                      ? 'bg-[#F2B705]/25 border-[#18181B]'
                      : 'bg-[var(--bg-canvas)] border-transparent hover:border-[var(--border-ink)]'
                  }`}
                >
                  <div>
                    <span className="font-jp font-black text-sm mr-2">{item.kanji}</span>
                    <span className="text-xs text-[var(--ink-muted)]">{item.meaningId}</span>
                  </div>
                  {itemSrs?.lastRating && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-black/10">
                      {itemSrs.lastRating}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
