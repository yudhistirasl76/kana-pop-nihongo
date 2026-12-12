import React, { createContext, useContext, useEffect, useState } from 'react';
import { type VoiceGender } from '../lib/speech';

export type TargetLevel = 'KANA' | 'N5' | 'N4' | 'JFT-A2';
export type DailyGoalMinutes = 30 | 45;
export type ActiveTab = 'dashboard' | 'kana' | 'kotoba' | 'bunpou' | 'skills' | 'exam' | 'battle';

export interface SrsRecord {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  nextReviewAt: number;
  lastRating?: 'lupa' | 'sulit' | 'lumayan' | 'mudah';
}

export interface GrammarErrorLog {
  id: string;
  patternId: string;
  particle?: string;
  userSentence: string;
  correctedSentence: string;
  aiFeedback: string;
  createdAt: number;
}

export interface PitchTarget {
  text: string;
  reading: string;
  romaji: string;
  pitchType?: 'Heiban' | 'Atamadaka' | 'Nakadaka' | 'Odaka';
  pitchCurve?: number[];
}

interface AppState {
  onboardingDone: boolean;
  displayName: string;
  targetLevel: TargetLevel;
  dailyGoalMinutes: DailyGoalMinutes;
  voiceGender: VoiceGender;
  theme: 'light' | 'dark';
  activeTab: ActiveTab;
  streakDays: number;
  totalXp: number;
  weeklyActivity: number[]; // Mon-Sun minutes
  masteredKana: string[];
  srsRecords: Record<string, SrsRecord>;
  grammarLogs: GrammarErrorLog[];
  completedExams: Array<{ examId: string; score: number; maxScore: number; passed: boolean; date: string }>;
  pitchModalTarget: PitchTarget | null;
}

interface AppContextValue extends AppState {
  setOnboarding: (name: string, level: TargetLevel, goal: DailyGoalMinutes, startTab?: ActiveTab) => void;
  setTargetLevel: (level: TargetLevel) => void;
  setActiveTab: (tab: ActiveTab) => void;
  toggleTheme: () => void;
  setVoiceGender: (gender: VoiceGender) => void;
  markKanaMastered: (char: string) => void;
  rateSrsCard: (cardId: string, rating: 'lupa' | 'sulit' | 'lumayan' | 'mudah') => void;
  logGrammarAttempt: (log: Omit<GrammarErrorLog, 'id' | 'createdAt'>) => void;
  recordExamResult: (examId: string, score: number, maxScore: number, passed: boolean) => void;
  addXp: (amount: number) => void;
  openPitchModal: (target: PitchTarget) => void;
  closePitchModal: () => void;
  resetOnboarding: () => void;
}

