import React, { createContext, useContext, useState, useEffect } from 'react';
import type { 
  ActiveTab, 
  BookmarkNote, 
  UserExamAttempt, 
  UserStreak, 
  PreparationPlan, 
  NotificationItem, 
  MCQ 
} from '../types';

interface AppContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  userRole: 'student' | 'admin';
  setUserRole: (role: 'student' | 'admin') => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  lang: 'bn' | 'en';
  setLang: (lang: 'bn' | 'en') => void;
  
  // Bookmarks & Notes
  bookmarks: BookmarkNote[];
  addBookmark: (mcqId: string, noteText?: string, folderName?: string) => void;
  removeBookmark: (mcqId: string) => void;
  isBookmarked: (mcqId: string) => boolean;
  
  // Mistake Backlog (Wrong Answers Queue)
  mistakeBacklog: string[]; // mcq ids
  addToMistakeBacklog: (mcqId: string) => void;
  removeFromMistakeBacklog: (mcqId: string) => void;
  
  // Streak & Rewards
  userStreak: UserStreak;
  addCoins: (amount: number) => void;
  claimDailyStreak: () => void;
  
  // Exam Attempts & Stats
  examAttempts: UserExamAttempt[];
  recordExamAttempt: (attempt: UserExamAttempt) => void;
  
  // Planner
  preparationPlan: PreparationPlan;
  updatePreparationPlan: (plan: PreparationPlan) => void;
  
  // Notifications
  notifications: NotificationItem[];
  markNotificationAsRead: (id: string) => void;
  
  // Active Custom Practice Config
  activeCustomPracticeMcqs: MCQ[] | null;
  startCustomPractice: (mcqs: MCQ[]) => void;
}

const DEFAULT_STREAK: UserStreak = {
  currentStreak: 7,
  longestStreak: 14,
  totalCoins: 450,
  level: 3,
  xp: 1250,
  lastLoginDate: new Date().toISOString().split('T')[0],
  unlockedBadges: ['bcs_starter', 'streak_7', 'math_wiz']
};

const DEFAULT_PLAN: PreparationPlan = {
  targetExam: 'bcs',
  targetExamDate: '2026-11-15',
  dailyGoalMcq: 50,
  dailyStudyHours: 4,
  weakTopicsFocus: ['বীজগণিত (Algebra)', 'Subject-Verb Agreement', 'বাংলাদেশের সংবিধান'],
  schedule: [
    { day: 'আজকের রুটিন (Today)', subject: 'math', topic: 'বীজগণিত মান নির্ণয়', targetQuestions: 20, completed: false },
    { day: 'আজকের রুটিন (Today)', subject: 'english', topic: 'Subject-Verb Agreement', targetQuestions: 15, completed: true },
    { day: 'আজকের রুটিন (Today)', subject: 'gk', topic: 'মুক্তিযুদ্ধ ও ১১ সেক্টর', targetQuestions: 15, completed: false },
    { day: 'আগামীকাল (Tomorrow)', subject: 'bangla', topic: 'সমাস ও প্রত্যয়', targetQuestions: 20, completed: false },
    { day: 'পরশু (Day 3)', subject: 'ict', topic: 'IP Address & Protocol', targetQuestions: 15, completed: false }
  ]
};

