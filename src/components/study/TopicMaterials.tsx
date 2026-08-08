import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_TOPIC_MATERIALS } from '../../data/mockData';
import type { SubjectType } from '../../types';
import { 
  BookOpen, 
  Sparkles, 
  CheckCircle2, 
  Lightbulb, 
  Search, 
  ChevronRight
} from 'lucide-react';

export const TopicMaterials: React.FC = () => {
  const { isDarkMode, lang, setActiveTab } = useApp();
  const [selectedSubject, setSelectedSubject] = useState<SubjectType | 'all'>('all');
  const [activeTopicId, setActiveTopicId] = useState<string>(MOCK_TOPIC_MATERIALS[0].id);
  const [searchQuery, setSearchQuery] = useState('');

  const subjects: { id: SubjectType | 'all'; labelBn: string; labelEn: string; icon: string }[] = [
    { id: 'all', labelBn: 'সব বিষয়', labelEn: 'All Subjects', icon: 'Sparkles' },
    { id: 'math', labelBn: 'গণিত ও যুক্তি', labelEn: 'Math & Logic', icon: 'Calculator' },
    { id: 'english', labelBn: 'English Language', labelEn: 'English Language', icon: 'BookOpen' },
    { id: 'gk', labelBn: 'সাধারণ জ্ঞান', labelEn: 'General Knowledge', icon: 'Flag' },
    { id: 'bangla', labelBn: 'বাংলা ভাষা ও সাহিত্য', labelEn: 'Bangla Literature', icon: 'GraduationCap' },
    { id: 'ict', labelBn: 'কম্পিউটার ও তথ্যপ্রযুক্তি', labelEn: 'Computer & ICT', icon: 'Cpu' },
    { id: 'science', labelBn: 'সাধারণ বিজ্ঞান', labelEn: 'General Science', icon: 'Sparkles' }
  ];

  const filteredTopics = MOCK_TOPIC_MATERIALS.filter(topic => {
    const matchesSubject = selectedSubject === 'all' || topic.subject === selectedSubject;
    const matchesSearch = topic.topicNameBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          topic.overviewBn.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const currentTopic = MOCK_TOPIC_MATERIALS.find(t => t.id === activeTopicId) || MOCK_TOPIC_MATERIALS[0];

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
            <Sparkles className="w-3.5 h-3.5" /> মডিউল ১: Study Core
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            টপিক-ভিত্তিক স্টাডি ম্যাটেরিয়াল ও শর্টকাট
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            অধ্যায়ভিত্তিক থিওরি, পরীক্ষার জন্য গুরুত্বপূর্ণ ফর্মুলা এবং শর্টকাট ট্রিকস। প্রতিটি টপিক বিসিএস ও ব্যাংক পরীক্ষার সাম্প্রতিক সিলেবাস অনুযায়ী প্রস্তুত করা হয়েছে।
          </p>
        </div>
      </div>

      {/* Subject Filter Pills & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        
        {/* Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
          {subjects.map(sub => (
            <button
              key={sub.id}
              onClick={() => setSelectedSubject(sub.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition border ${
                selectedSubject === sub.id
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  : isDarkMode
                    ? 'bg-slate-800/80 border-slate-700/80 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {lang === 'bn' ? sub.labelBn : sub.labelEn}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="টপিক সার্চ করুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs transition border outline-none ${
              isDarkMode 
                ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-indigo-500' 
                : 'bg-slate-100 border-slate-200 text-slate-800 placeholder-slate-400 focus:border-indigo-500'
            }`}
          />
        </div>

      </div>

      {/* Main Content Layout (Sidebar List + Detail View) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Topic Selector List */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            টপিক সিলেক্টর ({filteredTopics.length})
          </h3>
          {filteredTopics.map((topic) => {
            const isSelected = topic.id === activeTopicId;
            return (
              <div
                key={topic.id}
                onClick={() => setActiveTopicId(topic.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition ${
                  isSelected
                    ? 'bg-indigo-600/10 border-indigo-500/60 shadow-lg shadow-indigo-500/10'
                    : isDarkMode
                      ? 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                    {topic.subject.toUpperCase()}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700/40 text-slate-300">
                    {topic.sampleQuestionsCount} MCQs
                  </span>
                </div>
                <h4 className="text-sm font-bold mt-1 text-slate-100">
                  {lang === 'bn' ? topic.topicNameBn : topic.topicNameEn}
                </h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                  {topic.overviewBn}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Topic Detail View */}
        <div className="lg:col-span-8 space-y-6">
          <div className={`p-6 rounded-3xl border space-y-6 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            
            {/* Title & Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
                  {currentTopic.subject.toUpperCase()} STUDY MATERIAL
                </span>
                <h2 className="text-xl font-bold mt-1 text-slate-100">
                  {lang === 'bn' ? currentTopic.topicNameBn : currentTopic.topicNameEn}
                </h2>
              </div>
              <button
                onClick={() => setActiveTab('mcq-bank')}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md transition flex items-center justify-center gap-1.5"
              >
                এমসিকিউ প্র্যাকটিস করুন <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Overview */}
            <div className={`p-4 rounded-2xl border ${
              isDarkMode ? 'bg-slate-800/40 border-slate-700/60' : 'bg-slate-50 border-slate-200'
            }`}>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-indigo-400" /> ওভারভিউ ও গুরুত্ব
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {currentTopic.overviewBn}
              </p>
            </div>

            {/* Key Theory & Content */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-400" /> থিওরি ও মূল আলোচনা
              </h4>
              <div className={`p-5 rounded-2xl border text-sm leading-relaxed whitespace-pre-line ${
                isDarkMode ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-800'
              }`}>
                {currentTopic.theoryContentBn}
              </div>
            </div>

            {/* Shortcuts & Formulas */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-pink-400" /> পরীক্ষা জয়ী শর্টকাট ও ফর্মুলা
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentTopic.formulasAndShortcutsBn.map((formula, idx) => (
                  <div 
                    key={idx} 
                    className="p-3.5 rounded-2xl bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border border-indigo-500/20 text-xs font-semibold text-indigo-200 flex items-start gap-2"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-500/30 text-indigo-300 flex items-center justify-center shrink-0 font-bold">
                      {idx + 1}
                    </span>
                    <span>{formula}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Exam Points */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-bold text-slate-200">
                📌 বিসিএস ও ব্যাংক পরীক্ষার পূর্ববর্তী অভিজ্ঞতা
              </h4>
              <div className="space-y-2">
                {currentTopic.keyExamPointsBn.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-400">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
