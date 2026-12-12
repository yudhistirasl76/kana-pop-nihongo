import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Star, Volume2 } from 'lucide-react';
import { type DailyGoalMinutes, type TargetLevel, useApp } from '../../context/AppContext';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';
import { KaijuGodzillaMascot, NekoSamuraiMascot } from '../mascots/JapaneseMascots';

const LEVELS: Array<{ id: TargetLevel; label: string }> = [
  { id: 'KANA', label: 'NOL / KANA' },
  { id: 'N5', label: 'LEVEL N5' },
  { id: 'N4', label: 'LEVEL N4' },
  { id: 'JFT-A2', label: 'JFT-A2' },
];

export const OnboardingView: React.FC = () => {
  const { displayName, targetLevel, dailyGoalMinutes, voiceGender, setOnboarding } = useApp();
  const [name, setName] = useState(displayName === 'Pelajar Nihongo' ? '' : displayName);
  const [level, setLevel] = useState<TargetLevel>(targetLevel);
  const [goal, setGoal] = useState<DailyGoalMinutes>(dailyGoalMinutes);

  const handleLaunch = (mode: 'dashboard' | 'battle') => {
    playFeedbackTone('stamp');
    setOnboarding(name || 'Pelajar Nihongo', level, goal, mode);
  };

  return (
    <div className="min-h-screen bg-[#F6EFE2] dark:bg-[#121316] text-[#18181B] dark:text-[#F6EFE2] flex items-center justify-center p-3 sm:p-6">
      {/* RETRO JAPANESE POP-ART BROWSER WINDOW */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl rounded-3xl border-[3px] border-[#18181B] bg-[#FFFDF8] dark:bg-[#1C1E24] shadow-[8px_8px_0px_#18181B] overflow-hidden"
      >
        {/* TOP WINDOW BAR */}
        <div className="px-4 pt-3 pb-0 bg-[#F6EFE2] dark:bg-[#252830] border-b-[3px] border-[#18181B] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 pb-2.5">
            <span className="w-3.5 h-3.5 rounded-full bg-[#D93829] border-2 border-[#18181B]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#F2B705] border-2 border-[#18181B]" />
            <span className="w-3.5 h-3.5 rounded-full bg-[#3B7A57] border-2 border-[#18181B]" />
          </div>

          {/* CENTER TITLE TAB */}
          <div className="px-5 py-1.5 rounded-t-2xl border-t-[3px] border-x-[3px] border-[#18181B] bg-[#FFFDF8] dark:bg-[#1C1E24] text-center -mb-[3px]">
            <div className="font-black text-sm sm:text-base tracking-wider leading-tight">MASCOT SELECT</div>
            <div className="text-[11px] font-jp font-bold text-[var(--ink-muted)]">ダッシュボード</div>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 pb-2.5 text-xs font-mono-code font-bold">
            <span className="px-2 py-0.5 rounded-md bg-[#F2B705] text-[#18181B] border border-[#18181B]">
              KANA-POP!
            </span>
          </div>
        </div>

        {/* BODY: NAME & LEVEL STRIP + 2 MASCOT CARDS */}
        <div className="p-4 sm:p-6 space-y-5 halftone-dots">
          {/* Compact Name & Level Input Bar */}
          <div className="rounded-2xl border-2 border-[#18181B] bg-[#FFFDF8] dark:bg-[#252830] p-3 sm:p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-[3px_3px_0px_#18181B]">
            <div className="flex items-center gap-2 flex-1">
              <label htmlFor="learner-name" className="text-xs font-black uppercase whitespace-nowrap">
                Nama:
              </label>
              <input
                id="learner-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan namamu (misal: Budi)..."
                className="w-full px-3 py-2 rounded-xl border-2 border-[#18181B] bg-[#F6EFE2] dark:bg-[#121316] text-sm font-bold focus:outline-none focus:ring-2 focus:ring-[#F2B705]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {LEVELS.map((lv) => (
                <button
                  key={lv.id}
                  type="button"
                  onClick={() => setLevel(lv.id)}
                  className={`px-2.5 py-1.5 rounded-xl border-2 border-[#18181B] text-[11px] font-black transition-all min-h-[36px] ${
                    level === lv.id
                      ? 'bg-[#1E3A5F] text-white shadow-[2px_2px_0px_#18181B]'
                      : 'bg-[#F6EFE2] dark:bg-[#1C1E24]'
                  }`}
                >
                  {lv.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setGoal(goal === 30 ? 45 : 30)}
                className="px-2.5 py-1.5 rounded-xl border-2 border-[#18181B] bg-[#F2B705] text-[#18181B] text-[11px] font-black min-h-[36px]"
                title="Klik untuk ganti target waktu harian"
              >
                {goal}m/hari
              </button>
            </div>
          </div>

          {/* TWO SIDE-BY-SIDE MASCOT CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* LEFT CARD: NEKO SAMURAI TUTOR */}
            <div className="relative rounded-3xl border-[3px] border-[#18181B] bg-[#F6EFE2] dark:bg-[#252830] p-5 flex flex-col items-center text-center shadow-[6px_6px_0px_#18181B]">
              <div className="w-full flex items-center justify-between mb-2">
                <span className="w-8" />
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F2B705] text-[#18181B] border-2 border-[#18181B] text-xs font-black">
                  <Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  TUTOR
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese('いっしょに日本語を勉強しましょう！', { gender: voiceGender })}
                  className="w-9 h-9 rounded-full bg-white dark:bg-[#1C1E24] border-2 border-[#18181B] flex items-center justify-center hover:bg-[#F2B705]"
                  aria-label="Dengar sapaan Neko Tutor"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <NekoSamuraiMascot className="w-40 h-40 sm:w-44 sm:h-44 my-1" />

              <div className="font-jp text-3xl font-black leading-none mt-1">猫</div>
              <div className="text-sm font-black tracking-widest uppercase mt-1">NEKO</div>

              <div className="mt-2.5 flex items-center gap-2">
                <span className="px-3 py-0.5 rounded-full bg-white dark:bg-[#1C1E24] border-2 border-[#18181B] text-xs font-black">
                  {LEVELS.find((l) => l.id === level)?.label}
                </span>
                <button
                  type="button"
                  onClick={() => speakJapanese('ねこ', { gender: voiceGender })}
                  className="p-1 rounded-full hover:bg-black/10"
                  aria-label="Ucapkan Neko"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-xs text-[var(--ink-muted)] mt-2 max-w-xs">
                Belajar santai dari nol bersama Guru Neko: Kana, Kotoba, Tata Bahasa, &amp; Pelafalan.
              </p>

              <button
                type="button"
                onClick={() => handleLaunch('dashboard')}
                className="mt-4 w-44 pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-black text-base py-2.5 tracking-wider min-h-[46px]"
              >
                SELECT
              </button>
            </div>

            {/* RIGHT CARD: KAIJU GODZILLA BOSS BATTLE */}
            <div className="relative rounded-3xl border-[3px] border-[#18181B] bg-[#FFFDF8] dark:bg-[#252830] p-5 flex flex-col items-center text-center shadow-[6px_6px_0px_#18181B]">
              <div className="w-full flex items-center justify-center mb-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D93829] text-white border-2 border-[#18181B] text-xs font-black">
                  <Flame className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  CHALLENGE
                </span>
              </div>

              <KaijuGodzillaMascot className="w-40 h-40 sm:w-44 sm:h-44 my-1" />

              <div className="font-jp text-3xl font-black leading-none mt-1">怪獣</div>
              <div className="text-sm font-black tracking-widest uppercase mt-1">KAIJU</div>

              <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white dark:bg-[#1C1E24] border-2 border-[#18181B] text-xs font-black">
                <span>BOSS BATTLE</span>
                <Flame className="w-3.5 h-3.5 text-[#D93829] fill-current" aria-hidden="true" />
              </div>

              <p className="text-xs text-[var(--ink-muted)] mt-2 max-w-xs">
                Tantang Kaiju dalam kuis seru! Jawab cepat Kana, Kosakata &amp; Partikel sesuai levelmu.
              </p>

              <button
                type="button"
                onClick={() => handleLaunch('battle')}
                className="mt-4 w-44 pop-btn rounded-xl bg-[#D93829] text-white font-black text-base py-2.5 tracking-wider min-h-[46px]"
              >
                BATTLE
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
