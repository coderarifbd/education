import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS, MOCK_DISCUSSION_THREADS } from '../../data/mockData';
import type { SubjectType, MCQ, DifficultyLevel } from '../../types';
import { 
  Database, 
  Search, 
  Bookmark, 
  MessageSquare, 
  BookOpen, 
  CheckCircle, 
  XCircle, 
  Send, 
  ThumbsUp
} from 'lucide-react';

export const McqBank: React.FC = () => {
  const { 
    isDarkMode, 
    lang, 
    addBookmark, 
    removeBookmark, 
    isBookmarked,
    addToMistakeBacklog
  } = useApp();

  const [selectedSubject, setSelectedSubject] = useState<SubjectType | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // MCQ Answer state
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showExplanations, setShowExplanations] = useState<Record<string, boolean>>({});

  // Note Modal state
  const [activeNoteMcq, setActiveNoteMcq] = useState<MCQ | null>(null);
  const [noteInput, setNoteInput] = useState('');

  // Discussion Modal state
  const [activeDiscussionMcq, setActiveDiscussionMcq] = useState<MCQ | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [discussions, setDiscussions] = useState(MOCK_DISCUSSION_THREADS);

  const filteredMcqs = MOCK_MCQS.filter(q => {
    const matchesSub = selectedSubject === 'all' || q.subject === selectedSubject;
    const matchesDiff = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
    const matchesSearch = q.questionBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSub && matchesDiff && matchesSearch;
  });

  const handleSelectOption = (mcqId: string, optionIndex: number) => {
    setUserAnswers(prev => ({ ...prev, [mcqId]: optionIndex }));
    setShowExplanations(prev => ({ ...prev, [mcqId]: true }));

    const targetMcq = MOCK_MCQS.find(q => q.id === mcqId);
    if (targetMcq && optionIndex !== targetMcq.correctAnswer) {
      addToMistakeBacklog(mcqId);
    }
  };

  const handleAddComment = () => {
    if (!commentInput.trim() || !activeDiscussionMcq) return;
    const newComment = {
      id: `comm-${Date.now()}`,
      mcqId: activeDiscussionMcq.id,
      userName: 'আপনি (You)',
      userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      isMentor: false,
      text: commentInput,
      upvotes: 1,
      createdAt: 'এখনই'
    };
    setDiscussions([newComment, ...discussions]);
    setCommentInput('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className={`p-6 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-purple-950 via-slate-900 to-slate-900 border-purple-900/40 text-slate-100' 
          : 'bg-gradient-to-r from-purple-500/10 via-indigo-500/5 to-white border-purple-100 text-slate-900'
      }`}>
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-400 border border-purple-500/30 mb-3">
            <Database className="w-3.5 h-3.5" /> মডিউল ১: Smart MCQ Bank
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            স্মার্ট প্রশ্ন ব্যাংক ও বিস্তারিত ব্যাখ্যা
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            হাজার হাজার প্রশ্ন, বিস্তারিত রেফারেন্স বই ও শর্টকাট ট্রিকস। সঠিক উত্তরে সবুজ সংকেত এবং ভুলের জন্য লাইভ ব্যাখ্যা দেখুন।
          </p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        
        {/* Subject Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {['all', 'math', 'english', 'bangla', 'gk', 'ict', 'science'].map(sub => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub as SubjectType | 'all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition border ${
                selectedSubject === sub
                  ? 'bg-purple-600 border-purple-500 text-white shadow-md'
                  : isDarkMode
                    ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {sub === 'all' ? 'সব বিষয়' : sub}
            </button>
          ))}
        </div>

        {/* Difficulty & Search */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value as DifficultyLevel | 'all')}
            className={`px-3 py-2 rounded-xl text-xs border outline-none font-medium ${
              isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-200 text-slate-800'
            }`}
          >
            <option value="all">সব কঠিনতা</option>
            <option value="easy">সহজ (Easy)</option>
            <option value="medium">মধ্যম (Medium)</option>
            <option value="hard">কঠিন (Hard)</option>
          </select>

          <div className="relative flex-1 md:w-60">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs border outline-none ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            />
          </div>
        </div>

      </div>

      {/* MCQ Cards Feed */}
      <div className="space-y-6">
        {filteredMcqs.map((mcq, idx) => {
          const selectedAns = userAnswers[mcq.id];
          const isAnswered = selectedAns !== undefined;
          const isCorrect = isAnswered && selectedAns === mcq.correctAnswer;
          const isShowExp = showExplanations[mcq.id];
          const isBooked = isBookmarked(mcq.id);

          return (
            <div 
              key={mcq.id}
              className={`p-6 rounded-3xl border transition space-y-4 ${
                isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              
              {/* Card Top Metadata Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {mcq.subject}
                  </span>
                  <span className="text-slate-400 font-semibold">• {mcq.topic}</span>
                  {mcq.yearTag && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20">
                      {mcq.yearTag}
                    </span>
                  )}
                </div>

                {/* Right Action Icons */}
                <div className="flex items-center gap-2">
                  {/* Bookmark Button */}
                  <button
                    onClick={() => {
                      if (isBooked) removeBookmark(mcq.id);
                      else {
                        setActiveNoteMcq(mcq);
                        setNoteInput('');
                      }
                    }}
                    className={`p-2 rounded-xl transition border ${
                      isBooked
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-400'
                        : isDarkMode
                          ? 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
                          : 'bg-slate-100 border-slate-200 text-slate-500 hover:text-slate-900'
                    }`}
                    title="বুকমার্ক ও নোট যোগ করুন"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>

                  {/* Q&A Thread Discussion */}
                  <button
                    onClick={() => setActiveDiscussionMcq(mcq)}
                    className={`p-2 rounded-xl border transition flex items-center gap-1 text-xs ${
                      isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700' : 'bg-slate-100 border-slate-200 text-slate-700'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 text-indigo-400" />
                    <span>ফোরাম</span>
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <h3 className="text-base sm:text-lg font-bold text-slate-100 leading-snug">
                {idx + 1}. {lang === 'bn' ? mcq.questionBn : mcq.questionEn}
              </h3>

              {/* Options Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {(lang === 'bn' ? mcq.optionsBn : mcq.optionsEn).map((option, optIdx) => {
                  let optStyle = isDarkMode
                    ? 'bg-slate-800/60 border-slate-700 text-slate-200 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';

                  if (isAnswered) {
                    if (optIdx === mcq.correctAnswer) {
                      optStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold';
                    } else if (optIdx === selectedAns) {
                      optStyle = 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(mcq.id, optIdx)}
                      className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-medium transition flex items-center justify-between ${optStyle}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-6 h-6 rounded-full bg-slate-700/50 flex items-center justify-center text-xs font-bold text-slate-300">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span>{option}</span>
                      </div>
                      {isAnswered && optIdx === mcq.correctAnswer && (
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && optIdx === selectedAns && optIdx !== mcq.correctAnswer && (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Solution Explanation Box */}
              {isShowExp && (
                <div className={`mt-4 p-5 rounded-2xl border space-y-3 animate-in fade-in duration-200 ${
                  isCorrect
                    ? (isDarkMode ? 'bg-emerald-950/20 border-emerald-800/40' : 'bg-emerald-50 border-emerald-200')
                    : (isDarkMode ? 'bg-rose-950/20 border-rose-800/40' : 'bg-rose-50 border-rose-200')
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold flex items-center gap-1.5 text-indigo-400">
                      <BookOpen className="w-4 h-4" /> বিস্তারিত ব্যাখ্যামূলক সমাধান
                    </span>
                    {mcq.referenceBook && (
                      <span className="text-[11px] font-semibold text-slate-400">
                        📖 {mcq.referenceBook}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                    {lang === 'bn' ? mcq.explanationBn : mcq.explanationEn}
                  </p>
                  {mcq.shortcutTrickBn && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-300">
                      {mcq.shortcutTrickBn}
                    </div>
                  )}
                </div>
              )}

            </div>
          );
        })}
      </div>

      {/* Bookmark & Note Modal */}
      {activeNoteMcq && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-lg p-6 rounded-3xl border shadow-2xl space-y-4 ${
            isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-amber-400" /> বুকমার্ক ও কাস্টম নোট যুক্ত করুন
            </h3>
            <p className="text-xs text-slate-400">{activeNoteMcq.questionBn}</p>
            
            <textarea
              rows={4}
              placeholder="এই প্রশ্নের ব্যাখ্যা সম্পর্কিত নিজস্ব নোট লিখুন (যেমন: সূত্রের প্রয়োগ, যা মনে রাখা প্রয়োজন)..."
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              className={`w-full p-3 rounded-2xl text-xs border outline-none ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            />

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setActiveNoteMcq(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200"
              >
                বাতিল
              </button>
              <button
                onClick={() => {
                  addBookmark(activeNoteMcq.id, noteInput, activeNoteMcq.subject.toUpperCase());
                  setActiveNoteMcq(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400"
              >
                বুকমার্ক সংরক্ষণ করুন
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Discussion Forum Modal */}
      {activeDiscussionMcq && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-2xl p-6 rounded-3xl border shadow-2xl space-y-4 max-h-[85vh] flex flex-col ${
            isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-bold flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-indigo-400" /> কমিউনিটি ডিসকাশন থ্রেড
              </h3>
              <button onClick={() => setActiveDiscussionMcq(null)} className="text-xs text-slate-400 hover:text-slate-200">
                ✕ বন্ধ
              </button>
            </div>

            <p className="text-xs text-slate-400 font-semibold">{activeDiscussionMcq.questionBn}</p>

            {/* Comment Feed */}
            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {discussions.filter(d => d.mcqId === activeDiscussionMcq.id || true).map((comment) => (
                <div key={comment.id} className={`p-4 rounded-2xl border space-y-2 ${
                  isDarkMode ? 'bg-slate-800/60 border-slate-700/60' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={comment.userAvatar} alt="avatar" className="w-6 h-6 rounded-full" />
                      <span className="text-xs font-bold text-slate-200">{comment.userName}</span>
                      {comment.isMentor && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/20 text-indigo-400 font-bold border border-indigo-500/30">
                          মেন্টর Verified
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500">{comment.createdAt}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{comment.text}</p>
                  <div className="flex items-center gap-1 text-[11px] text-slate-400">
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{comment.upvotes} আপভোট</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment Input */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="text"
                placeholder="আপনার মন্তব্য বা বিকল্প সমাধান ব্যাখ্যা লিখুন..."
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                className={`flex-1 p-3 rounded-2xl text-xs border outline-none ${
                  isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
                }`}
              />
              <button
                onClick={handleAddComment}
                className="p-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-500 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
