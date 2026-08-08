import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS } from '../../data/mockData';
import { BrainCircuit, RefreshCw, Play } from 'lucide-react';

export const AiWeaknessTracker: React.FC = () => {
  const { isDarkMode, startCustomPractice } = useApp();
  const [isScanning, setIsScanning] = useState(false);

  const weakTopics = [
    {
      subjectBn: 'English Grammar',
      topicBn: 'Subject-Verb Agreement & Prepositions',
      errorRate: '৩৮% ভুলের হার',
      mcqCount: 15,
      recommendationBn: 'এই টপিক থেকে বিসিএসে ২-৩ নম্বর নিশ্চিত প্রশ্ন আসে। বিশেষ করে Neither of / Either of নিয়ম রিভিশন দিন।'
    },
    {
      subjectBn: 'সাধারণ বিজ্ঞান',
      topicBn: 'আলোর প্রতিফলন ও মানবদেহ',
      errorRate: '৪০% ভুলের হার',
      mcqCount: 12,
      recommendationBn: 'ভিটামিন ও আলোর তরঙ্গদৈর্ঘ্য সংক্রান্ত বিগত ৫ বছরের প্রশ্ন রিভিশন দিন।'
    },
    {
      subjectBn: 'গণিত',
      topicBn: 'মিশ্রণ ও অনুপাত-সমানুপাত',
      errorRate: '৩৫% ভুলের হার',
      mcqCount: 10,
      recommendationBn: 'মিশ্রণে পানি যোগ করার শর্টকাট ট্রিকস সূত্রটি আবার স্মরণ করুন।'
    }
  ];

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 1200);
  };

  const handleStartTargetPractice = () => {
    const targetMcqs = MOCK_MCQS.slice(0, 5);
    startCustomPractice(targetMcqs);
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
            <BrainCircuit className="w-3.5 h-3.5" /> মডিউল ৩: AI Weakness Tracker
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            এআই উইকনেস ট্র্যাকার ও অটো-রিভিশন প্ল্যান
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            যেসব টপিক বা অধ্যায়ে আপনার ভুলের হার বেশি, এআই স্বয়ংক্রিয়ভাবে সেসবের ওপর কাস্টম রিভিশন প্ল্যান এবং টার্গেটেড প্র্যাকটিস সেট সাজেস্ট করবে।
          </p>
        </div>
      </div>

      {/* Diagnostic Scan Action Bar */}
      <div className={`p-6 rounded-3xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <BrainCircuit className={`w-6 h-6 ${isScanning ? 'animate-spin' : ''}`} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100">AI মেধা স্ক্যান রিপোর্ট</h3>
            <p className="text-xs text-slate-400">সর্বশেষ ১,৪৫০ টি প্রশ্নের উত্তরের ওপর ভিত্তি করে তৈরি</p>
          </div>
        </div>

        <button
          onClick={handleScan}
          disabled={isScanning}
          className="px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
          <span>{isScanning ? 'এআই স্ক্যানিং চলছে...' : 'পুনরায় স্ক্যান করুন'}</span>
        </button>
      </div>

      {/* Suggested Revision Cards */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
          চিহ্নিত দুর্বল অধ্যায়সমূহ ({weakTopics.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {weakTopics.map((topic, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-3xl border space-y-4 flex flex-col justify-between ${
                isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {topic.subjectBn}
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-xs font-extrabold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                    {topic.errorRate}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-100 leading-snug">
                  {topic.topicBn}
                </h4>

                <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/40 p-3 rounded-2xl border border-slate-700/50">
                  💡 <span className="font-bold text-purple-300">AI পরামর্শ:</span> {topic.recommendationBn}
                </p>
              </div>

              <button
                onClick={() => handleStartTargetPractice()}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 font-bold text-white text-xs shadow-md transition flex items-center justify-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> দুর্বল অধ্যায় প্র্যাকটিস করুন ({topic.mcqCount} MCQs)
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
