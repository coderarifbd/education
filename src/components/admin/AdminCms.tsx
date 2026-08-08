import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS } from '../../data/mockData';
import type { MCQ, SubjectType, DifficultyLevel } from '../../types';
import { ShieldCheck, Plus, Upload, Save, FileSpreadsheet } from 'lucide-react';

export const AdminCms: React.FC = () => {
  const { isDarkMode } = useApp();
  const [mcqList, setMcqList] = useState<MCQ[]>(MOCK_MCQS);

  // Form State
  const [subject, setSubject] = useState<SubjectType>('math');
  const [topic, setTopic] = useState('');
  const [questionBn, setQuestionBn] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState<number>(0);
  const [explanationBn, setExplanationBn] = useState('');
  const [shortcutTrickBn, setShortcutTrickBn] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');

  const [jsonInput, setJsonInput] = useState('');

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionBn.trim()) return;

    const newMcq: MCQ = {
      id: `mcq-custom-${Date.now()}`,
      subject,
      topic: topic || 'সাধারণ',
      questionBn,
      questionEn: questionBn,
      optionsBn: [optionA || 'ক', optionB || 'খ', optionC || 'গ', optionD || 'ঘ'],
      optionsEn: [optionA || 'A', optionB || 'B', optionC || 'C', optionD || 'D'],
      correctAnswer,
      explanationBn,
      explanationEn: explanationBn,
      shortcutTrickBn,
      difficulty,
      tags: ['Admin-Created']
    };

    setMcqList([newMcq, ...mcqList]);
    alert('নতুন প্রশ্ন সফলভাবে ডাটাবেজে যুক্ত হয়েছে!');

    // Reset Form
    setQuestionBn('');
    setOptionA('');
    setOptionB('');
    setOptionC('');
    setOptionD('');
    setExplanationBn('');
    setShortcutTrickBn('');
  };

  const handleBulkJsonUpload = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (Array.isArray(parsed)) {
        setMcqList([...parsed, ...mcqList]);
        alert(`সফলভাবে ${parsed.length} টি প্রশ্ন বাল্ক আপলোড হয়েছে!`);
        setJsonInput('');
      }
    } catch (err) {
      alert('ভুল JSON ফরম্যাট! অনুগ্রহ করে সঠিক JSON ফরম্যাট প্রদান করুন।');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-indigo-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-indigo-500/10 via-purple-500/5 to-white border-indigo-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 mb-3">
            <ShieldCheck className="w-3.5 h-3.5" /> মডিউল ৬: Content Management System (CMS)
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            অ্যাডমিন প্যানেল & প্রশ্ন ব্যবস্থাপনা (CMS)
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            দ্রুত প্রশ্ন এন্ট্রি, বাল্ক প্রশ্ন আপলোড (CSV/JSON মাধ্যমে) এবং ব্যাখ্যা ও শর্টকাট সংশোধনের শক্তিশালী অ্যাডমিন পোর্টাল।
          </p>
        </div>
      </div>

      {/* Main Layout: New Question Form + Bulk Importer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Manual MCQ Entry Form */}
        <div className="lg:col-span-8 space-y-6">
          <form 
            onSubmit={handleAddQuestion}
            className={`p-6 sm:p-8 rounded-3xl border space-y-4 ${
              isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Plus className="w-5 h-5 text-indigo-400" /> নতুন প্রশ্ন এন্ট্রি ফর্ম (MCQ Authoring Tool)
            </h3>

            {/* Subject & Topic & Difficulty */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-400">বিষয়</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as SubjectType)}
                  className={`w-full p-2.5 rounded-xl border outline-none font-bold ${
                    isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  <option value="math">গণিত (Math)</option>
                  <option value="english">English</option>
                  <option value="bangla">বাংলা (Bangla)</option>
                  <option value="gk">সাধারণ জ্ঞান (GK)</option>
                  <option value="ict">আইসিটি (ICT)</option>
                  <option value="science">বিজ্ঞান (Science)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400">টপিক/অধ্যায়</label>
                <input
                  type="text"
                  placeholder="যেমন: বীজগণিত মান নির্ণয়"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={`w-full p-2.5 rounded-xl border outline-none ${
                    isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-400">কঠিনতা</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className={`w-full p-2.5 rounded-xl border outline-none font-bold ${
                    isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            {/* Question Text */}
            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-400">প্রশ্ন (বাংলা)</label>
              <textarea
                rows={3}
                placeholder="প্রশ্নের বিস্তারিত পাঠ্য লিখুন (LaTeX/Formula সাপোর্ট সহ)..."
                value={questionBn}
                onChange={(e) => setQuestionBn(e.target.value)}
                className={`w-full p-3 rounded-2xl border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            {/* Options grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <input
                type="text"
                placeholder="অপশন A"
                value={optionA}
                onChange={(e) => setOptionA(e.target.value)}
                className={`p-2.5 rounded-xl border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
              <input
                type="text"
                placeholder="অপশন B"
                value={optionB}
                onChange={(e) => setOptionB(e.target.value)}
                className={`p-2.5 rounded-xl border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
              <input
                type="text"
                placeholder="অপশন C"
                value={optionC}
                onChange={(e) => setOptionC(e.target.value)}
                className={`p-2.5 rounded-xl border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
              <input
                type="text"
                placeholder="অপশন D"
                value={optionD}
                onChange={(e) => setOptionD(e.target.value)}
                className={`p-2.5 rounded-xl border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            {/* Correct Answer index */}
            <div className="space-y-1 text-xs">
              <label className="font-bold text-slate-400">সঠিক উত্তর অপশন</label>
              <select
                value={correctAnswer}
                onChange={(e) => setCorrectAnswer(Number(e.target.value))}
                className={`w-full p-2.5 rounded-xl border outline-none font-bold ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              >
                <option value={0}>অপশন A (ক)</option>
                <option value={1}>অপশন B (খ)</option>
                <option value={2}>অপশন C (গ)</option>
                <option value={3}>অপশন D (ঘ)</option>
              </select>
            </div>

            {/* Explanation & Shortcut */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <textarea
                rows={3}
                placeholder="বিস্তারিত ব্যাখ্যামূলক সমাধান..."
                value={explanationBn}
                onChange={(e) => setExplanationBn(e.target.value)}
                className={`w-full p-3 rounded-2xl border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
              <textarea
                rows={3}
                placeholder="⚡ শর্টকাট ট্রিকস সূত্র (ঐচ্ছিক)..."
                value={shortcutTrickBn}
                onChange={(e) => setShortcutTrickBn(e.target.value)}
                className={`w-full p-3 rounded-2xl border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-xs shadow-lg shadow-indigo-600/30 transition flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" /> প্রশ্ন ডাটাবেজে সংরক্ষণ করুন
            </button>
          </form>
        </div>

        {/* Right Bulk JSON / CSV Importer */}
        <div className="lg:col-span-4 space-y-6">
          <div className={`p-6 rounded-3xl border space-y-4 ${
            isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
          }`}>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> বাল্ক প্রশ্ন আপলোড (CSV / JSON)
            </h3>

            <textarea
              rows={8}
              placeholder='[ { "questionBn": "...", "optionsBn": [...], "correctAnswer": 0, "subject": "math" } ]'
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              className={`w-full p-3 rounded-2xl text-xs border outline-none font-mono ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            />

            <button
              onClick={handleBulkJsonUpload}
              className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 font-bold text-white text-xs shadow-md transition flex items-center justify-center gap-2"
            >
              <Upload className="w-4 h-4" /> JSON প্রশ্ন বাল্ক আপলোড করুন
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
