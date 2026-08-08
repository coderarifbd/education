import React from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, Coins, CheckCircle2, Lock, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

export const DailyStreakReward: React.FC = () => {
  const { isDarkMode, userStreak, claimDailyStreak } = useApp();

  const badges = [
    { id: 'bcs_starter', title: 'BCS Scholar', desc: 'প্রথম মডেল টেস্ট সম্পন্ন করেছেন', icon: '🎓', unlocked: true },
    { id: 'streak_7', title: '৭-দিনের স্ট্রিক ফায়ার', desc: 'পর পর ৭ দিন নিয়ম মেনে পড়ালেখা', icon: '🔥', unlocked: true },
    { id: 'math_wiz', title: 'Math Wizard', desc: 'গণিত প্র্যাকটিসে ৯০% অ্যাকুরেসি অর্জিত', icon: '📐', unlocked: true },
    { id: 'top_100', title: 'National Top 500', desc: 'অল-বাংলাদেশ র্যাঙ্কিংয়ে শীর্ষ ৫০০ তে অবস্থান', icon: '🏆', unlocked: false }
  ];

  const storeItems = [
    { id: 'pass_pro', title: 'BCS Special Pro Pass (১ দিন)', price: 100, desc: 'সকল প্রিমিয়াম মক টেস্ট বিনামূল্যে একসেস করুন' },
    { id: 'pdf_download', title: '৪৬তম বিসিএস বিগত ১০ বছরের PDF সলিউশন', price: 250, desc: 'প্রিন্টযোগ্য হাই-কোয়ালিটি PDF ফাইল' },
    { id: 'ai_tutor_pass', title: 'AI Tutor Unlimited Query Pass', price: 300, desc: 'এআই টিউটর থেকে আনলিমিটেড ব্যাখ্যা সংগ্রহ' }
  ];

  const handleClaim = () => {
    claimDailyStreak();
    confetti({ particleCount: 80, spread: 60 });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-amber-950 via-slate-900 to-slate-900 border-amber-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-white border-amber-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-3">
            <Flame className="w-3.5 h-3.5 fill-amber-500" /> মডিউল ৫: Daily Streak & Gamification
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ডেইলি স্ট্রিক, ব্যাজ ও রিওয়ার্ডস
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            প্রতিদিন লগইন ও কুইজ সমাধানের মাধ্যমে "Streak Badge" ও Prep Coins অর্জন করুন যা দিয়ে প্রিমিয়াম ফিচার আনলক করা যাবে।
          </p>
        </div>
      </div>

      {/* Streak Fire Card */}
      <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-20 h-20 rounded-3xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
              <Flame className="w-10 h-10 text-amber-500 fill-amber-500 animate-bounce" />
            </div>
            <div>
              <span className="text-xs text-amber-400 font-extrabold uppercase tracking-wider">
                ACTIVE STREAK
              </span>
              <h2 className="text-3xl font-black text-slate-100 mt-0.5">
                {userStreak.currentStreak} দিন টানা প্র্যাকটিস!
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                লেভেল {userStreak.level} • XP {userStreak.xp} / 2000
              </p>
            </div>
          </div>

          <button
            onClick={handleClaim}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-90 font-black text-slate-950 text-xs shadow-xl shadow-amber-500/30 transition flex items-center justify-center gap-2"
          >
            <Gift className="w-4 h-4 fill-current" /> আজকের ৫০ কয়েন ও স্ট্রিক সংগ্রহ করুন
          </button>
        </div>

        {/* XP Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between text-xs font-bold text-slate-400">
            <span>Level {userStreak.level} Progress</span>
            <span className="text-amber-400">62% to Level 4</span>
          </div>
          <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 w-3/5" />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
          অর্জিত ব্যাজসমূহ (Badges Showcase)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-5 rounded-2xl border transition space-y-2 ${
                b.unlocked
                  ? (isDarkMode ? 'bg-slate-900/80 border-amber-500/30' : 'bg-white border-amber-200 shadow-sm')
                  : (isDarkMode ? 'bg-slate-900/30 border-slate-800 opacity-50' : 'bg-slate-100 border-slate-200 opacity-50')
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{b.icon}</span>
                {b.unlocked ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Lock className="w-4 h-4 text-slate-500" />
                )}
              </div>
              <h4 className="text-sm font-bold text-slate-100">{b.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Prep Coins Store */}
      <div className={`p-6 rounded-3xl border space-y-4 ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Coins className="w-5 h-5 text-yellow-400" /> কয়েন শপ (Redeem Rewards Store)
          </h3>
          <span className="text-xs font-bold text-yellow-400">
            ব্যালেন্স: {userStreak.totalCoins} Coins
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {storeItems.map((item) => (
            <div key={item.id} className="p-4 rounded-2xl border border-slate-700/60 bg-slate-800/40 space-y-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-100">{item.title}</h4>
                  <span className="text-xs font-black text-yellow-400">{item.price} Coins</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
              </div>
              <button
                onClick={() => alert('কয়েন সফলভাবে রিডিম করা হয়েছে!')}
                className="w-full py-2 rounded-xl bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 hover:bg-yellow-500 hover:text-slate-950 font-bold text-xs transition"
              >
                রিডিম করুন
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
