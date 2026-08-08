import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_CURRENT_AFFAIRS } from '../../data/mockData';
import { Newspaper, Calendar, Zap, CheckCircle2 } from 'lucide-react';

export const CurrentAffairs: React.FC = () => {
  const { isDarkMode, startCustomPractice } = useApp();
  const [activeItem, setActiveItem] = useState(MOCK_CURRENT_AFFAIRS[0]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-900 border-emerald-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-white border-emerald-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-3">
            <Newspaper className="w-3.5 h-3.5" /> মডিউল ১: Daily Current Affairs & Bulletin
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            দৈনিক কারেন্ট অ্যাফেয়ার্স ও মিনি-কুইজ
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            প্রতিদিনের গুরুত্বপূর্ণ জাতীয় ও আন্তর্জাতিক সংবাদের হাইলাইটস এবং সাথে সাথে নিজের মেধা যাচাই করার জন্য মিনি-কুইজ।
          </p>
        </div>
      </div>

      {/* Main Grid: News Feed & Active Bulletin */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left News Timeline Selector */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            দৈনিক বুলেটিন টাইমলাইন
          </h3>

          {MOCK_CURRENT_AFFAIRS.map((affair) => {
            const isSelected = affair.id === activeItem.id;
            return (
              <div
                key={affair.id}
                onClick={() => setActiveItem(affair)}
                className={`p-5 rounded-2xl border cursor-pointer transition space-y-2 ${
                  isSelected
                    ? 'bg-emerald-600/10 border-emerald-500/60 shadow-lg'
                    : isDarkMode
                      ? 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {affair.date}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-slate-700/50 text-slate-300 font-bold uppercase">
                    {affair.category}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-100 leading-snug">
                  {affair.titleBn}
                </h4>
              </div>
            );
          })}
        </div>

        {/* Right Bulletin Details & Mini-Quiz */}
        <div className="lg:col-span-7 space-y-6">
          <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                  {activeItem.category.toUpperCase()} BULLETIN
                </span>
                <h2 className="text-xl font-bold mt-1 text-slate-100">
                  {activeItem.titleBn}
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-400">
                {activeItem.date}
              </span>
            </div>

            {/* Summary */}
            <p className="text-sm text-slate-300 leading-relaxed bg-slate-800/30 p-4 rounded-2xl border border-slate-700/50">
              {activeItem.summaryBn}
            </p>

            {/* Key Bullet Points */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                📌 গুরুত্বপূর্ণ হাইলাইটস:
              </h4>
              <div className="space-y-2.5">
                {activeItem.bulletPointsBn.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini Quiz CTA */}
            {activeItem.miniQuiz && activeItem.miniQuiz.length > 0 && (
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-teal-950/40 to-slate-900 border border-emerald-500/30 flex items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400 fill-current" /> এই সংবাদের মিনি-কুইজ
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    সংবাদ সম্পর্কিত প্রশ্নের উত্তর দিয়ে ইনস্ট্যান্ট প্র্যাকটিস করুন।
                  </p>
                </div>
                <button
                  onClick={() => startCustomPractice(activeItem.miniQuiz)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shrink-0 shadow-md transition"
                >
                  কুইজ খেলুন ⚡
                </button>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
};
