import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Target } from 'lucide-react';
import { type DailyGoalMinutes, type TargetLevel, useApp } from '../../context/AppContext';
import { NekoKaijuMascot } from '../mascots/JapaneseMascots';

const LEVELS: Array<{ id: TargetLevel; title: string; subtitle: string; badge: string }> = [
  { id: 'KANA', title: 'Nol / Kana Dasar', subtitle: 'Mulai dari 46 Hiragana & 46 Katakana + pelafalan.', badge: 'あ・ア' },
  { id: 'N5', title: 'JLPT N5', subtitle: 'Tata bahasa dasar, partikel inti & 800 kosakata harian.', badge: 'N5' },
  { id: 'N4', title: 'JLPT N4', subtitle: 'Percakapan alami, konjugasi lanjutan & bacaan pendek.', badge: 'N4' },
  { id: 'JFT-A2', title: 'JFT-Basic A2', subtitle: 'Fokus kerja di Jepang (pabrik, kaigo, restoran) & skor 200+.', badge: 'Tokutei' },
];

export const OnboardingView: React.FC = () => {
  const { displayName, targetLevel, dailyGoalMinutes, setOnboarding } = useApp();
  const [name, setName] = useState(displayName === 'Pelajar Nihongo' ? '' : displayName);
  const [level, setLevel] = useState<TargetLevel>(targetLevel);
  const [goal, setGoal] = useState<DailyGoalMinutes>(dailyGoalMinutes);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOnboarding(name || 'Pelajar Nihongo', level, goal);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)] flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl pop-card rounded-3xl overflow-hidden"
      >
        <div className="bg-[#D93829] text-white p-6 sm:p-8 border-b-2 border-[#18181B] halftone-dots flex flex-col sm:flex-row items-center gap-5">
          <div className="bg-[#F6EFE2] rounded-2xl p-2 border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] shrink-0">
            <NekoKaijuMascot className="w-24 h-24 sm:w-28 sm:h-28" />
          </div>
          <div className="text-center sm:text-left">
            <div className="inline-block bg-[#F2B705] text-[#18181B] text-xs font-extrabold px-2.5 py-0.5 rounded-md border-2 border-[#18181B] mb-2">
              KANA-POP! NIHONGO
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Atur Target &amp; Ritme Belajarmu
            </h1>
            <p className="text-sm text-white/90 mt-1">
              Kurikulum 100% Bahasa Indonesia untuk JLPT N5, N4, dan JFT-Basic A2.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div>
            <label htmlFor="learner-name" className="block text-sm font-extrabold mb-2">
              Nama Panggilan
            </label>
            <input
              id="learner-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Budi atau Sari"
              className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-[#F2B705]"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold mb-3">
              <Target className="w-4 h-4 text-[#D93829]" aria-hidden="true" />
              <span>Pilih Level Target</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {LEVELS.map((item) => {
                const selected = level === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLevel(item.id)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition-all min-h-[76px] flex items-start justify-between gap-2 ${
                      selected
                        ? 'bg-[#F2B705]/25 border-[#18181B] shadow-[3px_3px_0px_#18181B]'
                        : 'border-[var(--border-ink)] bg-[var(--bg-canvas)] hover:bg-black/5'
                    }`}
                  >
                    <div>
                      <div className="font-extrabold text-sm flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="text-[11px] font-mono-code px-1.5 py-0.5 rounded bg-[#1E3A5F] text-white">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--ink-muted)] mt-1">{item.subtitle}</p>
                    </div>
                    {selected && (
                      <span className="w-6 h-6 rounded-full bg-[#3B7A57] text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-sm font-extrabold mb-3">
              <Clock className="w-4 h-4 text-[#1E3A5F]" aria-hidden="true" />
              <span>Target Waktu Harian (Ritme 3 Fase)</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {([30, 45] as DailyGoalMinutes[]).map((min) => {
                const selected = goal === min;
                return (
                  <button
                    key={min}
                    type="button"
                    onClick={() => setGoal(min)}
                    className={`p-4 rounded-2xl border-2 text-center transition-all min-h-[68px] ${
                      selected
                        ? 'bg-[#3B7A57] text-white border-[#18181B] shadow-[3px_3px_0px_#18181B]'
                        : 'border-[var(--border-ink)] bg-[var(--bg-canvas)]'
                    }`}
                  >
                    <div className="text-xl font-black font-mono-code">{min} Menit</div>
                    <div className={`text-xs mt-0.5 ${selected ? 'text-white/90' : 'text-[var(--ink-muted)]'}`}>
                      {min === 30 ? '10m Kotoba · 15m Bunpou · 5m Ulasan' : '15m Kotoba · 20m Bunpou · 10m Ulasan'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full pop-btn rounded-2xl bg-[#F2B705] text-[#18181B] font-black text-base py-3.5 px-6 min-h-[52px]"
          >
            Mulai Belajar Sekarang
          </button>
        </form>
      </motion.div>
    </div>
  );
};
