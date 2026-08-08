import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Flame, 
  Coins, 
  Bell, 
  Sun, 
  Moon, 
  Languages, 
  Search, 
  BookOpen,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { 
    isDarkMode, 
    setIsDarkMode, 
    lang, 
    setLang, 
    userStreak, 
    notifications, 
    markNotificationAsRead,
    setActiveTab,
    userRole,
    setUserRole
  } = useApp();

  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors duration-200 ${
      isDarkMode 
        ? 'bg-slate-900/80 border-slate-800 text-slate-100' 
        : 'bg-white/80 border-slate-200 text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Platform Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight gradient-text">
                মেধাকুঞ্জ
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full">
                JobPrep Engine v2.0
              </span>
            </div>
          </div>

          {/* Search bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder={lang === 'bn' ? 'প্রশ্ন, টপিক বা পরীক্ষা খুঁজুন...' : 'Search MCQs, topics, exams...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-4 py-2 rounded-xl text-sm transition border outline-none ${
                  isDarkMode 
                    ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-500' 
                    : 'bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-500 focus:border-indigo-500'
                }`}
              />
            </div>
          </div>

          {/* Stats Badges, Role Switcher & Utilities */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Role Switcher Pill */}
            <div className={`p-1 rounded-2xl border flex items-center gap-1 ${
              isDarkMode ? 'bg-slate-800/90 border-slate-700' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                onClick={() => {
                  setUserRole('student');
                  setActiveTab('dashboard');
                }}
                className={`px-3 py-1 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${
                  userRole === 'student'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">ছাত্র পোর্টাল</span>
              </button>

              <button
                onClick={() => {
                  setUserRole('admin');
                  setActiveTab('dashboard');
                }}
                className={`px-3 py-1 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${
                  userRole === 'admin'
                    ? 'bg-purple-600 text-white shadow-md'
                    : isDarkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">এডমিন প্যানেল</span>
              </button>
            </div>

            {/* Streak Counter */}
            <div 
              onClick={() => setActiveTab('daily-streak')}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 cursor-pointer hover:bg-amber-500/20 transition"
              title="Daily Login Streak"
            >
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-bounce" />
              <span className="text-xs font-bold">{userStreak.currentStreak} দিন</span>
            </div>

            {/* Reward Coins */}
            <div 
              onClick={() => setActiveTab('pricing-plans')}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 cursor-pointer hover:bg-yellow-500/20 transition"
              title="Prep Coins"
            >
              <Coins className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-bold">{userStreak.totalCoins}</span>
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
              className={`p-2 rounded-xl transition border ${
                isDarkMode 
                  ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200' 
                  : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
              }`}
              title="Switch Language"
            >
              <Languages className="w-4 h-4" />
              <span className="sr-only">Toggle Language</span>
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-xl transition border ${
                isDarkMode 
                  ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-amber-400' 
                  : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-indigo-600'
              }`}
              title="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className={`p-2 rounded-xl transition border relative ${
                  isDarkMode 
                    ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-slate-200' 
                    : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
                }`}
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className={`absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl shadow-2xl border p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-800'
                }`}>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-700/50 mb-3">
                    <h4 className="font-bold text-sm flex items-center gap-2">
                      <Bell className="w-4 h-4 text-indigo-400" /> নোটিফিকেশন সেন্টার
                    </h4>
                    <span className="text-xs text-slate-400">{unreadCount} নতুন</span>
                  </div>

                  <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => markNotificationAsRead(notif.id)}
                        className={`p-3 rounded-xl border transition cursor-pointer ${
                          notif.read 
                            ? (isDarkMode ? 'bg-slate-800/40 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-100 text-slate-500')
                            : (isDarkMode ? 'bg-indigo-950/30 border-indigo-800/40 text-slate-100' : 'bg-indigo-50/50 border-indigo-100 text-slate-900')
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <span className="font-semibold text-xs text-indigo-400">{notif.titleBn}</span>
                          <span className="text-[10px] text-slate-500">{notif.timestamp}</span>
                        </div>
                        <p className="text-xs mt-1 leading-relaxed">{notif.messageBn}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-700/50 mt-3 text-center">
                    <button 
                      onClick={() => { setShowNotifications(false); setActiveTab('live-mock-test'); }}
                      className="text-xs text-indigo-400 font-medium hover:underline"
                    >
                      সব নোটিফিকেশন ও পরীক্ষা তালিকা দেখুন →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-700/50">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center font-bold text-white text-xs shadow-md">
                BCS
              </div>
            </div>

          </div>

        </div>
      </div>
    </nav>
  );
};
