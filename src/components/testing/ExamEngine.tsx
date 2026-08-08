import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import type { MCQ, UserExamAttempt } from '../../types';
import { Clock, Flag, Play, Pause } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ExamEngineProps {
  examTitle: string;
  mcqs: MCQ[];
  timeMinutes: number;
  negativeMark: number;
  onExit: () => void;
}

export const ExamEngine: React.FC<ExamEngineProps> = ({
  examTitle,
  mcqs,
  timeMinutes,
  negativeMark,
  onExit
}) => {
  const { isDarkMode, lang, recordExamAttempt, addToMistakeBacklog } = useApp();

  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState(timeMinutes * 60);
  const [isPaused, setIsPaused] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [resultAttempt, setResultAttempt] = useState<UserExamAttempt | null>(null);

  // Timer effect
  useEffect(() => {
    if (isSubmitted || isPaused) return;

    const timer = setInterval(() => {
      setTimeLeftSeconds(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isSubmitted, isPaused]);

  const handleOptionSelect = (optionIndex: number) => {
    setUserAnswers(prev => ({ ...prev, [currentIdx]: optionIndex }));
  };

  const handleToggleFlag = () => {
    setFlaggedQuestions(prev => ({ ...prev, [currentIdx]: !prev[currentIdx] }));
  };

  const handleSubmitExam = () => {
    if (isSubmitted) return;
    setIsSubmitted(true);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });

    let correctCount = 0;
    let wrongCount = 0;
    const total = mcqs.length;

    mcqs.forEach((q, idx) => {
      const selected = userAnswers[idx];
      if (selected !== undefined) {
        if (selected === q.correctAnswer) {
          correctCount++;
        } else {
          wrongCount++;
          addToMistakeBacklog(q.id);
        }
      }
    });

    const skippedCount = total - (correctCount + wrongCount);
    const negativeMarksDeducted = wrongCount * negativeMark;
    const finalScore = Math.max(0, correctCount - negativeMarksDeducted);

    const timeSpent = (timeMinutes * 60) - timeLeftSeconds;
    const percentile = Math.min(99.9, Math.max(50, 85 + (finalScore / total) * 14));
    const bdRank = Math.floor((100 - percentile) * 150) + 1;

    const attemptRecord: UserExamAttempt = {
      id: `att-${Date.now()}`,
      examTitle,
      date: new Date().toLocaleDateString('bn-BD'),
      score: finalScore,
      totalMarks: total,
      correctCount,
      wrongCount,
      skippedCount,
      negativeMarksDeducted,
      timeSpentSeconds: timeSpent,
      percentileRank: Number(percentile.toFixed(1)),
      allBangladeshRank: bdRank,
      subjectWiseScores: {
        math: { correct: correctCount, total, accuracy: Math.round((correctCount / (correctCount + wrongCount || 1)) * 100) },
        english: { correct: 0, total: 0, accuracy: 0 },
        gk: { correct: 0, total: 0, accuracy: 0 },
        bangla: { correct: 0, total: 0, accuracy: 0 },
        ict: { correct: 0, total: 0, accuracy: 0 },
        science: { correct: 0, total: 0, accuracy: 0 }
      }
    };

    setResultAttempt(attemptRecord);
    recordExamAttempt(attemptRecord);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const currentMcq = mcqs[currentIdx] || mcqs[0];

  if (isSubmitted && resultAttempt) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto py-6 animate-in fade-in duration-300">
        
        {/* Result Header */}
        <div className={`p-8 rounded-3xl border text-center space-y-6 ${
          isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
        }`}>
          <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto text-3xl font-bold border border-emerald-500/30">
            🏆
          </div>

          <div>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              পরীক্ষার ফলাফল ও পারফরম্যান্স মেট্রিক্স
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
              {examTitle}
            </h1>
          </div>

          {/* Stats Metrics Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-800/40">
              <span className="text-xs text-indigo-300 font-semibold block">অর্জিত স্কোর</span>
              <p className="text-2xl font-black text-indigo-400 mt-1">{resultAttempt.score.toFixed(2)}</p>
              <span className="text-[10px] text-slate-500">out of {resultAttempt.totalMarks}</span>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40">
              <span className="text-xs text-emerald-300 font-semibold block">সঠিক উত্তর</span>
              <p className="text-2xl font-black text-emerald-400 mt-1">{resultAttempt.correctCount}</p>
              <span className="text-[10px] text-slate-500">questions</span>
            </div>

            <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-800/40">
              <span className="text-xs text-rose-300 font-semibold block">ভুল উত্তর (-{resultAttempt.negativeMarksDeducted.toFixed(2)})</span>
              <p className="text-2xl font-black text-rose-400 mt-1">{resultAttempt.wrongCount}</p>
              <span className="text-[10px] text-slate-500">questions</span>
            </div>

            <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-800/40">
              <span className="text-xs text-purple-300 font-semibold block">অল-বাংলাদেশ র্যাঙ্ক</span>
              <p className="text-2xl font-black text-purple-400 mt-1">#{resultAttempt.allBangladeshRank}</p>
              <span className="text-[10px] text-slate-400">Percentile {resultAttempt.percentileRank}%</span>
            </div>
          </div>

          {/* Exit Button */}
          <div className="pt-4 flex items-center justify-center gap-4">
            <button
              onClick={onExit}
              className="px-8 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition"
            >
              মক টেস্ট পোর্টালে ফিরে যান
            </button>
          </div>
        </div>

        {/* Detailed Solutions Review List */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200">
            উত্তরপত্র ও ব্যাখ্যামূলক রিভিউ ({mcqs.length} টি প্রশ্ন)
          </h3>
          {mcqs.map((q, idx) => {
            const userAns = userAnswers[idx];
            const isCorr = userAns === q.correctAnswer;
            const isSkip = userAns === undefined;

            return (
              <div 
                key={q.id} 
                className={`p-5 rounded-2xl border space-y-3 ${
                  isCorr 
                    ? (isDarkMode ? 'bg-emerald-950/20 border-emerald-800/40' : 'bg-emerald-50 border-emerald-200')
                    : isSkip
                      ? (isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200')
                      : (isDarkMode ? 'bg-rose-950/20 border-rose-800/40' : 'bg-rose-50 border-rose-200')
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-400">প্রশ্ন {idx + 1}</span>
                  {isCorr && <span className="text-emerald-400 font-bold">✓ সঠিক উত্তর (+১.০০)</span>}
                  {!isCorr && !isSkip && <span className="text-rose-400 font-bold">✕ ভুল উত্তর (-{negativeMark})</span>}
                  {isSkip && <span className="text-amber-400 font-bold">● স্কিপ করা হয়েছে</span>}
                </div>
                <h4 className="text-sm font-bold text-slate-100">{q.questionBn}</h4>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/40 p-3 rounded-xl">
                  📖 <span className="font-bold text-indigo-400">ব্যাখ্যা:</span> {q.explanationBn}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto py-2">
      
      {/* Top Header Bar with Timer & Status */}
      <div className={`p-4 sm:p-5 rounded-3xl border flex flex-wrap items-center justify-between gap-4 sticky top-16 z-30 backdrop-blur-md ${
        isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200 shadow-md'
      }`}>
        
        <div>
          <h2 className="text-base font-bold text-slate-100">{examTitle}</h2>
          <span className="text-xs text-slate-400 font-medium">
            প্রশ্ন {currentIdx + 1} of {mcqs.length} | নেগেটিভ মার্জিন: -{negativeMark}
          </span>
        </div>

        {/* Live Timer Clock */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border ${
              isPaused 
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' 
                : 'bg-slate-800 border-slate-700 text-slate-300'
            }`}
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isPaused ? 'পজ করা হয়েছে' : 'পজ করুন'}</span>
          </button>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-indigo-600 text-white font-mono text-base font-bold shadow-lg shadow-indigo-600/30">
            <Clock className="w-4 h-4 text-indigo-200 animate-spin" />
            <span>{formatTime(timeLeftSeconds)}</span>
          </div>

          <button
            onClick={handleSubmitExam}
            className="px-5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
          >
            সাবমিট করুন ✓
          </button>
        </div>

      </div>

      {/* Main Layout: Question Display + Review Navigation Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Main Question View */}
        <div className="lg:col-span-8 space-y-6">
          <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            
            {/* Top Action */}
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {currentMcq.subject.toUpperCase()}
              </span>

              <button
                onClick={handleToggleFlag}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 border ${
                  flaggedQuestions[currentIdx]
                    ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Flag className="w-3.5 h-3.5 fill-current" />
                <span>{flaggedQuestions[currentIdx] ? 'রিভিউর জন্য ফ্ল্যাগড' : 'ফ্ল্যাগ করুন'}</span>
              </button>
            </div>

            {/* Question Title */}
            <h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">
              {currentIdx + 1}. {lang === 'bn' ? currentMcq.questionBn : currentMcq.questionEn}
            </h3>

            {/* Options */}
            <div className="space-y-3 pt-2">
              {(lang === 'bn' ? currentMcq.optionsBn : currentMcq.optionsEn).map((opt, oIdx) => {
                const isSelected = userAnswers[currentIdx] === oIdx;
                return (
                  <button
                    key={oIdx}
                    onClick={() => handleOptionSelect(oIdx)}
                    className={`w-full p-4 rounded-2xl border text-left text-sm font-medium transition flex items-center justify-between ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold shadow-md'
                        : isDarkMode
                          ? 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-700/60 text-slate-300'
                      }`}>
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                      <span>{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Nav */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(prev => prev - 1)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-800 text-slate-300 disabled:opacity-40"
              >
                ← পূর্ববর্তী
              </button>

              <button
                onClick={() => {
                  const newAns = { ...userAnswers };
                  delete newAns[currentIdx];
                  setUserAnswers(newAns);
                }}
                className="text-xs text-slate-500 hover:text-slate-300"
              >
                উত্তর মুছুন
              </button>

              <button
                disabled={currentIdx === mcqs.length - 1}
                onClick={() => setCurrentIdx(prev => prev + 1)}
                className="px-6 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white shadow-md"
              >
                পরবর্তী →
              </button>
            </div>

          </div>
        </div>

        {/* Right Navigation Question Matrix Grid */}
        <div className="lg:col-span-4 space-y-4">
          <div className={`p-5 rounded-3xl border space-y-4 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              প্রশ্ন নেভিগেশন গ্রিড ({mcqs.length})
            </h4>

            {/* Grid */}
            <div className="grid grid-cols-5 gap-2 max-h-72 overflow-y-auto pr-1">
              {mcqs.map((_, qIdx) => {
                const isAns = userAnswers[qIdx] !== undefined;
                const isFlag = flaggedQuestions[qIdx];
                const isCurr = qIdx === currentIdx;

                let btnClass = isDarkMode ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-slate-100 text-slate-600 border-slate-200';
                if (isAns) btnClass = 'bg-emerald-600 text-white border-emerald-500 font-bold';
                if (isFlag) btnClass = 'bg-amber-500 text-slate-950 border-amber-400 font-bold';
                if (isCurr) btnClass += ' ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-900';

                return (
                  <button
                    key={qIdx}
                    onClick={() => setCurrentIdx(qIdx)}
                    className={`h-10 rounded-xl border text-xs flex items-center justify-center transition ${btnClass}`}
                  >
                    {qIdx + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="pt-3 border-t border-slate-800 grid grid-cols-2 gap-2 text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> উত্তর প্রদান করা
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700"></span> উত্তরহীন
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> ফ্ল্যাগড (Review)
              </span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
