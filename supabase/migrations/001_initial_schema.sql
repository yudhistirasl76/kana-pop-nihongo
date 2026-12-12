-- KANA-POP! Nihongo - Supabase Initial Schema Migration
-- Tables: profiles, user_progress, srs_cards, grammar_logs, test_results

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT 'Pelajar Nihongo',
  target_level TEXT NOT NULL DEFAULT 'N5' CHECK (target_level IN ('KANA', 'N5', 'N4', 'JFT_A2')),
  daily_goal_minutes INTEGER NOT NULL DEFAULT 30 CHECK (daily_goal_minutes IN (30, 45)),
  preferred_voice TEXT NOT NULL DEFAULT 'female' CHECK (preferred_voice IN ('male', 'female')),
  theme_mode TEXT NOT NULL DEFAULT 'light' CHECK (theme_mode IN ('light', 'dark')),
  streak_days INTEGER NOT NULL DEFAULT 0,
  last_study_date DATE,
  total_xp INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. USER_PROGRESS
CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  module_type TEXT NOT NULL CHECK (module_type IN ('kana', 'kotoba', 'bunpou', 'choukai', 'kaiwa', 'dokkai', 'rhythm')),
  item_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('not_started', 'in_progress', 'mastered')),
  score INTEGER DEFAULT 0,
  attempts INTEGER NOT NULL DEFAULT 1,
  last_practiced_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, module_type, item_id)
);

-- 3. SRS_CARDS (Spaced Repetition System for Kotoba & Kanji)
CREATE TABLE IF NOT EXISTS public.srs_cards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  card_id TEXT NOT NULL,
  ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50,
  interval_days INTEGER NOT NULL DEFAULT 0,
  repetitions INTEGER NOT NULL DEFAULT 0,
  lapses INTEGER NOT NULL DEFAULT 0,
  last_rating TEXT CHECK (last_rating IN ('lupa', 'sulit', 'lumayan', 'mudah')),
  next_review_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, card_id)
);

-- 4. GRAMMAR_LOGS (Particle & Sentence Error Tracking for Phase 3 Review)
CREATE TABLE IF NOT EXISTS public.grammar_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  pattern_id TEXT NOT NULL,
  particle TEXT,
  user_sentence TEXT NOT NULL,
  corrected_sentence TEXT,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  ai_feedback TEXT,
  reviewed_in_phase3 BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. TEST_RESULTS (JLPT N5, N4 & JFT-Basic A2 Simulation Scores)
CREATE TABLE IF NOT EXISTS public.test_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  exam_type TEXT NOT NULL CHECK (exam_type IN ('JLPT_N5', 'JLPT_N4', 'JFT_BASIC_A2')),
  total_score INTEGER NOT NULL,
  max_score INTEGER NOT NULL,
  passed BOOLEAN NOT NULL DEFAULT FALSE,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  section_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb,
  answers_log JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_user_progress_user_module ON public.user_progress(user_id, module_type);
CREATE INDEX IF NOT EXISTS idx_srs_cards_due ON public.srs_cards(user_id, next_review_at);
CREATE INDEX IF NOT EXISTS idx_grammar_logs_user_incorrect ON public.grammar_logs(user_id, is_correct, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_test_results_user_exam ON public.test_results(user_id, exam_type, created_at DESC);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.srs_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.grammar_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_results ENABLE ROW LEVEL SECURITY;

-- POLICIES: Users can only read/write their own rows
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can manage own progress" ON public.user_progress FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own srs cards" ON public.srs_cards FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own grammar logs" ON public.grammar_logs FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own test results" ON public.test_results FOR ALL USING (auth.uid() = user_id);

-- AUTO-UPDATE updated_at TRIGGER
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER on_profiles_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- AUTO-CREATE PROFILE ON SIGNUP
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', 'Pelajar Nihongo'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
