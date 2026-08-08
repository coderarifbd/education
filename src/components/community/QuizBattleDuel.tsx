import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS } from '../../data/mockData';
import { Swords } from 'lucide-react';
import confetti from 'canvas-confetti';

export const QuizBattleDuel: React.FC = () => {
  const { isDarkMode, addCoins } = useApp();

  const [inBattle, setInBattle] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [battleFinished, setBattleFinished] = useState(false);

  const battleMcqs = MOCK_MCQS.slice(0, 5);

  const startBattle = () => {
    setInBattle(true);
    setCurrentIdx(0);
    setPlayerScore(0);
    setOpponentScore(0);
    setBattleFinished(false);
  };

  const handleAnswerSelect = (optIndex: number) => {
    const q = battleMcqs[currentIdx];
    const isPlayerCorrect = optIndex === q.correctAnswer;
    const isOpponentCorrect = Math.random() > 0.3; // Simulated opponent accuracy

    let nextPlayerScore = playerScore;
    let nextOpponentScore = opponentScore;

    if (isPlayerCorrect) nextPlayerScore += 100;
    if (isOpponentCorrect) nextOpponentScore += 100;

    setPlayerScore(nextPlayerScore);
    setOpponentScore(nextOpponentScore);

    if (currentIdx + 1 < battleMcqs.length) {
      setCurrentIdx(prev => prev + 1);
    } else {
      setBattleFinished(true);
      if (nextPlayerScore >= nextOpponentScore) {
        addCoins(100);
        confetti({ particleCount: 100, spread: 70 });
      }
    }
  };

  if (inBattle && battleFinished) {
    const isWinner = playerScore >= opponentScore;
    return (
      <div className={`p-8 sm:p-12 rounded-3xl border text-center space-y-6 max-w-xl mx-auto my-6 ${
        isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto text-3xl font-bold border ${
          isWinner ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border-rose-500/30'
        }`}>
          {isWinner ? '🏆' : '💀'}
        </div>

        <h2 className="text-2xl font-extrabold">
          {isWinner ? 'অভিনন্দন! আপনি জয়ী হয়েছেন! 🎉' : 'সামান্যর জন্য পরাজয়! ⚡'}
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-800/40">
            <span className="text-xs text-indigo-300 font-semibold block">আপনার স্কোর</span>
            <p className="text-2xl font-black text-indigo-400 mt-1">{playerScore} pts</p>
          </div>
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-800/40">
            <span className="text-xs text-purple-300 font-semibold block">প্রতিপক্ষের স্কোর</span>
            <p className="text-2xl font-black text-purple-400 mt-1">{opponentScore} pts</p>
          </div>
        </div>

        <button
          onClick={startBattle}
          className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white transition shadow-lg shadow-indigo-600/30 text-xs"
        >
          পুনরায় ১-অন-১ কুইজ ব্যাটল খেলুন
        </button>
      </div>
    );
  }

  if (inBattle) {
    const currentQ = battleMcqs[currentIdx];
    return (
      <div className="space-y-6 max-w-3xl mx-auto py-4">
        
        {/* Split Score Bar */}
        <div className={`p-4 rounded-3xl border flex items-center justify-between gap-4 ${
          isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          {/* Player */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              YOU
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">আপনি</span>
              <span className="text-lg font-black text-indigo-400">{playerScore} pts</span>
            </div>
          </div>

          <span className="text-base font-black text-pink-500">VS</span>

          {/* Opponent */}
          <div className="flex items-center gap-3 text-right">
            <div>
              <span className="text-[10px] text-slate-400 block font-bold">প্রতিদ্বন্দ্বী (AI Bot)</span>
              <span className="text-lg font-black text-pink-400">{opponentScore} pts</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-pink-600 text-white font-bold flex items-center justify-center text-xs">
              BOT
            </div>
          </div>
        </div>

        {/* Question */}
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <span className="text-xs font-bold text-pink-400 uppercase tracking-wider">
            ব্যাটল প্রশ্ন {currentIdx + 1} of 5
          </span>
          <h3 className="text-lg font-bold text-slate-100">{currentQ.questionBn}</h3>

          <div className="space-y-3">
            {currentQ.optionsBn.map((opt, oIdx) => (
              <button
                key={oIdx}
                onClick={() => handleAnswerSelect(oIdx)}
                className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-semibold transition ${
                  isDarkMode ? 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800' : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                {String.fromCharCode(65 + oIdx)}. {opt}
              </button>
            ))}
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-pink-950 via-slate-900 to-slate-900 border-pink-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-pink-500/10 via-rose-500/5 to-white border-pink-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-pink-500/20 text-pink-400 border border-pink-500/30 mb-3">
            <Swords className="w-3.5 h-3.5" /> মডিউল ৫: 1v1 Quiz Battle
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ১-অন-১ কুইজ ব্যাটল চ্যালেঞ্জ
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            বন্ধুদের বা অন্য ব্যবহারকারীদের সাথে রিয়েল-টাইমে র্যাপিড কুইজ প্রতিযোগিতায় অংশ নিন। জিতলেই বোনাস ১০০ Prep Coins!
          </p>
        </div>
      </div>

      {/* Battle Launcher Card */}
      <div className={`p-8 sm:p-12 rounded-3xl border text-center space-y-6 max-w-2xl mx-auto ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
      }`}>
        <div className="w-20 h-20 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center mx-auto text-3xl font-bold border border-pink-500/30 animate-pulse">
          ⚔️
        </div>

        <h2 className="text-2xl font-extrabold text-slate-100">
          রিয়েল-টাইম লাইভ কুইজ ডুয়েল
        </h2>

        <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
          ৫টি দ্রুতগতির প্রশ্নের উত্তর দিন। যে সবচেয়ে দ্রুত ও সঠিক উত্তর দিতে পারবে সেই জয়ী হবে!
        </p>

        <button
          onClick={startBattle}
          className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 hover:opacity-90 font-black text-white text-sm shadow-xl shadow-pink-600/30 transition"
        >
          ব্যাটল ম্যাচ খুঁজুন ⚔️
        </button>
      </div>

    </div>
  );
};
