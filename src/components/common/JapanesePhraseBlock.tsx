import React from 'react';
import { Mic, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { kanaToRomaji } from '../../lib/romaji';
import { speakJapanese } from '../../lib/speech';

export interface JapanesePhraseBlockProps {
  /** Kalimat atau kata utama (Kanji/Kana) */
  japanese: string;
  /** Bacaan Hiragana/Katakana di bawah kalimat utama (atau sebagai furigana) */
  kana: string;
  /** Romaji opsional (jika kosong, otomatis dikonversi dari kana) */
  romaji?: string;
  /** Arti dalam Bahasa Indonesia (ditampilkan di samping) */
  indonesian: string;
  /** Pola pitch accent opsional */
  pitchType?: 'Heiban' | 'Atamadaka' | 'Nakadaka' | 'Odaka';
  pitchCurve?: number[];
  /** Ukuran kompak untuk list/baris padat */
  compact?: boolean;
  /** Opsional: tampilkan ruby furigana di atas kanji jika kata tunggal */
  showRuby?: boolean;
}

export const JapanesePhraseBlock: React.FC<JapanesePhraseBlockProps> = ({
  japanese,
  kana,
  romaji,
  indonesian,
  pitchType = 'Heiban',
  pitchCurve,
  compact = false,
  showRuby = true,
}) => {
  const { voiceGender, openPitchModal } = useApp();
  const computedRomaji = romaji || kanaToRomaji(kana || japanese);
  const hasKanji = japanese !== kana && /[\u4e00-\u9faf]/.test(japanese);

  const handlePlayAudio = () => {
    speakJapanese(japanese, { gender: voiceGender });
  };

  const handleOpenShadowing = () => {
    const moraLen = Math.max(3, Math.min(8, kana.replace(/[\s、。！？]/g, '').length));
    const defaultCurve =
      pitchCurve ||
      Array.from({ length: moraLen }, (_, i) => (i === 0 ? 0.35 : i === moraLen - 1 ? 0.45 : 0.8));

    openPitchModal({
      text: japanese,
      reading: kana,
      romaji: computedRomaji,
      pitchType,
      pitchCurve: defaultCurve,
    });
  };

  return (
    <div
      className={`rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] ${
        compact ? 'p-3' : 'p-4'
      } flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
    >
      {/* KIRI: Kalimat/Kata -> Hiragana/Katakana -> Romaji */}
      <div className="space-y-1 min-w-0 flex-1">
        <div className={`${compact ? 'text-base' : 'text-lg sm:text-xl'} font-jp font-black leading-snug break-words`}>
          {showRuby && hasKanji && !japanese.includes(' ') && japanese.length <= 8 ? (
            <ruby>
              {japanese}
              <rt className="text-[11px] font-bold text-[#D93829] tracking-wide">{kana}</rt>
            </ruby>
          ) : (
            japanese
          )}
        </div>
        <div className={`${compact ? 'text-xs' : 'text-sm'} font-jp font-semibold text-[#1E3A5F] dark:text-[#F2B705]`}>
          {kana}
        </div>
        <div className="text-xs font-mono-code font-bold text-[var(--ink-muted)]">
          {computedRomaji}
        </div>
      </div>

      {/* KANAN: Arti Bahasa Indonesia + Tombol Speaker + Tombol Mic Shadowing */}
      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 sm:max-w-[52%] border-t sm:border-t-0 pt-2 sm:pt-0 border-[var(--border-ink)]/20">
        <div className={`${compact ? 'text-xs' : 'text-sm'} font-bold text-[var(--ink-primary)] sm:text-right`}>
          {indonesian}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handlePlayAudio}
            title={`Dengarkan pengucapan natural (${voiceGender === 'female' ? 'Minami Hamabe' : 'Hiroyuki Sanada'})`}
            aria-label={`Dengarkan pengucapan ${japanese}`}
            className="pop-btn rounded-xl bg-[#D93829] text-white p-2.5 min-h-[42px] min-w-[42px] flex items-center justify-center"
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleOpenShadowing}
            title="Shadowing & Nilai Intonasi (TonePerfect)"
            aria-label={`Latih shadowing dan intonasi ${japanese}`}
            className="pop-btn rounded-xl bg-[#F2B705] text-[#18181B] p-2.5 min-h-[42px] min-w-[42px] flex items-center justify-center"
          >
            <Mic className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
