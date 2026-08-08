import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS } from '../../data/mockData';
import type { MCQ, DifficultyLevel } from '../../types';
import { Cpu, Sparkles } from 'lucide-react';

export const CatAdaptiveEngine: React.FC = () => {
  const { isDarkMode, lang } = useApp();

  const [currentDifficulty, setCurrentDifficulty] = useState<DifficultyLevel>('medium');
  const [questionHistory, setQuestionHistory] = useState<{ mcq: MCQ; userAns: number; isCorrect: boolean }[]>([]);
  const [thetaScore, setThetaScore] = useState<number>(0.0); // Ability estimate (-3.0 to +3.0)
  const [streak, setStreak] = useState<number>(0);
  const [isTestActive, setIsTestActive] = useState<boolean>(false);
  const [currentMcq, setCurrentMcq] = useState<MCQ | null>(null);

  const startAdaptiveTest = () => {
    setIsTestActive(true);
    setQuestionHistory([]);
    setCurrentDifficulty('medium');
    setThetaScore(0.0);
    setStreak(0);
    
    // Pick initial medium question
    const mediumPool = MOCK_MCQS.filter(q => q.difficulty === 'medium');
    const initial = mediumPool[Math.floor(Math.random() * mediumPool.length)] || MOCK_MCQS[0];
    setCurrentMcq(initial);
  };

  const handleAnswerSelect = (optionIndex: number) => {
    if (!currentMcq) return;

    const isCorrect = optionIndex === currentMcq.correctAnswer;

    // Update history
    const updatedHistory = [...questionHistory, { mcq: currentMcq, userAns: optionIndex, isCorrect }];
    setQuestionHistory(updatedHistory);

    // Calculate next difficulty & Theta score
    let nextTheta = thetaScore;
    let nextStreak = isCorrect ? streak + 1 : 0;
    setStreak(nextStreak);

    if (isCorrect) {
      nextTheta += (currentDifficulty === 'hard' ? 0.6 : currentDifficulty === 'medium' ? 0.4 : 0.2);
    } else {
      nextTheta -= (currentDifficulty === 'hard' ? 0.3 : currentDifficulty === 'medium' ? 0.4 : 0.5);
    }
    setThetaScore(Number(nextTheta.toFixed(2)));

    // Next Difficulty rules
    let nextDiff: DifficultyLevel = currentDifficulty;
    if (nextTheta >= 0.8) nextDiff = 'hard';
    else if (nextTheta <= -0.4) nextDiff = 'easy';
    else nextDiff = 'medium';

    setCurrentDifficulty(nextDiff);

    // Pick next question from pool not in history
    const usedIds = updatedHistory.map(h => h.mcq.id);
    let eligiblePool = MOCK_MCQS.filter(q => q.difficulty === nextDiff && !usedIds.includes(q.id));
    if (eligiblePool.length === 0) {
      eligiblePool = MOCK_MCQS.filter(q => !usedIds.includes(q.id));
    }

    if (eligiblePool.length === 0 || updatedHistory.length >= 10) {
      // Test complete
      setCurrentMcq(null);
    } else {
      const nextQ = eligiblePool[Math.floor(Math.random() * eligiblePool.length)];
      setCurrentMcq(nextQ);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border-purple-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-purple-500/10 via-pink-500/5 to-white border-purple-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/30 mb-3">
            <Cpu className="w-3.5 h-3.5" /> মডিউল ২: AI-Driven CAT Engine
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            অ্যাডাপ্টিভ টেস্টিং (Computerized Adaptive Testing)
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            এআই চালিত স্মার্ট অ্যালগরিদম। আপনার প্রতিটি উত্তরের নির্ভুলতার ওপর ভিত্তি করে পরবর্তী প্রশ্নের কঠিনতা (Easy → Medium → Hard) রিয়েল-টাইমে পরিবর্তন হবে।
          </p>
        </div>
      </div>

      {!isTestActive ? (
        <div className={`p-8 sm:p-12 rounded-3xl border text-center space-y-6 max-w-2xl mx-auto ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="w-16 h-16 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mx-auto text-2xl font-bold border border-purple-500/30 animate-pulse">
            🤖
          </div>
          <h2 className="text-2xl font-extrabold text-slate-100">
            CAT ইঞ্জিনে মেধা পরীক্ষা শুরু করুন
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md mx-auto">
            এই টেস্টটি আপনার মেধার লেভেল (Ability Estimate $\theta$) নির্ধারণ করতে আন্তর্জাতিক GMAT/GRE স্টাইলে প্রশ্ন পরিবেশন করবে।
          </p>

          <button
            onClick={startAdaptiveTest}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 hover:opacity-90 font-bold text-white shadow-xl shadow-purple-600/30 transition text-sm"
          >
            অ্যাডাপ্টিভ টেস্ট শুরু করুন 🚀
          </button>
        </div>
      ) : currentMcq ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Question Box */}
          <div className="lg:col-span-8 space-y-6">
            <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
              isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              
              {/* Question Level Badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400">
                  প্রশ্ন {questionHistory.length + 1} of 10
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400 font-semibold">বর্তামন কঠিনতা:</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-extrabold capitalize ${
                    currentDifficulty === 'hard'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : currentDifficulty === 'medium'
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                        : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {currentDifficulty}
                  </span>
                </div>
              </div>

              {/* Question */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">
                {lang === 'bn' ? currentMcq.questionBn : currentMcq.questionEn}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {(lang === 'bn' ? currentMcq.optionsBn : currentMcq.optionsEn).map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => handleAnswerSelect(oIdx)}
                    className={`w-full p-4 rounded-2xl border text-left text-sm font-medium transition flex items-center justify-between ${
                      isDarkMode 
                        ? 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-purple-950/30 hover:border-purple-500/50' 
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
                ))}
              </div>

            </div>
          </div>

          {/* Right Live AI Diagnostic Bar */}
          <div className="lg:col-span-4 space-y-4">
            <div className={`p-6 rounded-3xl border space-y-6 ${
              isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" /> এআই মেধা মিটার ($\theta$)
              </h4>

              <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-center">
                <span className="text-xs text-slate-400">এআই মেধা স্কোর (Ability Index)</span>
                <p className="text-3xl font-black text-purple-400 mt-1">
                  {thetaScore > 0 ? `+${thetaScore}` : thetaScore}
                </p>
              </div>

              {/* History progress */}
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400">উত্তর দেওয়ার রেকর্ড:</span>
                <div className="flex flex-wrap gap-2">
                  {questionHistory.map((h, i) => (
                    <span
                      key={i}
                      className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center ${
                        h.isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                      }`}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      ) : (
        /* Test Complete View */
        <div className={`p-8 sm:p-12 rounded-3xl border text-center space-y-6 max-w-xl mx-auto ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="w-16 h-16 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mx-auto text-2xl font-bold border border-purple-500/30">
            🎓
          </div>
          <h2 className="text-2xl font-extrabold text-slate-100">
            CAT অ্যাডাপ্টিভ টেস্ট সম্পন্ন!
          </h2>

          <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-800/40 max-w-xs mx-auto">
            <span className="text-xs text-purple-300">চূড়ান্ত এআই মেধা মূল্যায়ন</span>
            <p className="text-3xl font-black text-purple-400 mt-1">{thetaScore}</p>
            <span className="text-[10px] text-slate-400">
              {thetaScore >= 0.8 ? 'আপনার মেধা বিসিএস ক্যাডার লেভেলের (High Proficiency)' : 'নিয়মিত অনুশীলনের মাধ্যমে উন্নতি সম্ভব'}
            </span>
          </div>

          <button
            onClick={startAdaptiveTest}
            className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition shadow-md"
          >
            পুনরায় টেস্ট দিন 🔄
          </button>
        </div>
      )}

    </div>
  );
};
