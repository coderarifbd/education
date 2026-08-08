import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_PAST_EXAMS } from '../../data/mockData';
import { Timer, Users, Play } from 'lucide-react';
import { ExamEngine } from './ExamEngine';

export const LiveModelTest: React.FC = () => {
  const { isDarkMode } = useApp();
  const [activeExamSession, setActiveExamSession] = useState<any | null>(null);

  const liveExams = [
    {
      id: 'live-bcs-46',
      titleBn: '৪৬তম বিসিএস প্রিলিমিনারি অল-বাংলাদেশ লাইভ মক টেস্ট-০৩',
      category: 'bcs',
      participantsCount: 14820,
      totalQuestions: 200,
      timeMinutes: 120,
      negativeMark: 0.50,
      status: 'live',
      endsIn: '০২ ঘণ্টা ১৫ মিনিট',
      mcqs: MOCK_PAST_EXAMS[0].mcqs
    },
    {
      id: 'live-bank-comb',
      titleBn: 'কম্বাইন্ড ৮ ব্যাংক অফিসার স্পেশাল মডেল টেস্ট',
      category: 'bank',
      participantsCount: 8940,
      totalQuestions: 100,
      timeMinutes: 60,
      negativeMark: 0.25,
      status: 'upcoming',
      startsAt: 'আজ রাত ৯:০০ টায়',
      mcqs: MOCK_PAST_EXAMS[1].mcqs
    }
  ];

  if (activeExamSession) {
    return (
      <ExamEngine 
        examTitle={activeExamSession.titleBn}
        mcqs={activeExamSession.mcqs}
        timeMinutes={activeExamSession.timeMinutes}
        negativeMark={activeExamSession.negativeMark}
        onExit={() => setActiveExamSession(null)}
      />
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-rose-950 via-slate-900 to-slate-900 border-rose-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-rose-500/10 via-pink-500/5 to-white border-rose-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/20 text-rose-400 border border-rose-500/30 mb-3 animate-pulse">
            <Timer className="w-3.5 h-3.5" /> মডিউল ২: Live Testing Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            সারা দেশের পরীক্ষার্থীদের সাথে লাইভ মডেল টেস্ট
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            নির্দিষ্ট সময়ে একযোগে দেশের হাজার হাজার বিসিএস ও ব্যাংক চাকরিপ্রার্থীদের সাথে পরীক্ষায় অংশ নিন। আসল পরীক্ষার পরিবেশ ও রিয়েল-টাইম লিডারবোর্ড।
          </p>
        </div>
      </div>

      {/* Live Exam Cards Feed */}
      <div className="space-y-6">
        {liveExams.map((exam) => (
          <div
            key={exam.id}
            className={`p-6 sm:p-8 rounded-3xl border transition space-y-6 ${
              isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            
            {/* Top Status */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                {exam.status === 'live' ? (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500 text-white animate-pulse">
                    ● লাইভ চলছে (LIVE NOW)
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    🕒 আসন্ন পরীক্ষা
                  </span>
                )}
                <span className="text-xs font-semibold text-slate-400 uppercase">
                  {exam.category} EXAM ENGINE
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                <Users className="w-4 h-4 text-indigo-400" />
                <span>{exam.participantsCount.toLocaleString('bn-BD')} জন পরীক্ষার্থী অংশ নিচ্ছেন</span>
              </div>
            </div>

            {/* Exam Title */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-100">
                {exam.titleBn}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                {exam.status === 'live' ? `সময় বাকি: ${exam.endsIn}` : `শুরুর সময়: ${exam.startsAt}`}
              </p>
            </div>

            {/* Exam Details Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                <span className="text-slate-500 block text-[10px]">মোট প্রশ্ন</span>
                <span className="font-bold text-slate-200">{exam.totalQuestions} টি</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                <span className="text-slate-500 block text-[10px]">নির্ধারিত সময়</span>
                <span className="font-bold text-slate-200">{exam.timeMinutes} মিনিট</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                <span className="text-slate-500 block text-[10px]">নেগেটিভ মার্কিং</span>
                <span className="font-bold text-rose-400">-{exam.negativeMark}</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                <span className="text-slate-500 block text-[10px]">ফিচার</span>
                <span className="font-bold text-emerald-400">অটোপজ ও সেভ</span>
              </div>
            </div>

            {/* Start Button */}
            <div className="pt-2">
              <button
                onClick={() => setActiveExamSession(exam)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 hover:opacity-90 font-bold text-white text-sm shadow-xl shadow-rose-600/30 transition flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" /> পরীক্ষায় অংশগ্রহণ করুন
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
