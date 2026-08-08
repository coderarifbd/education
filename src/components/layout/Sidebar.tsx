import React from 'react';
import { useApp } from '../../context/AppContext';
import type { ActiveTab } from '../../types';
import { 
  LayoutDashboard, 
  BookOpen, 
  Database, 
  SlidersHorizontal, 
  FileCheck2, 
  Newspaper, 
  Timer, 
  Cpu, 
  BarChart3, 
  BrainCircuit, 
  Trophy, 
  Bookmark, 
  CalendarRange, 
  RotateCcw, 
  Flame, 
  Swords, 
  Sparkles, 
  ShieldCheck,
  Server
} from 'lucide-react';

interface NavItem {
  id: ActiveTab;
  labelBn: string;
  labelEn: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

interface NavSection {
  titleBn: string;
  titleEn: string;
  items: NavItem[];
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, isDarkMode, lang, mistakeBacklog } = useApp();

  const sections: NavSection[] = [
    {
      titleBn: 'মূল ড্যাশবোর্ড',
      titleEn: 'Overview',
      items: [
        { id: 'dashboard', labelBn: 'ড্যাশবোর্ড সমাহার', labelEn: 'Dashboard Overview', icon: LayoutDashboard }
      ]
    },
    {
      titleBn: '১. লার্নিং ও প্রিপারেশন (Study Core)',
      titleEn: '1. Study Core',
      items: [
        { id: 'study-topics', labelBn: 'টপিক-ভিত্তিক পড়া ও শর্টকাট', labelEn: 'Topic Study & Formulas', icon: BookOpen },
        { id: 'mcq-bank', labelBn: 'স্মার্ট MCQ ব্যাংক', labelEn: 'Smart MCQ Bank', icon: Database, badge: '৩k+ MCQs', badgeColor: 'bg-indigo-500/20 text-indigo-400' },
        { id: 'practice-set', labelBn: 'কাস্টম প্র্যাকটিস সেট', labelEn: 'Custom Practice Set', icon: SlidersHorizontal },
        { id: 'previous-years', labelBn: 'প্রিভিয়াস ইয়ার সমাধান', labelEn: 'Past Exam Solutions', icon: FileCheck2 },
        { id: 'current-affairs', labelBn: 'ডেইলি কারেন্ট অ্যাফেয়ার্স', labelEn: 'Daily Current Affairs', icon: Newspaper, badge: 'NEW', badgeColor: 'bg-emerald-500/20 text-emerald-400' }
      ]
    },
    {
      titleBn: '২. মক টেস্ট ও এক্সাম ইঞ্জিন',
      titleEn: '2. Testing Engine',
      items: [
        { id: 'live-mock-test', labelBn: 'লাইভ মডেল টেস্ট', labelEn: 'Live Model Test', icon: Timer, badge: 'LIVE', badgeColor: 'bg-rose-500 text-white animate-pulse' },
        { id: 'cat-adaptive', labelBn: 'অ্যাডাপ্টিভ টেস্টিং (CAT Engine)', labelEn: 'Adaptive Test (CAT)', icon: Cpu }
      ]
    },
    {
      titleBn: '৩. এআই ও পারফরম্যান্স অ্যানালিটিক্স',
      titleEn: '3. Analytics & AI Tutor',
      items: [
        { id: 'ai-analytics', labelBn: 'স্মার্ট পারফরম্যান্স রিপোর্ট', labelEn: 'Performance Analytics', icon: BarChart3 },
        { id: 'weakness-tracker', labelBn: 'এআই উইকনেস ট্র্যাকার', labelEn: 'AI Weakness Tracker', icon: BrainCircuit, badge: 'AI', badgeColor: 'bg-purple-500/20 text-purple-400' },
        { id: 'bangladesh-ranking', labelBn: 'অল-বাংলাদেশ র্যাঙ্কিং', labelEn: 'All-BD Ranking', icon: Trophy }
      ]
    },
    {
      titleBn: '৪. পারসোনালাইজেশন ও ড্যাশবোর্ড',
      titleEn: '4. Personalization',
      items: [
        { id: 'bookmarks-notes', labelBn: 'বুকমার্ক ও কাস্টম নোটস', labelEn: 'Bookmarks & Notes', icon: Bookmark },
        { id: 'exam-planner', labelBn: 'কাস্টম প্রিপারেশন প্ল্যানার', labelEn: 'Preparation Planner', icon: CalendarRange },
        { id: 'mistake-backlog', labelBn: 'মিস্টেক ব্যাকলগ (Error Queue)', labelEn: 'Mistake Backlog', icon: RotateCcw, badge: `${mistakeBacklog.length}`, badgeColor: 'bg-amber-500/20 text-amber-400' }
      ]
    },
    {
      titleBn: '৫. কম্যুনিটি ও গ্যামিফিকেশন',
      titleEn: '5. Community & Games',
      items: [
        { id: 'daily-streak', labelBn: 'ডেইলি স্ট্রিক ও পুরষ্কার', labelEn: 'Daily Streak & Badges', icon: Flame },
        { id: 'quiz-battle', labelBn: '১-অন-১ কুইজ ব্যাটল', labelEn: '1v1 Quiz Duel', icon: Swords, badge: 'PvP', badgeColor: 'bg-pink-500/20 text-pink-400' }
      ]
    },
    {
      titleBn: '৬. মনিটাইজেশন ও ব্যাকএন্ড আর্কিটেকচার',
      titleEn: '6. Monetization & Backend',
      items: [
        { id: 'pricing-plans', labelBn: 'প্রিমিয়াম সাবস্ক্রিপশন প্ল্যান', labelEn: 'Subscription Plans', icon: Sparkles },
        { id: 'admin-cms', labelBn: 'কন্টেন্ট প্যানেল (Admin CMS)', labelEn: 'Admin CMS Portal', icon: ShieldCheck },
        { id: 'backend-architecture', labelBn: 'ব্যাকএন্ড কন্ট্রোল সেন্টার & System API', labelEn: 'Backend API Telemetry', icon: Server, badge: '8 Services', badgeColor: 'bg-indigo-500/20 text-indigo-400' }
      ]
    }
  ];

  return (
    <aside className={`w-72 shrink-0 hidden lg:block border-r transition-colors duration-200 min-h-[calc(100vh-4rem)] p-4 space-y-6 ${
      isDarkMode 
        ? 'bg-slate-900/60 border-slate-800/80 text-slate-300' 
        : 'bg-slate-50/80 border-slate-200 text-slate-700'
    }`}>
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-1.5">
          <h3 className="px-3 text-[11px] font-bold tracking-wider uppercase text-slate-500">
            {lang === 'bn' ? section.titleBn : section.titleEn}
          </h3>
          <div className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition group ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-bold'
                      : isDarkMode
                        ? 'hover:bg-slate-800/70 text-slate-300 hover:text-white'
                        : 'hover:bg-slate-200/60 text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 transition ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-indigo-400'}`} />
                    <span className="truncate">{lang === 'bn' ? item.labelBn : item.labelEn}</span>
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
};
