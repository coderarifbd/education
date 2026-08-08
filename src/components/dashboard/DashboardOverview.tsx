import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BookOpen, 
  Timer, 
  BrainCircuit, 
  Trophy, 
  CalendarRange, 
  Flame, 
  Swords, 
  Sparkles, 
  ChevronRight,
  Zap,
  Target
} from 'lucide-react';

export const DashboardOverview: React.FC = () => {
  const { isDarkMode, userStreak, preparationPlan, setActiveTab } = useApp();

  const daysRemaining = Math.max(1, Math.ceil((new Date(preparationPlan.targetExamDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24)));

  const modules = [
    {
      id: 'study-topics' as const,
      num: '১',
      titleBn: 'লার্নিং ও প্রিপারেশন',
      titleEn: 'Study Core',
      descBn: 'অধ্যায়ভিত্তিক পড়া, থিওরি ও শর্টকাট ফর্মুলা',
      icon: BookOpen,
      color: 'from-blue-600 to-indigo-600',
      badge: '৩k+ MCQs'
    },
    {
      id: 'live-mock-test' as const,
      num: '২',
      titleBn: 'মক টেস্ট ও এক্সাম ইঞ্জিন',
      titleEn: 'Testing Engine',
      descBn: 'লাইভ মডেল টেস্ট, টাইমার ও CAT Adaptive engine',
      icon: Timer,
      color: 'from-rose-600 to-pink-600',
      badge: 'LIVE NOW'
    },
    {
      id: 'ai-analytics' as const,
      num: '৩',
      titleBn: 'এআই ও পারফরম্যান্স অ্যানালিটিক্স',
      titleEn: 'Analytics & AI Tutor',
      descBn: 'বিষয়ভিত্তিক সবল ও দুর্বল দিক নির্ণয় ও AI ট্র্যাকার',
      icon: BrainCircuit,
      color: 'from-purple-600 to-indigo-600',
      badge: 'AI Diagnostic'
    },
    {
      id: 'exam-planner' as const,
      num: '৪',
      titleBn: 'পারসোনালাইজেশন ড্যাশবোর্ড',
      titleEn: 'Personalization',
      descBn: 'বুকমার্ক, কাস্টম নোটস, প্ল্যানার ও ভুল প্রশ্ন কিউ',
      icon: CalendarRange,
      color: 'from-amber-500 to-orange-600',
      badge: 'Target Routine'
    },
    {
      id: 'quiz-battle' as const,
      num: '৫',
      titleBn: 'কম্যুনিটি ও গ্যামিফিকেশন',
      titleEn: 'Community & Games',
      descBn: 'ডেইলি স্ট্রিক, ব্যাজ ও ১-অন-১ লাইভ কুইজ ডুয়েল',
      icon: Swords,
      color: 'from-pink-600 to-rose-600',
      badge: '1v1 Duel'
    },
    {
      id: 'pricing-plans' as const,
      num: '৬',
      titleBn: 'মনিটাইজেশন ও অ্যাডমিন',
      titleEn: 'Monetization & CMS',
      descBn: 'প্রিমিয়াম মেম্বারশিপ, PDF ডাউনলোড ও অ্যাডমিন প্যানেল',
      icon: Sparkles,
      color: 'from-emerald-600 to-teal-600',
      badge: 'Admin & Plans'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Hero Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 border-indigo-800/40 text-slate-100' 
          : 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-xl'
      }`}>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 backdrop-blur-md border border-white/20">
            <Zap className="w-3.5 h-3.5 text-amber-300 fill-current" /> বাংলাদেশ জব প্রিপারেশন প্ল্যাটফর্ম
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            শুভকামনা! ৪৬তম বিসিএস প্রিলিমিনারি পরীক্ষার বাকি আর <span className="text-amber-300">{daysRemaining} দিন</span>।
          </h1>
          <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-2xl">
            আজকের টার্গেট ৫০টি MCQ সমাধান ও ১টি লাইভ মডেল টেস্ট। আপনার অল-বাংলাদেশ বর্তমান র্যাঙ্ক <strong className="text-amber-300">#৩৪২</strong> (Top 5.2%)।
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('live-mock-test')}
              className="px-6 py-3 rounded-2xl bg-white text-indigo-950 hover:bg-slate-100 font-extrabold text-xs shadow-lg transition flex items-center gap-2"
            >
              <Timer className="w-4 h-4 text-indigo-600" /> লাইভ মডেল টেস্ট দিন
            </button>
            <button
              onClick={() => setActiveTab('practice-set')}
              className="px-6 py-3 rounded-2xl bg-indigo-500/30 hover:bg-indigo-500/40 text-white font-bold text-xs border border-white/20 backdrop-blur-md transition"
            >
              কাস্টম প্র্যাকটিস সেট
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>ডেইলি স্ট্রিক</span>
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          </div>
          <p className="text-2xl font-black text-amber-400">{userStreak.currentStreak} দিন</p>
          <span className="text-[10px] text-slate-500">Level {userStreak.level} Prep Master</span>
        </div>

        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>গড় অ্যাকুরেসি রেট</span>
            <Target className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-indigo-400">৭৭.০%</p>
          <span className="text-[10px] text-slate-500">1,450 MCQs Solved</span>
        </div>

        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>জাতীয় স্থান (Rank)</span>
            <Trophy className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-black text-purple-400">#৩৪২</p>
          <span className="text-[10px] text-slate-500">Percentile 94.8%</span>
        </div>

        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>Prep Coins</span>
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </div>
          <p className="text-2xl font-black text-yellow-400">{userStreak.totalCoins}</p>
          <span className="text-[10px] text-slate-500">Redeemable in Shop</span>
        </div>

      </div>

      {/* 6 Core Modules Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-100">
            প্ল্যাটফর্মের ৬টি মূল মডিউল (Core Architecture)
          </h2>
          <span className="text-xs text-slate-400 font-medium">সব ফিচার আনলকড</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                onClick={() => setActiveTab(mod.id)}
                className={`p-6 rounded-3xl border cursor-pointer transition group flex flex-col justify-between space-y-4 hover:scale-[1.02] ${
                  isDarkMode 
                    ? 'bg-slate-900/80 border-slate-800 hover:border-indigo-500/50 hover:shadow-xl' 
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${mod.color} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {mod.badge}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                      মডিউল {mod.num}
                    </span>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-indigo-400 transition">
                      {mod.titleBn}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {mod.descBn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition">
                  <span>মডিউলে প্রবেশ করুন</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
