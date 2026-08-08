import React from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS } from '../../data/mockData';
import { RotateCcw, CheckCircle2, Play } from 'lucide-react';

export const MistakeBacklog: React.FC = () => {
  const { isDarkMode, mistakeBacklog, removeFromMistakeBacklog, startCustomPractice } = useApp();

  const mistakeMcqs = MOCK_MCQS.filter(q => mistakeBacklog.includes(q.id));

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-rose-950 via-slate-900 to-slate-900 border-rose-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-rose-500/10 via-amber-500/5 to-white border-rose-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-400 border border-rose-500/30 mb-3">
            <RotateCcw className="w-3.5 h-3.5" /> মডিউল ৪: Mistake Backlog (Error Queue)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ভুল উত্তর ব্যাকলগ ও রিভিশন কিউ (Wrong Answers Queue)
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            অতীতে যেসব প্রশ্নের উত্তর ভুল হয়েছে, সেগুলো নিয়ে অটোমেটিক একটি "Wrong Answers Queue" জমা থাকে যাতে পরবর্তীতে বার বার অনুশীলন করে ভুল শুধরে নেওয়া যায়।
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400">
          মোট জমা হওয়া ভুল প্রশ্ন: {mistakeMcqs.length} টি
        </span>

        {mistakeMcqs.length > 0 && (
          <button
            onClick={() => startCustomPractice(mistakeMcqs)}
            className="px-6 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 font-bold text-white text-xs shadow-lg shadow-rose-600/30 transition flex items-center gap-2"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> সব ভুল প্রশ্ন রিভিশন কুইজ শুরু করুন
          </button>
        )}
      </div>

      {/* Mistake Items */}
      {mistakeMcqs.length === 0 ? (
        <div className={`p-12 rounded-3xl border text-center space-y-3 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-xl">
            🎉
          </div>
          <h3 className="text-base font-bold text-slate-100">কোনো ভুল ব্যাকলগ খালি!</h3>
          <p className="text-xs text-slate-400">আপনার কোনো অমীমাংসিত ভুল প্রশ্ন নেই। প্র্যাকটিস চালিয়ে যান!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mistakeMcqs.map((mcq, idx) => (
            <div
              key={mcq.id}
              className={`p-6 rounded-3xl border space-y-3 ${
                isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  {mcq.subject.toUpperCase()} • {mcq.topic}
                </span>

                <button
                  onClick={() => removeFromMistakeBacklog(mcq.id)}
                  className="px-3 py-1 rounded-xl text-[11px] font-bold text-emerald-400 hover:bg-emerald-500/10 border border-emerald-500/20 transition flex items-center gap-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> সমাধানকৃত (Mark Mastered)
                </button>
              </div>

              <h3 className="text-base font-bold text-slate-100">
                {idx + 1}. {mcq.questionBn}
              </h3>

              <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700/50 text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-indigo-400 block mb-1">📖 সঠিক উত্তর ও ব্যাখ্যামূলক টেকনিক:</span>
                <p>{mcq.explanationBn}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
