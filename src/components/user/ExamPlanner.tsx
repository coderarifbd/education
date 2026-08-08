import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import type { PreparationPlan } from '../../types';
import { CalendarRange, CheckCircle2, Target, RefreshCw } from 'lucide-react';

export const ExamPlanner: React.FC = () => {
  const { isDarkMode, preparationPlan, updatePreparationPlan } = useApp();

  const [targetExam, setTargetExam] = useState<'bcs' | 'bank' | 'primary' | 'ntrca'>(preparationPlan.targetExam);
  const [targetDate, setTargetDate] = useState<string>(preparationPlan.targetExamDate);
  const [dailyGoalMcq, setDailyGoalMcq] = useState<number>(preparationPlan.dailyGoalMcq);

  const calculateDaysRemaining = () => {
    const diff = new Date(targetDate).getTime() - new Date().getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 3600 * 24)));
  };

  const handleGenerateNewPlan = () => {
    const newPlan: PreparationPlan = {
      targetExam,
      targetExamDate: targetDate,
      dailyGoalMcq,
      dailyStudyHours: 4,
      weakTopicsFocus: ['বীজগণিত (Algebra)', 'English Subject-Verb Agreement', 'বাংলাদেশের সংবিধান'],
      schedule: [
        { day: 'আজকের রুটিন (Today)', subject: 'math', topic: 'বীজগণিত মান নির্ণয় ও শর্টকাট', targetQuestions: Math.round(dailyGoalMcq * 0.4), completed: false },
        { day: 'আজকের রুটিন (Today)', subject: 'english', topic: 'Subject-Verb Agreement Rules', targetQuestions: Math.round(dailyGoalMcq * 0.3), completed: true },
        { day: 'আজকের রুটিন (Today)', subject: 'gk', topic: 'মুক্তিযুদ্ধ ও ১১ সেক্টর', targetQuestions: Math.round(dailyGoalMcq * 0.3), completed: false },
        { day: 'আগামীকাল (Tomorrow)', subject: 'bangla', topic: 'সমাস ও ব্যাসবাক্য', targetQuestions: dailyGoalMcq, completed: false },
        { day: 'পরশু (Day 3)', subject: 'ict', topic: 'IP Address & Protocols', targetQuestions: dailyGoalMcq, completed: false }
      ]
    };
    updatePreparationPlan(newPlan);
  };

  const daysRemaining = calculateDaysRemaining();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border-indigo-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-white border-indigo-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 mb-3">
            <CalendarRange className="w-3.5 h-3.5" /> মডিউল ৪: Target Exam Planner
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            কাস্টম প্রিপারেশন প্ল্যানার ও রুটিন
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            আপনার টার্গেট পরীক্ষা (বিসিএস, ব্যাংক, বা প্রাথমিক শিক্ষক) এবং পরীক্ষার তারিখ অনুযায়ী একটি দৈনিক অটো-স্টাডি রুটিন জেনারেট করুন।
          </p>
        </div>
      </div>

      {/* Target Configurator Card */}
      <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 max-w-4xl ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <Target className="w-5 h-5 text-indigo-400" /> লক্ষ্য ও সময়সীমা নির্ধারণ
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Target Exam */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400">টার্গেট পরীক্ষা</label>
            <select
              value={targetExam}
              onChange={(e) => setTargetExam(e.target.value as any)}
              className={`w-full p-3 rounded-2xl text-xs font-bold border outline-none ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              <option value="bcs">৪৬তম বিসিএস প্রিলিমিনারি</option>
              <option value="bank">কম্বাইন্ড ব্যাংক অফিসার</option>
              <option value="primary">প্রাথমিক সহকারী শিক্ষক</option>
              <option value="ntrca">NTRCA শিক্ষক নিবন্ধন</option>
            </select>
          </div>

          {/* Exam Date */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400">পরীক্ষার সম্ভাব্য তারিখ</label>
            <input
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              className={`w-full p-3 rounded-2xl text-xs font-bold border outline-none ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            />
          </div>

          {/* Daily Goal */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400">দৈনিক প্রশ্ন সমাধানের লক্ষ্য</label>
            <input
              type="number"
              value={dailyGoalMcq}
              onChange={(e) => setDailyGoalMcq(Number(e.target.value))}
              className={`w-full p-3 rounded-2xl text-xs font-bold border outline-none ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            />
          </div>

        </div>

        <button
          onClick={handleGenerateNewPlan}
          className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-xs shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" /> নতুন স্টাডি রুটিন জেনারেট করুন
        </button>
      </div>

      {/* Generated Routine & Countdown Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Days Count Bar */}
        <div className="lg:col-span-4 space-y-4">
          <div className={`p-6 rounded-3xl border text-center space-y-3 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <span className="text-xs text-slate-400 font-semibold block">পরীক্ষার বাকি রয়েছে</span>
            <p className="text-4xl font-black text-indigo-400">{daysRemaining} দিন</p>
            <span className="text-xs text-slate-500 font-semibold block">
              টার্গেট: {targetExam.toUpperCase()} Prelims
            </span>
          </div>
        </div>

        {/* Daily Schedule Checklist */}
        <div className="lg:col-span-8 space-y-4">
          <div className={`p-6 rounded-3xl border space-y-4 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-base font-bold text-slate-100">
              📅 দৈনিক স্টাডি রুটিন চ্যকলিস্ট
            </h3>

            <div className="space-y-3">
              {preparationPlan.schedule.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border flex items-center justify-between transition ${
                    item.completed
                      ? (isDarkMode ? 'bg-emerald-950/20 border-emerald-800/40 text-emerald-300' : 'bg-emerald-50 border-emerald-200 text-emerald-800')
                      : (isDarkMode ? 'bg-slate-800/50 border-slate-700/50 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800')
                  }`}
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-indigo-400 uppercase">{item.day}</span>
                    <h4 className="text-xs font-bold">{item.topic} ({item.subject.toUpperCase()})</h4>
                    <span className="text-[11px] text-slate-400">লক্ষ্য: {item.targetQuestions} টি MCQ</span>
                  </div>

                  <button
                    onClick={() => {
                      const updatedSchedule = [...preparationPlan.schedule];
                      updatedSchedule[idx].completed = !updatedSchedule[idx].completed;
                      updatePreparationPlan({ ...preparationPlan, schedule: updatedSchedule });
                    }}
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition border ${
                      item.completed
                        ? 'bg-emerald-600 border-emerald-500 text-white'
                        : isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-slate-300 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