const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    titleBn: '🚨 লাইভ মডেল টেস্ট শুরু!',
    messageBn: '৪৬তম বিসিএস স্পেশাল অল-বাংলাদেশ লাইভ মডেল টেস্ট এখন উন্মুক্ত। এখনই অংশগ্রহণ করুন।',
    timestamp: '১০ মিনিট আগে',
    read: false,
    type: 'exam'
  },
  {
    id: 'n-2',
    titleBn: '🔥 ডেইলি স্ট্রিক পুরষ্কার!',
    messageBn: 'আজকের লগইনের জন্য ৫০ কয়েন অর্জিত হয়েছে। স্ট্রিক ধরে রাখুন!',
    timestamp: '১ ঘণ্টা আগে',
    read: false,
    type: 'streak'
  },
  {
    id: 'n-3',
    titleBn: '📰 দৈনিক কারেন্ট অ্যাফেয়ার্স আপডেট',
    messageBn: '০৮ আগস্ট ২০২৬ এর সেরা সংবাদ ও মিনি-কুইজ যুক্ত করা হয়েছে।',
    timestamp: '৩ ঘণ্টা আগে',
    read: true,
    type: 'affairs'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [userRole, setUserRole] = useState<'student' | 'admin'>('student');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  // Bookmarks state
  const [bookmarks, setBookmarks] = useState<BookmarkNote[]>(() => {
    const saved = localStorage.getItem('medhakunj_bookmarks');
    return saved ? JSON.parse(saved) : [
      { mcqId: 'm-101', addedAt: new Date().toLocaleDateString(), noteText: 'k³ - 3k ফর্মুলা অত্যন্ত গুরুত্বপূর্ণ।', folderName: 'Math Shortcuts' },
      { mcqId: 'e-202', addedAt: new Date().toLocaleDateString(), noteText: 'Ephemeral = Short-lived', folderName: 'English Vocabulary' }
    ];
  });

  // Mistake backlog state
  const [mistakeBacklog, setMistakeBacklog] = useState<string[]>(() => {
    const saved = localStorage.getItem('medhakunj_mistakes');
    return saved ? JSON.parse(saved) : ['m-103', 'e-201'];
  });

  // Streak state
  const [userStreak, setUserStreak] = useState<UserStreak>(() => {
    const saved = localStorage.getItem('medhakunj_streak');
    return saved ? JSON.parse(saved) : DEFAULT_STREAK;
  });

  // Exam attempts
  const [examAttempts, setExamAttempts] = useState<UserExamAttempt[]>(() => {
    const saved = localStorage.getItem('medhakunj_attempts');
    return saved ? JSON.parse(saved) : [
      {
        id: 'att-1',
        examTitle: '৪৫তম বিসিএস মডেল টেস্ট-০১',
        date: '০৫ আগস্ট ২০২৬',
        score: 142.5,
        totalMarks: 200,
        correctCount: 152,
        wrongCount: 19,
        skippedCount: 29,
        negativeMarksDeducted: 9.5,
        timeSpentSeconds: 5820,
        percentileRank: 94.8,
        allBangladeshRank: 342,
        subjectWiseScores: {
          math: { correct: 18, total: 20, accuracy: 90 },
          english: { correct: 22, total: 35, accuracy: 62 },
          gk: { correct: 45, total: 50, accuracy: 90 },
          bangla: { correct: 28, total: 35, accuracy: 80 },
          ict: { correct: 12, total: 15, accuracy: 80 },
          science: { correct: 27, total: 45, accuracy: 60 }
        }
      }
    ];
  });

  // Planner
  const [preparationPlan, setPreparationPlan] = useState<PreparationPlan>(() => {
    const saved = localStorage.getItem('medhakunj_plan');
    return saved ? JSON.parse(saved) : DEFAULT_PLAN;
  });

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>(DEFAULT_NOTIFICATIONS);

  // Active custom practice
  const [activeCustomPracticeMcqs, setActiveCustomPracticeMcqs] = useState<MCQ[] | null>(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('medhakunj_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('medhakunj_mistakes', JSON.stringify(mistakeBacklog));
  }, [mistakeBacklog]);

  useEffect(() => {
    localStorage.setItem('medhakunj_streak', JSON.stringify(userStreak));
  }, [userStreak]);

  useEffect(() => {
    localStorage.setItem('medhakunj_attempts', JSON.stringify(examAttempts));
  }, [examAttempts]);

  useEffect(() => {
    localStorage.setItem('medhakunj_plan', JSON.stringify(preparationPlan));
  }, [preparationPlan]);

  const addBookmark = (mcqId: string, noteText: string = '', folderName: string = 'General') => {
    setBookmarks(prev => {
      if (prev.some(b => b.mcqId === mcqId)) return prev;
      return [...prev, { mcqId, addedAt: new Date().toLocaleDateString(), noteText, folderName }];
    });
  };

  const removeBookmark = (mcqId: string) => {
    setBookmarks(prev => prev.filter(b => b.mcqId !== mcqId));
  };

  const isBookmarked = (mcqId: string) => {
    return bookmarks.some(b => b.mcqId === mcqId);
  };

  const addToMistakeBacklog = (mcqId: string) => {
    setMistakeBacklog(prev => prev.includes(mcqId) ? prev : [...prev, mcqId]);
  };

  const removeFromMistakeBacklog = (mcqId: string) => {
    setMistakeBacklog(prev => prev.filter(id => id !== mcqId));
  };

  const addCoins = (amount: number) => {
    setUserStreak(prev => ({ ...prev, totalCoins: prev.totalCoins + amount, xp: prev.xp + amount * 2 }));
  };

  const claimDailyStreak = () => {
    setUserStreak(prev => ({
      ...prev,
      currentStreak: prev.currentStreak + 1,
      totalCoins: prev.totalCoins + 50,
      xp: prev.xp + 100
    }));
  };

  const recordExamAttempt = (attempt: UserExamAttempt) => {
    setExamAttempts(prev => [attempt, ...prev]);
  };

  const updatePreparationPlan = (newPlan: PreparationPlan) => {
    setPreparationPlan(newPlan);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const startCustomPractice = (mcqs: MCQ[]) => {
    setActiveCustomPracticeMcqs(mcqs);
    setActiveTab('practice-set');
  };

  return (
    <AppContext.Provider value={{
      activeTab,
      setActiveTab,
      userRole,
      setUserRole,
      isDarkMode,
      setIsDarkMode,
      lang,
      setLang,
      bookmarks,
      addBookmark,
      removeBookmark,
      isBookmarked,
      mistakeBacklog,
      addToMistakeBacklog,
      removeFromMistakeBacklog,
      userStreak,
      addCoins,
      claimDailyStreak,
      examAttempts,
      recordExamAttempt,
      preparationPlan,
      updatePreparationPlan,
      notifications,
      markNotificationAsRead,
      activeCustomPracticeMcqs,
      startCustomPractice
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
