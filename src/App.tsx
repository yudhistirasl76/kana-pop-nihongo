import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { OnboardingView } from './components/onboarding/OnboardingView';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './components/dashboard/DashboardView';
import { KanaModule } from './components/kana/KanaModule';
import { KotobaModule } from './components/kotoba/KotobaModule';
import { BunpouModule } from './components/bunpou/BunpouModule';
import { SkillsModule } from './components/skills/SkillsModule';
import { ExamModule } from './components/exam/ExamModule';
import { PitchAnalyzerModal } from './components/ai/PitchAnalyzerModal';
import { KaijuBattleModule } from './components/battle/KaijuBattleModule';

const MainRouter: React.FC = () => {
  const { onboardingDone, activeTab } = useApp();

  if (!onboardingDone) {
    return <OnboardingView />;
  }

  return (
    <>
      <AppShell>
        {activeTab === 'dashboard' && <DashboardView />}
        {activeTab === 'kana' && <KanaModule />}
        {activeTab === 'kotoba' && <KotobaModule />}
        {activeTab === 'bunpou' && <BunpouModule />}
        {activeTab === 'skills' && <SkillsModule />}
        {activeTab === 'exam' && <ExamModule />}
        {activeTab === 'battle' && <KaijuBattleModule />}
      </AppShell>
      <PitchAnalyzerModal />
    </>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}

export default App;
