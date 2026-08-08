export type SubjectType = 'math' | 'english' | 'gk' | 'bangla' | 'ict' | 'science';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export interface MCQ {
  id: string;
  subject: SubjectType;
  topic: string;
  subtopic?: string;
  questionBn: string;
  questionEn: string;
  optionsBn: string[];
  optionsEn: string[];
  correctAnswer: number; // 0-indexed
  explanationBn: string;
  explanationEn: string;
  shortcutTrickBn?: string;
  referenceBook?: string;
  difficulty: DifficultyLevel;
  tags: string[];
  examCategory?: 'bcs' | 'bank' | 'primary' | 'ntrca' | 'general';
  yearTag?: string;
}

export interface PastExamPaper {
  id: string;
  titleBn: string;
  titleEn: string;
  category: 'bcs' | 'bank' | 'primary' | 'ntrca' | 'corporate';
  year: number;
  totalQuestions: number;
  timeMinutes: number;
  negativeMarking: number;
  mcqs: MCQ[];
}

export interface TopicStudyMaterial {
  id: string;
  subject: SubjectType;
  topicNameBn: string;
  topicNameEn: string;
  iconName: string;
  overviewBn: string;
  theoryContentBn: string;
  formulasAndShortcutsBn: string[];
  keyExamPointsBn: string[];
  sampleQuestionsCount: number;
}

export interface CurrentAffairsItem {
  id: string;
  date: string;
  titleBn: string;
  category: 'national' | 'international' | 'economy' | 'sports' | 'awards';
  summaryBn: string;
  bulletPointsBn: string[];
  miniQuiz: MCQ[];
}

export interface UserExamAttempt {
  id: string;
  examTitle: string;
  date: string;
  score: number;
  totalMarks: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  negativeMarksDeducted: number;
  timeSpentSeconds: number;
  percentileRank: number;
  allBangladeshRank: number;
  subjectWiseScores: Record<SubjectType, { correct: number; total: number; accuracy: number }>;
}

export interface BookmarkNote {
  mcqId: string;
  addedAt: string;
  noteText: string;
  folderName: string;
}

export interface PreparationPlan {
  targetExam: 'bcs' | 'bank' | 'primary' | 'ntrca';
  targetExamDate: string;
  dailyGoalMcq: number;
  dailyStudyHours: number;
  weakTopicsFocus: string[];
  schedule: {
    day: string;
    subject: SubjectType;
    topic: string;
    targetQuestions: number;
    completed: boolean;
  }[];
}

export interface UserStreak {
  currentStreak: number;
  longestStreak: number;
  totalCoins: number;
  level: number;
  xp: number;
  lastLoginDate: string;
  unlockedBadges: string[];
}

export interface DiscussionComment {
  id: string;
  mcqId: string;
  userName: string;
  userAvatar: string;
  isMentor: boolean;
  text: string;
  upvotes: number;
  createdAt: string;
  replies?: DiscussionComment[];
}

export interface NotificationItem {
  id: string;
  titleBn: string;
  messageBn: string;
  timestamp: string;
  read: boolean;
  type: 'exam' | 'affairs' | 'streak' | 'system';
}

export type ActiveTab = 
  | 'dashboard'
  | 'study-topics'
  | 'mcq-bank'
  | 'practice-set'
  | 'previous-years'
  | 'current-affairs'
  | 'live-mock-test'
  | 'cat-adaptive'
  | 'ai-analytics'
  | 'weakness-tracker'
  | 'bangladesh-ranking'
  | 'bookmarks-notes'
  | 'exam-planner'
  | 'mistake-backlog'
  | 'daily-streak'
  | 'quiz-battle'
  | 'pricing-plans'
  | 'admin-cms'
  | 'backend-architecture';
