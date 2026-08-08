import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_PAST_EXAMS } from '../../data/mockData';
import { FileCheck2, Search, Clock, Play } from 'lucide-react';

export const PreviousYearBank: React.FC = () => {
  const { isDarkMode, lang, startCustomPractice } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'bcs' | 'bank' | 'primary'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExams = MOCK_PAST_EXAMS.filter(exam => {
    const matchesCat = selectedCategory === 'all' || exam.category === selectedCategory;
    const matchesSearch = exam.titleBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          exam.year.toString().includes(searchQuery);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-teal-950 via-slate-900 to-slate-900 border-teal-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-teal-500/10 via-emerald-500/5 to-white border-teal-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/20 text-teal-400 border border-teal-500/30 mb-3">
            <FileCheck2 className="w-3.5 h-3.5" /> মডিউল ১: Previous Year Solutions
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            বিসিএস ও ব্যাংক পরীক্ষার পূর্ববর্তী বছরের প্রশ্ন সমাধান
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            সরকারি, ব্যাংক, ও প্রাথমিক সহকারী শিক্ষক পরীক্ষার পূর্ববর্তী বছরের প্রশ্নসমূহ সঠিক সমাধান ও ব্যাখ্যামূলক টেকনিকসহ ট্যাগ করা রয়েছে।
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2">
          {[
            { id: 'all', label: 'সব প্রশ্নপত্র' },
            { id: 'bcs', label: 'বিসিএস প্রিলিমিনারি' },
            { id: 'bank', label: 'কম্বাইন্ড ব্যাংক' },
            { id: 'primary', label: 'প্রাথমিক শিক্ষক' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition border ${
                selectedCategory === cat.id
                  ? 'bg-teal-600 border-teal-500 text-white shadow-md'
                  : isDarkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="পরীক্ষার নাম বা বছর খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs border outline-none ${
              isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
            }`}
          />
        </div>
      </div>

      {/* Paper Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map((paper) => (
          <div
            key={paper.id}
            className={`p-6 rounded-3xl border transition space-y-4 flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/80 border-slate-800 hover:border-teal-500/40' : 'bg-white border-slate-200 hover:border-teal-400 shadow-sm'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-teal-500/10 text-teal-400 border border-teal-500/20">
                  {paper.category} {paper.year}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1 font-semibold">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" /> {paper.timeMinutes} মি.
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-100 leading-snug">
                {lang === 'bn' ? paper.titleBn : paper.titleEn}
              </h3>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <div className="p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/50 text-slate-300">
                  <span className="text-slate-500 block text-[10px]">মোট প্রশ্ন</span>
                  <span className="font-bold">{paper.totalQuestions} টি MCQ</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-800/40 border border-slate-700/50 text-slate-300">
                  <span className="text-slate-500 block text-[10px]">নেগেটিভ মার্ক</span>
                  <span className="font-bold text-rose-400">-{paper.negativeMarking} per wrong</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => startCustomPractice(paper.mcqs)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:opacity-90 font-bold text-white text-xs shadow-md transition flex items-center justify-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> প্রশ্নপত্র শুরু করুন
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
