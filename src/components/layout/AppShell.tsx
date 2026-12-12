import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Flame,
  Home,
  Languages,
  Layers,
  Menu,
  Mic,
  Moon,
  PenTool,
  Sun,
  User,
  Volume2,
  X,
} from 'lucide-react';
import { type ActiveTab, type TargetLevel, useApp } from '../../context/AppContext';
import { KaijuMiniIcon, NekoMiniIcon } from '../mascots/JapaneseMascots';

interface NavItem {
  id: ActiveTab;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Beranda & Ritme', shortLabel: 'Beranda', icon: Home },
  { id: 'kana', label: 'Huruf Kana', shortLabel: 'Kana', icon: PenTool },
  { id: 'kotoba', label: 'Kotoba SRS', shortLabel: 'Kotoba', icon: Layers },
  { id: 'bunpou', label: 'Bunpou & Kata Kerja', shortLabel: 'Bunpou', icon: Languages },
  { id: 'skills', label: '4 Keterampilan', shortLabel: 'Latihan', icon: BookOpen },
  { id: 'exam', label: 'Simulasi Ujian', shortLabel: 'Ujian', icon: ClipboardCheck },
  { id: 'battle', label: 'Kaiju Boss Battle', shortLabel: 'Battle', icon: KaijuMiniIcon },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    activeTab,
    setActiveTab,
    theme,
    toggleTheme,
    voiceGender,
    setVoiceGender,
    targetLevel,
    setTargetLevel,
    streakDays,
    totalXp,
    openPitchModal,
    resetOnboarding,
  } = useApp();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleOpenDefaultMic = () => {
    openPitchModal({
      text: '日本語を勉強しています',
      reading: 'にほんごをべんきょうしています',
      romaji: 'Nihongo o benkyou shite imasu',
      pitchType: 'Heiban',
      pitchCurve: [0.3, 0.8, 0.8, 0.8, 0.8, 0.8],
    });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-canvas)] text-[var(--ink-primary)] transition-colors duration-200">
      {/* DESKTOP SIDEBAR (>1024px) */}
      <aside
        className={`hidden lg:flex flex-col shrink-0 bg-[var(--bg-card)] transition-all duration-200 ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
        aria-label="Navigasi Utama Desktop"
      >
        <div className="p-4 flex items-center justify-between gap-2">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2">
              <NekoMiniIcon className="w-10 h-10 shrink-0" />
              <div>
                <div className="font-extrabold text-sm tracking-tight leading-none">KANA-POP!</div>
                <div className="text-[11px] font-mono-code text-[var(--ink-muted)]">Nihongo {targetLevel}</div>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setSidebarCollapsed((v) => !v)}
            className="p-2 rounded-lg border-2 border-[var(--border-ink)] hover:bg-[#F2B705]/20 min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label={sidebarCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'}
          >
            {sidebarCollapsed ? <Menu className="w-4 h-4" aria-hidden="true" /> : <X className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left font-bold text-sm transition-all min-h-[44px] ${
                  active
                    ? 'bg-[#F2B705] text-[#18181B] border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B]'
                    : 'hover:bg-black/5 dark:hover:bg-white/5 border-2 border-transparent'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-3 space-y-2">
          <button
            type="button"
            onClick={handleOpenDefaultMic}
            className="w-full pop-btn rounded-xl bg-[#D93829] text-white font-bold text-sm py-2.5 px-3 flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Mic className="w-4 h-4 shrink-0" aria-hidden="true" />
            {!sidebarCollapsed && <span>AI Cek Pelafalan</span>}
          </button>
          {!sidebarCollapsed && (
            <button
              type="button"
              onClick={resetOnboarding}
              className="w-full text-xs font-semibold text-[var(--ink-muted)] hover:underline py-1.5"
            >
              Ganti Maskot &amp; Level
            </button>
          )}
        </div>
      </aside>

      {/* MAIN CONTENT COLUMN */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP HEADER BAR (All breakpoints) */}
        <header className="sticky top-0 z-30 bg-[var(--bg-card)]/95 backdrop-blur-sm px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 lg:hidden">
            <NekoMiniIcon className="w-8 h-8 shrink-0" />
            <span className="font-extrabold text-sm tracking-tight">KANA-POP!</span>
          </div>

          <div className="hidden lg:flex items-center gap-2.5">
            <span className="hanko-stamp px-2 py-0.5 text-xs rounded">合格</span>
            <span className="text-xs font-bold text-[var(--ink-muted)]">Level Aktif:</span>
            <select
              aria-label="Pilih Level Belajar"
              value={targetLevel}
              onChange={(e) => setTargetLevel(e.target.value as TargetLevel)}
              className="px-2.5 py-1 rounded-lg border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] text-xs font-black"
            >
              <option value="KANA">Nol / Kana Dasar</option>
              <option value="N5">JLPT N5</option>
              <option value="N4">JLPT N4</option>
              <option value="JFT-A2">JFT-Basic A2</option>
            </select>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-end">
            {/* Voice Gender Switch */}
            <div
              className="flex items-center rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] p-0.5"
              role="group"
              aria-label="Pilih Suara Penutur Asli"
            >
              <button
                type="button"
                onClick={() => setVoiceGender('male')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 min-h-[34px] transition-colors ${
                  voiceGender === 'male' ? 'bg-[#1E3A5F] text-white' : 'text-[var(--ink-muted)]'
                }`}
                title="Suara Pria (ElevenLabs)"
              >
                <User className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pria</span>
              </button>
              <button
                type="button"
                onClick={() => setVoiceGender('female')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1 min-h-[34px] transition-colors ${
                  voiceGender === 'female' ? 'bg-[#F27D72] text-[#18181B]' : 'text-[var(--ink-muted)]'
                }`}
                title="Suara Wanita (ElevenLabs)"
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Wanita</span>
              </button>
            </div>

            {/* Streak & XP */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl border-2 border-[var(--border-ink)] bg-[#F2B705]/20 text-xs font-extrabold">
              <Flame className="w-4 h-4 text-[#D93829]" aria-hidden="true" />
              <span>{streakDays} Hari</span>
              <span className="opacity-40">|</span>
              <span className="font-mono-code">{totalXp} XP</span>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-card)] hover:bg-[#F2B705]/20 min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        {/* TABLET HORIZONTAL SUB-NAV (640px - 1024px) */}
        <nav
          className="hidden sm:flex lg:hidden items-center gap-2 px-4 py-2 bg-[var(--bg-card)] overflow-x-auto"
          aria-label="Navigasi Tablet"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap min-h-[40px] ${
                  active
                    ? 'bg-[#F2B705] text-[#18181B] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B]'
                    : 'border-2 border-transparent hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleOpenDefaultMic}
            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#D93829] text-white text-xs font-bold border-2 border-[#18181B] min-h-[40px] shrink-0"
          >
            <Mic className="w-4 h-4" aria-hidden="true" />
            <span>Mic AI</span>
          </button>
        </nav>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-4 sm:p-6 pb-28 sm:pb-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* MOBILE BOTTOM FLOATING DOCK (<640px) with prominent centered AI Mic button */}
      <nav
        className="sm:hidden fixed bottom-3 left-3 right-3 z-40"
        aria-label="Navigasi Bawah Mobile"
      >
        <div className="relative bg-[#18181B] text-white rounded-2xl border-2 border-[#18181B] shadow-[0_8px_24px_rgba(0,0,0,0.35)] px-2 py-1.5 flex items-center justify-around">
          {NAV_ITEMS.slice(0, 2).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center px-2 py-1 rounded-xl min-w-[48px] min-h-[44px] ${
                  active ? 'text-[#F2B705]' : 'text-zinc-300'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] font-bold mt-0.5">{item.shortLabel}</span>
              </button>
            );
          })}

          {/* Centered Prominent AI Mic Button */}
          <button
            type="button"
            onClick={handleOpenDefaultMic}
            aria-label="Buka AI Pelafalan dan Pitch Accent"
            className="-mt-7 w-14 h-14 rounded-full bg-[#F2B705] text-[#18181B] border-[3px] border-[#18181B] shadow-[0_4px_0_#D93829] flex items-center justify-center active:translate-y-0.5 transition-transform"
          >
            <Mic className="w-6 h-6 stroke-[2.5]" aria-hidden="true" />
          </button>

          {NAV_ITEMS.slice(2, 4).map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center px-2 py-1 rounded-xl min-w-[48px] min-h-[44px] ${
                  active ? 'text-[#F2B705]' : 'text-zinc-300'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] font-bold mt-0.5">{item.shortLabel}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setActiveTab(activeTab === 'skills' ? 'exam' : 'skills')}
            className={`flex flex-col items-center justify-center px-2 py-1 rounded-xl min-w-[48px] min-h-[44px] ${
              activeTab === 'skills' || activeTab === 'exam' ? 'text-[#F2B705]' : 'text-zinc-300'
            }`}
          >
            <BookOpen className="w-5 h-5" aria-hidden="true" />
            <span className="text-[10px] font-bold mt-0.5">
              {activeTab === 'exam' ? 'Ujian' : '4-Skill'}
            </span>
          </button>
        </div>
      </nav>
    </div>
  );
};
