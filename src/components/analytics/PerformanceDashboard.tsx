import React from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle2, Clock, Target } from 'lucide-react';

export const PerformanceDashboard: React.FC = () => {
  const { isDarkMode, setActiveTab } = useApp();

  const subjectAccuracies = [
    { subjectBn: 'গণিত ও যুক্তি (Math)', accuracy: 90, color: 'from-blue-500 to-indigo-600', status: 'strong' },
    { subjectBn: 'বাংলাদেশ বিষয়াবলী (GK)', accuracy: 90, color: 'from-emerald-500 to-teal-600', status: 'strong' },
    { subjectBn: 'বাংলা ভাষা ও সাহিত্য', accuracy: 80, color: 'from-teal-500 to-emerald-600', status: 'medium' },
    { subjectBn: 'কম্পিউটার ও আইসিটি', accuracy: 80, color: 'from-purple-500 to-indigo-600', status: 'medium' },
    { subjectBn: 'English Language', accuracy: 62, color: 'from-rose-500 to-pink-600', status: 'weak' },
    { subjectBn: 'সাধারণ বিজ্ঞান (Science)', accuracy: 60, color: 'from-amber-500 to-orange-600', status: 'weak' }
  ];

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
            <BarChart3 className="w-3.5 h-3.5" /> মডিউল ৩: Smart Performance Analytics
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            স্মার্ট পারফরম্যান্স ড্যাশবোর্ড ও অ্যানালিটিক্স
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            বিষয়ভিত্তিক সবল ও দুর্বল দিক (Strengths & Weaknesses) চিহ্নিত করার জন্য গ্রাফিক্যাল অ্যানালিটিক্স এবং নির্ভুলতার হার (Accuracy Rate)।
          </p>
        </div>
      </div>

      {/* Top Stat Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className={`p-5 rounded-3xl border flex items-center gap-4 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">গড় অ্যাকুরেসি রেট</span>
            <span className="text-xl font-black text-indigo-400">৭৭.০%</span>
          </div>
        </div>

        <div className={`p-5 rounded-3xl border flex items-center gap-4 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">মোট সমাধানকৃত MCQ</span>
            <span className="text-xl font-black text-emerald-400">১,৪৫০ টি</span>
          </div>
        </div>

        <div className={`p-5 rounded-3xl border flex items-center gap-4 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">গড় উত্তর দেওয়ার সময়</span>
            <span className="text-xl font-black text-amber-400">৩২ সেকেন্ড/প্রশ্ন</span>
          </div>
        </div>

        <div className={`p-5 rounded-3xl border flex items-center gap-4 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 block font-medium">অল-বাংলাদেশ র্যাঙ্ক</span>
            <span className="text-xl font-black text-purple-400">#৩৪২</span>
          </div>
        </div>

      </div>

      {/* Main Grid: Subject Breakdown Bars + Strengths/Weakness Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Accuracy Progress Bars */}
        <div className="lg:col-span-8 space-y-6">
          <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-400" /> বিষয়ভিত্তিক উত্তর নির্ভুলতার হারের অ্যানালিটিক্স
            </h3>

            <div className="space-y-4">
              {subjectAccuracies.map((item, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-200">{item.subjectBn}</span>
                    <span className={item.accuracy >= 80 ? 'text-emerald-400' : item.accuracy >= 70 ? 'text-amber-400' : 'text-rose-400'}>
                      {item.accuracy}% Accuracy
                    </span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${item.color} transition-all duration-500`}
                      style={{ width: `${item.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Diagnosis Summary */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Strengths */}
          <div className={`p-6 rounded-3xl border space-y-3 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> আপনার শক্তিশালী বিষয়সমূহ (Strengths)
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-semibold">
              <li className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-800/40">
                • বীজগণিত মান নির্ণয় ও লঘুকরণ (৯০% সঠিক)
              </li>
              <li className="p-2.5 rounded-xl bg-emerald-950/20 border border-emerald-800/40">
                • বাংলাদেশ সংবিধান ও মুক্তিযুদ্ধ (৯০% সঠিক)
              </li>
            </ul>
          </div>

          {/* Weaknesses */}
          <div className={`p-6 rounded-3xl border space-y-3 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> দুর্বল ক্ষেত্রসমূহ (Weakness Areas)
              </h4>
            </div>
            <ul className="space-y-2 text-xs text-slate-300 font-semibold">
              <li className="p-2.5 rounded-xl bg-rose-950/20 border border-rose-800/40">
                • English Prepositions & Subject-Verb Agreement (৬২% সঠিক)
              </li>
              <li className="p-2.5 rounded-xl bg-rose-950/20 border border-rose-800/40">
                • সাধারণ বিজ্ঞান - আলোর প্রতিফলন (৬০% সঠিক)
              </li>
            </ul>
            
            <button
              onClick={() => setActiveTab('weakness-tracker')}
              className="w-full mt-2 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-xs transition"
            >
              এআই উইকনেস ট্র্যাকার খুলুন →
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