const DEFAULT_STATE: AppState = {
  onboardingDone: false,
  displayName: 'Pelajar Nihongo',
  targetLevel: 'N5',
  dailyGoalMinutes: 30,
  voiceGender: 'female',
  theme: 'light',
  activeTab: 'dashboard',
  streakDays: 3,
  totalXp: 240,
  weeklyActivity: [25, 30, 15, 35, 30, 20, 10],
  masteredKana: ['あ', 'い', 'う', 'え', 'お'],
  srsRecords: {},
  grammarLogs: [],
  completedExams: [],
  pitchModalTarget: null,
};

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = 'kana_pop_nihongo_state_v1';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved), pitchModalTarget: null };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      const { pitchModalTarget: _, ...persistable } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const setOnboarding = (
    displayName: string,
    targetLevel: TargetLevel,
    dailyGoalMinutes: DailyGoalMinutes,
    startTab: ActiveTab = 'dashboard'
  ) => {
    setState((prev) => ({
      ...prev,
      onboardingDone: true,
      displayName: displayName.trim() || 'Pelajar Nihongo',
      targetLevel,
      dailyGoalMinutes,
      activeTab: startTab,
    }));
  };

  const setTargetLevel = (targetLevel: TargetLevel) => {
    setState((prev) => ({ ...prev, targetLevel }));
  };

  const resetOnboarding = () => {
    setState((prev) => ({ ...prev, onboardingDone: false }));
  };

  const setActiveTab = (activeTab: ActiveTab) => {
    setState((prev) => ({ ...prev, activeTab }));
  };

  const toggleTheme = () => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const setVoiceGender = (voiceGender: VoiceGender) => {
    setState((prev) => ({ ...prev, voiceGender }));
  };

  const markKanaMastered = (char: string) => {
    setState((prev) => {
      if (prev.masteredKana.includes(char)) return prev;
      return {
        ...prev,
        masteredKana: [...prev.masteredKana, char],
        totalXp: prev.totalXp + 10,
      };
    });
  };

  const rateSrsCard = (cardId: string, rating: 'lupa' | 'sulit' | 'lumayan' | 'mudah') => {
    setState((prev) => {
      const existing = prev.srsRecords[cardId] || {
        cardId,
        easeFactor: 2.5,
        intervalDays: 0,
        repetitions: 0,
        lapses: 0,
        nextReviewAt: Date.now(),
      };

      let { easeFactor, intervalDays, repetitions, lapses } = existing;
      if (rating === 'lupa') {
        repetitions = 0;
        intervalDays = 0;
        lapses += 1;
        easeFactor = Math.max(1.3, easeFactor - 0.2);
      } else if (rating === 'sulit') {
        repetitions += 1;
        intervalDays = Math.max(1, Math.round((intervalDays || 1) * 1.2));
        easeFactor = Math.max(1.3, easeFactor - 0.15);
      } else if (rating === 'lumayan') {
        repetitions += 1;
        intervalDays = repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.round(intervalDays * easeFactor);
      } else {
        repetitions += 1;
        intervalDays = repetitions === 1 ? 3 : Math.round((intervalDays || 2) * easeFactor * 1.3);
        easeFactor = Math.min(3.0, easeFactor + 0.1);
      }

      const nextReviewAt = Date.now() + intervalDays * 24 * 60 * 60 * 1000;
      const xpGain = rating === 'lupa' ? 5 : 15;

      return {
        ...prev,
        totalXp: prev.totalXp + xpGain,
        srsRecords: {
          ...prev.srsRecords,
          [cardId]: {
            cardId,
            easeFactor,
            intervalDays,
            repetitions,
            lapses,
            nextReviewAt,
            lastRating: rating,
          },
        },
      };
    });
  };

  const logGrammarAttempt = (log: Omit<GrammarErrorLog, 'id' | 'createdAt'>) => {
    setState((prev) => ({
      ...prev,
      totalXp: prev.totalXp + 15,
      grammarLogs: [
        { ...log, id: `gl-${Date.now()}`, createdAt: Date.now() },
        ...prev.grammarLogs.slice(0, 29),
      ],
    }));
  };

  const recordExamResult = (examId: string, score: number, maxScore: number, passed: boolean) => {
    setState((prev) => ({
      ...prev,
      totalXp: prev.totalXp + (passed ? 100 : 40),
      completedExams: [
        { examId, score, maxScore, passed, date: new Date().toLocaleDateString('id-ID') },
        ...prev.completedExams,
      ],
    }));
  };

  const addXp = (amount: number) => {
    setState((prev) => ({ ...prev, totalXp: prev.totalXp + amount }));
  };

  const openPitchModal = (target: PitchTarget) => {
    setState((prev) => ({ ...prev, pitchModalTarget: target }));
  };

  const closePitchModal = () => {
    setState((prev) => ({ ...prev, pitchModalTarget: null }));
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        setOnboarding,
        setTargetLevel,
        setActiveTab,
        toggleTheme,
        setVoiceGender,
        markKanaMastered,
        rateSrsCard,
        logGrammarAttempt,
        recordExamResult,
        addXp,
        openPitchModal,
        closePitchModal,
        resetOnboarding,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
