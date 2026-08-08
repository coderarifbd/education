import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';

// Module 1
import { TopicMaterials } from './components/study/TopicMaterials';
import { McqBank } from './components/study/McqBank';
import { CustomPracticeModal } from './components/study/CustomPracticeModal';
import { PreviousYearBank } from './components/study/PreviousYearBank';
import { CurrentAffairs } from './components/study/CurrentAffairs';

// Module 2
import { LiveModelTest } from './components/testing/LiveModelTest';
import { CatAdaptiveEngine } from './components/testing/CatAdaptiveEngine';

// Module 3
import { PerformanceDashboard } from './components/analytics/PerformanceDashboard';
import { AiWeaknessTracker } from './components/analytics/AiWeaknessTracker';
import { BangladeshRanking } from './components/analytics/BangladeshRanking';

// Module 4
import { BookmarksAndNotes } from './components/user/BookmarksAndNotes';
import { ExamPlanner } from './components/user/ExamPlanner';
import { MistakeBacklog } from './components/user/MistakeBacklog';

// Module 5
import { DailyStreakReward } from './components/community/DailyStreakReward';
import { QuizBattleDuel } from './components/community/QuizBattleDuel';

// Module 6
import { MonetizationPlans } from './components/admin/MonetizationPlans';
import { AdminCms } from './components/admin/AdminCms';
import { BackendControlCenter } from './components/backend/BackendControlCenter';

const MainContent: React.FC = () => {
  const { activeTab, isDarkMode, userRole } = useApp();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return userRole === 'student' ? <StudentDashboard /> : <AdminDashboard />;
      
      // Module 1: Study Core
      case 'study-topics':
        return <TopicMaterials />;
      case 'mcq-bank':
        return <McqBank />;
      case 'practice-set':
        return <CustomPracticeModal />;
      case 'previous-years':
        return <PreviousYearBank />;
      case 'current-affairs':
        return <CurrentAffairs />;

      // Module 2: Testing Engine
      case 'live-mock-test':
        return <LiveModelTest />;
      case 'cat-adaptive':
        return <CatAdaptiveEngine />;

      // Module 3: Analytics & AI Tutor
      case 'ai-analytics':
        return <PerformanceDashboard />;
      case 'weakness-tracker':
        return <AiWeaknessTracker />;
      case 'bangladesh-ranking':
        return <BangladeshRanking />;

      // Module 4: Personalization
      case 'bookmarks-notes':
        return <BookmarksAndNotes />;
      case 'exam-planner':
        return <ExamPlanner />;
      case 'mistake-backlog':
        return <MistakeBacklog />;

      // Module 5: Community & Gamification
      case 'daily-streak':
        return <DailyStreakReward />;
      case 'quiz-battle':
        return <QuizBattleDuel />;

      // Module 6: Monetization & Admin
      case 'pricing-plans':
        return <MonetizationPlans />;
      case 'admin-cms':
        return <AdminCms />;
      case 'backend-architecture':
        return <BackendControlCenter />;

      default:
        return userRole === 'student' ? <StudentDashboard /> : <AdminDashboard />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 ${
      isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <Navbar />
      
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-x-hidden">
          {renderActiveTab()}
        </main>
      </div>

      <footer className={`py-6 border-t text-center text-xs transition ${
        isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-500' : 'bg-white border-slate-200 text-slate-500'
      }`}>
        <p>© 2026 মেধাকুঞ্জ (MedhaKunj) Job Prep Engine • High Performance & Scalable Candidate Platform</p>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
