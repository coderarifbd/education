import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS } from '../../data/mockData';
import type { SubjectType, DifficultyLevel } from '../../types';
import { SlidersHorizontal, Play, CheckCircle2 } from 'lucide-react';

export const CustomPracticeModal: React.FC = () => {
  const { isDarkMode, lang, startCustomPractice, activeCustomPracticeMcqs } = useApp();

  const [selectedSubjects, setSelectedSubjects] = useState<SubjectType[]>(['math', 'english', 'gk']);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');

  // Active quiz runner state if user started practice
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const toggleSubject = (sub: SubjectType) => {
    setSelectedSubjects(prev => 
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    );
  };

  const handleGeneratePractice = () => {
    let pool = MOCK_MCQS.filter(q => selectedSubjects.includes(q.subject));
    if (selectedDifficulty !== 'all') {
      pool = pool.filter(q => q.difficulty === selectedDifficulty);
    }

    // Shuffle and pick
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    const finalSet = shuffled.slice(0, questionCount);
    
    startCustomPractice(finalSet);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsCompleted(false);
  };

  if (activeCustomPracticeMcqs && activeCustomPracticeMcqs.length > 0) {
    const currentMcq = activeCustomPracticeMcqs[currentIdx];
    const total = activeCustomPracticeMcqs.length;

    if (isCompleted) {
      // Calculate score
      let correct = 0;
      activeCustomPracticeMcqs.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctAnswer) correct++;
      });
      const wrong = total - correct;
      const score = correct - (wrong * 0.25);

      return (
        <div className={`p-8 rounded-3xl border text-center space-y-6 max-w-xl mx-auto my-8 ${
          isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-2xl font-bold border border-emerald-500/30">
            🎉
          </div>
          <h2 className="text-2xl font-extrabold">কাস্টম প্র্যাকটিস সেট সম্পন্ন!</h2>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700">
              <span className="text-xs text-slate-400">মোট মার্কস</span>
              <p className="text-xl font-bold text-indigo-400">{score.toFixed(2)} / {total}</p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40">
              <span className="text-xs text-emerald-400">সঠিক</span>
              <p className="text-xl font-bold text-emerald-400">{correct}</p>
            </div>
            <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-800/40">
              <span className="text-xs text-rose-400">ভুল</span>
              <p className="text-xl font-bold text-rose-400">{wrong}</p>
            </div>
          </div>

          <button
            onClick={() => startCustomPractice([])}
            className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white transition shadow-lg shadow-indigo-600/30"
          >
            নতুন প্র্যাকটিস সেট তৈরি করুন
          </button>
        </div>
      );
    }

    return (
      <div className={`p-6 sm:p-8 rounded-3xl border max-w-3xl mx-auto space-y-6 ${
        isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div>
            <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
              কাস্টম প্র্যাকটিস মোড ({currentIdx + 1}/{total})
            </span>
            <h3 className="text-sm font-semibold text-slate-400 mt-0.5">
              বিষয়: {currentMcq.subject.toUpperCase()} • কঠিনতা: {currentMcq.difficulty}
            </h3>
          </div>
          <button
            onClick={() => startCustomPractice([])}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20"
          >
            বাহির হন
          </button>
        </div>

        {/* Question */}
        <h2 className="text-lg sm:text-xl font-bold text-slate-100 leading-relaxed">
          {currentIdx + 1}. {lang === 'bn' ? currentMcq.questionBn : currentMcq.questionEn}
        </h2>

        {/* Options */}
        <div className="space-y-3">
          {(lang === 'bn' ? currentMcq.optionsBn : currentMcq.optionsEn).map((opt, oIdx) => {
            const isSelected = selectedAnswers[currentIdx] === oIdx;
            return (
              <button
                key={oIdx}
                onClick={() => setSelectedAnswers(prev => ({ ...prev, [currentIdx]: oIdx }))}
                className={`w-full p-4 rounded-2xl border text-left text-sm font-medium transition flex items-center justify-between ${
                  isSelected
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold'
                    : isDarkMode
                      ? 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-700/60 text-xs font-bold flex items-center justify-center">
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span>{opt}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx(prev => prev - 1)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-slate-300 disabled:opacity-40"
          >
            ← পূর্ববর্তী
          </button>

          {currentIdx === total - 1 ? (
            <button
              onClick={() => setIsCompleted(true)}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-lg shadow-emerald-600/30"
            >
              সাবমিট করুন ✓
            </button>
          ) : (
            <button
              onClick={() => setCurrentIdx(prev => prev + 1)}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-lg shadow-indigo-600/30"
            >
              পরবর্তী →
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-blue-950 via-slate-900 to-slate-900 border-blue-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-white border-blue-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30 mb-3">
            <SlidersHorizontal className="w-3.5 h-3.5" /> কাস্টম প্র্যাকটিস জেনারেটর
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            নিজের পছন্দমতো কাস্টম প্র্যাকটিস সেট তৈরি করুন
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            বিষয়, প্রশ্নের সংখ্যা এবং কঠিনতার পর্যায় নির্বাচন করে ইনস্ট্যান্ট কাস্টম কুইজ সেট তৈরি ও নিজেকে যাচাই করুন।
          </p>
        </div>
      </div>

      {/* Generator Configuration Form */}
      <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 max-w-4xl ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        
        {/* 1. Subject Selection */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-200">
            ১. বিষয় নির্বাচন করুন (Select Subjects)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {(['math', 'english', 'bangla', 'gk', 'ict', 'science'] as SubjectType[]).map((sub) => {
              const isSelected = selectedSubjects.includes(sub);
              return (
                <button
                  key={sub}
                  onClick={() => toggleSubject(sub)}
                  className={`p-3.5 rounded-2xl border text-xs font-bold uppercase transition flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300'
                      : isDarkMode
                        ? 'bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>{sub}</span>
                  {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Question Count */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-200">
            ২. প্রশ্নের সংখ্যা (Number of Questions)
          </label>
          <div className="flex items-center gap-3">
            {[5, 10, 20, 50].map((count) => (
              <button
                key={count}
                onClick={() => setQuestionCount(count)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition border ${
                  questionCount === count
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : isDarkMode
                      ? 'bg-slate-800 border-slate-700 text-slate-300'
                      : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                {count} টি প্রশ্ন
              </button>
            ))}
          </div>
        </div>

        {/* 3. Difficulty Level */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-200">
            ৩. কঠিনতার পর্যায় (Difficulty Level)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'all', label: 'সব পর্যায় (Mixed)' },
              { id: 'easy', label: 'সহজ (Easy)' },
              { id: 'medium', label: 'মধ্যম (Medium)' },
              { id: 'hard', label: 'কঠিন (Hard)' }
            ].map((diff) => (
              <button
                key={diff.id}
                onClick={() => setSelectedDifficulty(diff.id as DifficultyLevel | 'all')}
                className={`p-3 rounded-2xl text-xs font-bold transition border ${
                  selectedDifficulty === diff.id
                    ? 'bg-purple-600 border-purple-500 text-white shadow-md'
                    : isDarkMode
                      ? 'bg-slate-800 border-slate-700 text-slate-300'
                      : 'bg-slate-100 border-slate-200 text-slate-700'
                }`}
              >
                {diff.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Generator */}
        <div className="pt-4 border-t border-slate-800">
          <button
            onClick={handleGeneratePractice}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-90 font-bold text-white shadow-xl shadow-indigo-600/30 transition flex items-center justify-center gap-2 text-sm"
          >
            <Play className="w-4 h-4 fill-current" /> কাস্টম প্র্যাকটিস শুরু করুন
          </button>
        </div>

      </div>

    </div>
  );
};
