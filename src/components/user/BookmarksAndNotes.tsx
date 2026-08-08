import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MOCK_MCQS } from '../../data/mockData';
import { Bookmark, Folder, Trash2 } from 'lucide-react';

export const BookmarksAndNotes: React.FC = () => {
  const { isDarkMode, bookmarks, removeBookmark } = useApp();

  const [selectedFolder, setSelectedFolder] = useState<string>('all');

  const folders = Array.from(new Set(bookmarks.map(b => b.folderName)));

  const filteredBookmarks = bookmarks.filter(b => 
    selectedFolder === 'all' || b.folderName === selectedFolder
  );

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
            <Bookmark className="w-3.5 h-3.5" /> মডিউল ৪: Personalization
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            বুকমার্ক ও নিজস্ব স্টাডি নোটস
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            কঠিন প্রশ্ন ও শর্টকাট ট্রিকস পরবর্তীতে রিভিশনের জন্য বুকমার্ক করে রাখুন এবং নিজস্ব নোট যুক্ত করুন।
          </p>
        </div>
      </div>

      {/* Folder Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedFolder('all')}
          className={`px-4 py-2 rounded-2xl text-xs font-bold transition border ${
            selectedFolder === 'all'
              ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-md'
              : isDarkMode
                ? 'bg-slate-800 border-slate-700 text-slate-300'
                : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}
        >
          সব ফোল্ডার ({bookmarks.length})
        </button>
        {folders.map(f => (
          <button
            key={f}
            onClick={() => setSelectedFolder(f)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition border flex items-center gap-1.5 ${
              selectedFolder === f
                ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-md'
                : isDarkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-300'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
            }`}
          >
            <Folder className="w-3.5 h-3.5" /> {f}
          </button>
        ))}
      </div>

      {/* Bookmarks List */}
      <div className="space-y-4">
        {filteredBookmarks.map((b) => {
          const mcq = MOCK_MCQS.find(q => q.id === b.mcqId);
          if (!mcq) return null;

          return (
            <div
              key={b.mcqId}
              className={`p-6 rounded-3xl border space-y-4 ${
                isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    📂 {b.folderName}
                  </span>
                  <span className="text-slate-500 font-semibold">• যুক্ত করা হয়েছে: {b.addedAt}</span>
                </div>

                <button
                  onClick={() => removeBookmark(b.mcqId)}
                  className="p-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition"
                  title="বুকমার্ক মুছুন"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h3 className="text-base font-bold text-slate-100">
                {mcq.questionBn}
              </h3>

              {/* Saved Note Text */}
              {b.noteText && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 space-y-1">
                  <span className="font-bold block text-amber-400">📝 আপনার নিজস্ব নোট:</span>
                  <p>{b.noteText}</p>
                </div>
              )}

              {/* Explanation summary */}
              <div className="p-3.5 rounded-xl bg-slate-800/40 border border-slate-700/50 text-xs text-slate-300">
                <span className="font-bold text-indigo-400">ব্যাখ্যা:</span> {mcq.explanationBn}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
