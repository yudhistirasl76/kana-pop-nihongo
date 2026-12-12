import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  Send,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { KOTOBA_LIST } from '../../data/kotobaData';
import { GRAMMAR_PATTERNS } from '../../data/bunpouData';
import { checkGrammarWithAI, type GrammarCheckResult } from '../../lib/aiClient';
import { playFeedbackTone, speakJapanese } from '../../lib/speech';
import { DarumaStreakMascot, NekoKaijuMascot, RamenRiderMascot } from '../mascots/JapaneseMascots';

const DAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export const DashboardView: React.FC = () => {
  const {
    displayName,
    targetLevel,
    dailyGoalMinutes,
    voiceGender,
    streakDays,
    totalXp,
    weeklyActivity,
    masteredKana,
    srsRecords,
    grammarLogs,
    logGrammarAttempt,
    setActiveTab,
    addXp,
  } = useApp();

  // Guided 3-Phase Daily Rhythm Timer
  const phaseDurations = useMemo(() => {
    return dailyGoalMinutes === 30
      ? [10 * 60, 15 * 60, 5 * 60]
      : [15 * 60, 20 * 60, 10 * 60];
  }, [dailyGoalMinutes]);

  const [activePhase, setActivePhase] = useState<0 | 1 | 2>(0);
  const [secondsLeft, setSecondsLeft] = useState(phaseDurations[0]);
  const [timerRunning, setTimerRunning] = useState(false);

  // Phase 1 Kotoba quick focus
  const [kotobaIndex, setKotobaIndex] = useState(0);
  // Phase 2 Bunpou "Buat 3-5 Kalimat Sendiri"
  const [sentenceInput, setSentenceInput] = useState('');
  const [checkingGrammar, setCheckingGrammar] = useState(false);
  const [grammarResult, setGrammarResult] = useState<GrammarCheckResult | null>(null);
  const [phase2SentencesDone, setPhase2SentencesDone] = useState(0);

  // Phase 3 Quick Review
  const [reviewAnswered, setReviewAnswered] = useState<Record<string, number>>({});

  useEffect(() => {
    setSecondsLeft(phaseDurations[activePhase]);
  }, [activePhase, phaseDurations]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (activePhase < 2) {
            const next = (activePhase + 1) as 0 | 1 | 2;
            setActivePhase(next);
            playFeedbackTone('stamp');
            return phaseDurations[next];
          }
          setTimerRunning(false);
          playFeedbackTone('correct');
          addXp(50);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, activePhase, phaseDurations, addXp]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Real Analytics derived from state
  const srsValues = Object.values(srsRecords);
  const masteredKotobaCount = srsValues.filter((r) => r.repetitions >= 2).length;
  const dueOrHardCount = srsValues.filter((r) => r.lapses > 0 || r.lastRating === 'lupa' || r.lastRating === 'sulit').length;
  const totalPracticedCount = masteredKana.length + srsValues.length + grammarLogs.length;
  const estimatedVocab = masteredKotobaCount * 12 + masteredKana.length * 3;
  const resumeProgressPct = Math.min(100, Math.round((masteredKana.length / 46) * 100));

  const currentKotoba = KOTOBA_LIST[kotobaIndex % KOTOBA_LIST.length];
  const focusPattern = GRAMMAR_PATTERNS[0];

  const handleCheckSentence = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sentenceInput.trim()) return;
    setCheckingGrammar(true);
    const res = await checkGrammarWithAI(sentenceInput, focusPattern.formula, focusPattern.meaningId);
    setGrammarResult(res);
    setCheckingGrammar(false);
    setPhase2SentencesDone((c) => c + 1);
    playFeedbackTone(res.isCorrect ? 'correct' : 'wrong');
    logGrammarAttempt({
      patternId: focusPattern.id,
      particle: 'は',
      userSentence: sentenceInput,
      correctedSentence: res.correctedSentence,
      aiFeedback: res.particleAnalysis,
    });
  };

  const maxWeekly = Math.max(...weeklyActivity, 45);

  return (
    <div className="space-y-6">
      {/* HERO RESUME CARD + MASCOT */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-8 pop-card rounded-3xl p-5 sm:p-6 bg-[#1E3A5F] text-white relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-md bg-[#F2B705] text-[#18181B] text-xs font-black border border-[#18181B]">
                  TARGET: {targetLevel}
                </span>
                <span className="text-xs font-mono-code text-white/80">
                  Ritme Harian {dailyGoalMinutes} Menit
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Okaeri, {displayName}!
              </h1>
              <p className="text-sm text-white/85 max-w-xl">
                Lanjutkan bab terakhir Anda. Selesaikan 3 fase ritme harian untuk menjaga win streak {streakDays} hari.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('kana')}
                  className="pop-btn rounded-xl bg-[#F2B705] text-[#18181B] font-extrabold text-sm px-4 py-2.5 min-h-[44px]"
                >
                  Lanjutkan Belajar Kana
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('kotoba')}
                  className="pop-btn rounded-xl bg-white text-[#18181B] font-bold text-sm px-4 py-2.5 min-h-[44px]"
                >
                  Buka Flashcard SRS
                </button>
              </div>
            </div>

            {/* Circular Progress Ring + Neko-Kaiju Mascot */}
            <div className="flex items-center gap-4 shrink-0 bg-[#F6EFE2] text-[#18181B] p-3.5 rounded-2xl border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B]">
              <NekoKaijuMascot className="w-20 h-20 sm:w-24 sm:h-24" />
              <div className="text-center pr-1">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                  <circle cx="32" cy="32" r="26" fill="none" stroke="#E4E4E7" strokeWidth="7" />
                  <circle
                    cx="32"
                    cy="32"
                    r="26"
                    fill="none"
                    stroke="#3B7A57"
                    strokeWidth="7"
                    strokeDasharray={`${(resumeProgressPct / 100) * 163.36} 163.36`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="-mt-11 text-sm font-black font-mono-code">{resumeProgressPct}%</div>
                <div className="mt-5 text-[11px] font-bold text-zinc-600">Kana Dasar</div>
              </div>
            </div>
          </div>
        </div>

        {/* DARUMA WIN STREAK & BADGES */}
        <div className="xl:col-span-4 pop-card rounded-3xl p-5 flex items-center gap-4 bg-[var(--bg-card)]">
          <DarumaStreakMascot className="w-24 h-24 shrink-0" />
          <div className="space-y-1.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#D93829]">
              Win Streak Harian
            </div>
            <div className="text-2xl font-black font-mono-code">{streakDays} Hari Berturut</div>
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F2B705]/25 border border-[#18181B] text-[11px] font-bold">
                <Award className="w-3.5 h-3.5 text-[#D93829]" aria-hidden="true" />
                {totalXp >= 200 ? 'Pemula Tekun' : 'Langkah Awal'}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#3B7A57]/20 border border-[#18181B] text-[11px] font-bold">
                {masteredKana.length}/46 Kana
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* GUIDED 30-45 MINUTE DAILY RHYTHM WORKSPACE */}
      <section className="pop-card rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b-2 border-[var(--border-ink)]">
          <div className="flex items-center gap-3">
            <RamenRiderMascot className="w-16 h-16 shrink-0" />
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold">
                Timer Terpandu Ritme Harian ({dailyGoalMinutes} Menit)
              </h2>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                3 fase otomatis: Kotoba, Bunpou + Cek Kalimat AI, dan Ulasan Kilat.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <div className="px-4 py-2 rounded-xl border-2 border-[var(--border-ink)] bg-[#18181B] text-[#F2B705] font-mono-code text-xl font-black">
              {formatTime(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="pop-btn rounded-xl bg-[#3B7A57] text-white px-4 py-2.5 font-bold text-sm flex items-center gap-1.5 min-h-[44px]"
            >
              {timerRunning ? <Pause className="w-4 h-4" aria-hidden="true" /> : <Play className="w-4 h-4" aria-hidden="true" />}
              <span>{timerRunning ? 'Jeda' : 'Mulai'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(phaseDurations[activePhase]);
              }}
              className="pop-btn rounded-xl bg-[var(--bg-canvas)] px-3 py-2.5 min-h-[44px]"
              aria-label="Reset timer fase"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3 Phase Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
          {[
            { idx: 0 as const, label: 'Fase 1: Kotoba', time: dailyGoalMinutes === 30 ? '10 Menit' : '15 Menit' },
            { idx: 1 as const, label: 'Fase 2: Bunpou + AI', time: dailyGoalMinutes === 30 ? '15 Menit' : '20 Menit' },
            { idx: 2 as const, label: 'Fase 3: Ulasan Kilat', time: dailyGoalMinutes === 30 ? '5 Menit' : '10 Menit' },
          ].map((p) => {
            const active = activePhase === p.idx;
            return (
              <button
                key={p.idx}
                type="button"
                onClick={() => setActivePhase(p.idx)}
                className={`p-3 rounded-2xl border-2 text-left transition-all min-h-[54px] flex items-center justify-between ${
                  active
                    ? 'bg-[#F2B705] text-[#18181B] border-[#18181B] shadow-[3px_3px_0px_#18181B]'
                    : 'border-[var(--border-ink)] bg-[var(--bg-canvas)]'
                }`}
              >
                <span className="font-extrabold text-sm">{p.label}</span>
                <span className="text-xs font-mono-code font-bold px-2 py-0.5 rounded bg-black/10">{p.time}</span>
              </button>
            );
          })}
        </div>

        {/* Phase Content */}
        {activePhase === 0 && (
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#1E3A5F] text-white">
                {currentKotoba.category} · {currentKotoba.level}
              </span>
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl font-black font-jp">{currentKotoba.kanji}</span>
                <span className="text-base font-jp text-[var(--ink-muted)]">({currentKotoba.reading})</span>
              </div>
              <div className="text-base font-extrabold text-[#D93829]">{currentKotoba.meaningId}</div>
              <p className="text-xs text-[var(--ink-muted)] font-jp">{currentKotoba.exampleJp} ({currentKotoba.exampleId})</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => speakJapanese(currentKotoba.exampleJp, { gender: voiceGender })}
                className="pop-btn rounded-xl bg-[#D93829] text-white px-4 py-2.5 text-sm font-bold flex items-center gap-2 min-h-[44px]"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>Ucapkan Keras</span>
              </button>
              <button
                type="button"
                onClick={() => setKotobaIndex((i) => i + 1)}
                className="pop-btn rounded-xl bg-[var(--bg-card)] px-4 py-2.5 text-sm font-bold min-h-[44px]"
              >
                Kata Berikutnya
              </button>
            </div>
          </div>
        )}

        {activePhase === 1 && (
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-xs font-extrabold text-[#3B7A57]">
                  Workspace "Buat 3-5 Kalimat Sendiri" ({phase2SentencesDone}/5 selesai)
                </div>
                <div className="font-extrabold text-base mt-0.5">{focusPattern.title}</div>
                <div className="text-xs font-jp text-[var(--ink-muted)]">Contoh: {focusPattern.examples[0].jp} ({focusPattern.examples[0].id})</div>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(focusPattern.examples[0].jp, { gender: voiceGender })}
                className="pop-btn rounded-xl bg-[var(--bg-card)] px-3 py-2 text-xs font-bold flex items-center gap-1.5 min-h-[40px] self-start"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>Dengar Contoh</span>
              </button>
            </div>

            <form onSubmit={handleCheckSentence} className="flex flex-col sm:flex-row gap-2.5">
              <label htmlFor="phase2-sentence" className="sr-only">Tulis kalimat Bahasa Jepang</label>
              <input
                id="phase2-sentence"
                type="text"
                value={sentenceInput}
                onChange={(e) => setSentenceInput(e.target.value)}
                placeholder="Tulis kalimatmu, misal: 私は工場のスタッフです"
                className="flex-1 px-4 py-2.5 rounded-xl border-2 border-[var(--border-ink)] bg-[var(--bg-card)] text-sm font-jp"
              />
              <button
                type="submit"
                disabled={checkingGrammar}
                className="pop-btn rounded-xl bg-[#3B7A57] text-white px-5 py-2.5 text-sm font-extrabold flex items-center justify-center gap-2 min-h-[44px]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{checkingGrammar ? 'Memeriksa...' : 'Periksa AI'}</span>
              </button>
            </form>

            {grammarResult && (
              <div
                className={`p-3.5 rounded-xl border-2 text-sm space-y-1 ${
                  grammarResult.isCorrect
                    ? 'bg-[#3B7A57]/15 border-[#3B7A57]'
                    : 'bg-[#D93829]/15 border-[#D93829]'
                }`}
              >
                <div className="font-extrabold flex items-center gap-2">
                  {grammarResult.isCorrect ? (
                    <CheckCircle2 className="w-4 h-4 text-[#3B7A57]" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#D93829]" aria-hidden="true" />
                  )}
                  <span>Skor Tata Bahasa: {grammarResult.score}%</span>
                </div>
                <p className="text-xs">{grammarResult.particleAnalysis}</p>
                {grammarResult.correctedSentence && (
                  <p className="text-xs font-jp font-bold">Saran kalimat: {grammarResult.correctedSentence}</p>
                )}
              </div>
            )}
          </div>
        )}

        {activePhase === 2 && (
          <div className="p-4 sm:p-5 rounded-2xl border-2 border-[var(--border-ink)] bg-[var(--bg-canvas)] space-y-3">
            <div className="font-extrabold text-sm">Kuis Kilat Partikel &amp; Log Kesalahan Terbaru</div>
            <p className="text-xs text-[var(--ink-muted)]">
              Pilih partikel yang tepat: 「工場（　）働きます。」 (Saya bekerja di pabrik)
            </p>
            <div className="flex flex-wrap gap-2">
              {['に', 'で', 'を', 'へ'].map((opt, idx) => {
                const chosen = reviewAnswered['q1'] === idx;
                const isRight = opt === 'で';
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setReviewAnswered({ q1: idx });
                      playFeedbackTone(isRight ? 'correct' : 'wrong');
                    }}
                    className={`pop-btn rounded-xl px-5 py-2 font-jp font-black text-base min-h-[44px] ${
                      chosen
                        ? isRight
                          ? 'bg-[#3B7A57] text-white'
                          : 'bg-[#D93829] text-white'
                        : 'bg-[var(--bg-card)]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {reviewAnswered['q1'] !== undefined && (
              <p className="text-xs font-semibold text-[#3B7A57]">
                Partikel で (de) digunakan karena "bekerja" adalah aktivitas aktif di lokasi pabrik.
              </p>
            )}
          </div>
        )}
      </section>

      {/* ANALYTICS: 4 STAT CARDS + WEEKLY BAR CHART */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          {[
            { label: 'Kosakata Dikuasai', value: masteredKotobaCount, sub: 'Kartu SRS mantap', accent: 'text-[#3B7A57]' },
            { label: 'Estimasi Kosakata', value: estimatedVocab, sub: 'Termasuk Kana & kanji', accent: 'text-[#1E3A5F] dark:text-[#F2B705]' },
            { label: 'Kata Perlu Diulang', value: dueOrHardCount, sub: 'Prioritas SRS hari ini', accent: 'text-[#D93829]' },
            { label: 'Total Latihan', value: totalPracticedCount, sub: 'Kana, SRS & Bunpou', accent: 'text-[#18181B] dark:text-white' },
          ].map((stat) => (
            <div key={stat.label} className="pop-card rounded-2xl p-4 flex flex-col justify-between">
              <div className="text-xs font-bold text-[var(--ink-muted)]">{stat.label}</div>
              <div className={`text-3xl font-black font-mono-code my-1.5 ${stat.accent}`}>{stat.value}</div>
              <div className="text-[11px] text-[var(--ink-muted)]">{stat.sub}</div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 pop-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-extrabold text-base">Grafik Aktivitas Mingguan (Menit)</h3>
              <p className="text-xs text-[var(--ink-muted)]">Target harian: {dailyGoalMinutes} menit/hari</p>
            </div>
            <span className="hanko-stamp px-2 py-0.5 text-xs rounded">毎日</span>
          </div>
          <div className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-36 pt-4">
            {weeklyActivity.map((mins, idx) => {
              const heightPct = Math.max(12, Math.round((mins / maxWeekly) * 100));
              const hitGoal = mins >= dailyGoalMinutes;
              return (
                <div key={DAYS[idx]} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[11px] font-mono-code font-bold text-[var(--ink-muted)]">{mins}m</span>
                  <div
                    className={`w-full rounded-t-xl border-2 border-[#18181B] transition-all ${
                      hitGoal ? 'bg-[#3B7A57]' : 'bg-[#F2B705]'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                  <span className="text-xs font-bold">{DAYS[idx]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
