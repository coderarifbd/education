import React from 'react';
import { useApp } from '../../context/AppContext';
import { Trophy, Award } from 'lucide-react';

export const BangladeshRanking: React.FC = () => {
  const { isDarkMode } = useApp();

  const toppers = [
    { rank: 1, name: 'মাহমুদুল হাসান', score: 178.5, exam: '৪৫তম বিসিএস মক টেস্ট', badge: 'BCS Rank #1' },
    { rank: 2, name: 'নুসরাত জাহান', score: 174.0, exam: '৪৫তম বিসিএস মক টেস্ট', badge: 'Rank #2' },
    { rank: 3, name: 'সাব্বির আহমেদ', score: 171.5, exam: '৪৫তম বিসিএস মক টেস্ট', badge: 'Rank #3' },
    { rank: 342, name: 'আপনি (You)', score: 142.5, exam: '৪৫তম বিসিএস মক টেস্ট', badge: 'Percentile 94.8%', isUser: true }
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-amber-950 via-slate-900 to-slate-900 border-amber-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-amber-500/10 via-yellow-500/5 to-white border-amber-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-3">
            <Trophy className="w-3.5 h-3.5" /> মডিউল ৩: All-Bangladesh Leaderboard
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            অল-বাংলাদেশ র্যাঙ্কিং & পজিশন
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            প্রতিটি মক টেস্ট শেষে অন্যান্য ৫০,০০০+ পরীক্ষার্থীদের সাপেক্ষে নিজের অবস্থান (Percentile Score) এবং শীর্ষ টপারদের সাথে তুলনামূলক বিশ্লেষণ।
          </p>
        </div>
      </div>

      {/* Top Banner Stat */}
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row items-center justify-between gap-6 ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">আপনার বর্তমান জাতীয় র্যাঙ্ক</span>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-black text-amber-400">#৩৪২</h2>
              <span className="text-xs font-bold text-slate-400">out of ৫০,০০০+ পরীক্ষার্থী</span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-800/40 text-center min-w-[180px]">
          <span className="text-xs text-indigo-300 font-semibold block">পারসেন্টাইল স্কোর</span>
          <p className="text-2xl font-black text-indigo-400 mt-0.5">৯৪.৮%</p>
          <span className="text-[10px] text-slate-400">Top 5.2% Nationwide</span>
        </div>
      </div>

      {/* Toppers Leaderboard Table */}
      <div className={`p-6 rounded-3xl border space-y-4 ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" /> জাতীয় লিডারবোর্ড টপারস
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className={`border-b ${isDarkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                <th className="py-3 px-4">র্যাঙ্ক</th>
                <th className="py-3 px-4">পরীক্ষার্থীর নাম</th>
                <th className="py-3 px-4">মডেল টেস্ট</th>
                <th className="py-3 px-4 text-right">স্কোর</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {toppers.map((row) => (
                <tr
                  key={row.rank}
                  className={`transition ${
                    row.isUser
                      ? 'bg-amber-500/10 text-amber-300 font-bold'
                      : isDarkMode
                        ? 'hover:bg-slate-800/40 text-slate-200'
                        : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <td className="py-3.5 px-4 font-extrabold text-sm">
                    {row.rank === 1 && '🥇 #১'}
                    {row.rank === 2 && '🥈 #২'}
                    {row.rank === 3 && '🥉 #৩'}
                    {row.rank > 3 && `#${row.rank}`}
                  </td>
                  <td className="py-3.5 px-4 font-semibold">{row.name}</td>
                  <td className="py-3.5 px-4 text-slate-400">{row.exam}</td>
                  <td className="py-3.5 px-4 text-right font-extrabold text-indigo-400 text-sm">
                    {row.score.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
