# 🎓 MedhaKunj (মেধাকুঞ্জ) - High-Performance Job Preparation Platform

**MedhaKunj (মেধাকুঞ্জ)** is a scalable, high-performance job preparation platform designed for competitive candidate examinations in Bangladesh (BCS Prelims, Combined Bank Officer, Primary Assistant Teacher, NTRCA, Govt & Corporate exams).

---

## 🌟 Key Features Across 6 Core Modules

### 1. 📖 Study Core (লার্নিং ও প্রিপারেশন)
- Subject-wise breakdown (Math, English, Bangla, GK, ICT, Science) with formulas & shortcuts.
- Smart MCQ Bank with step-by-step detailed explanations, reference book citations, and shortcut rules.
- Custom Practice Set builder with adjustable question counts (5, 10, 20, 50) and difficulty levels.
- Tagged solutions for previous year BCS (45th-35th), Combined Bank Officer, and Primary Teacher exams.
- Daily Current Affairs bulletin timeline with mini-quiz launcher.

### 2. ⏱️ Testing Engine (মক টেস্ট ও এক্সাম ইঞ্জিন)
- Scheduled nationwide Live Model Tests with live countdown timers and candidate counters.
- Exam interface with anti-tamper server countdown, negative marking, review matrix, auto-pause/resume, and auto-submit.
- Computerized Adaptive Testing (**CAT Engine**) dynamically adjusting question difficulty based on accuracy streak and ability estimate ($\theta$).

### 3. 🧠 Analytics & AI Tutor (এআই ও পারফরম্যান্স অ্যানালিটিক্স)
- Graphical performance dashboard tracking subject-wise accuracy progress.
- **AI Weakness Tracker** diagnosing high error-rate chapters and generating 1-click revision packs.
- All-Bangladesh dynamic percentile rank calculator (#342 out of 50,000+ candidates).

### 4. 📝 Personalization & Dashboard
- Bookmarks with editable personal Markdown study notes.
- Custom Target Exam Planner generating daily micro-goal checklists based on target exam date.
- Mistake Backlog Queue (Error Notebook) collecting all past wrong answers for targeted retry.

### 5. ⚔️ Community & Gamification
- Daily Login Streak counter, level XP bar, badges, and Prep Coins store.
- Question-level Q&A discussion forum with upvotes and mentor answers.
- 1-on-1 Real-time Live Quiz Battle Duel against AI or friends.

### 6. 🛡️ Monetization & Backend Control Center
- Freemium subscription plans with checkout modal preview.
- Admin CMS Portal for manual question authoring and bulk CSV/JSON question import engine.
- Redis Sorted Sets dynamic leaderboard engine (<5ms query speed).
- Single device active session enforcement (RBAC) and system audit telemetry.

---

## 🚀 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS v4, Lucide Icons, Canvas Confetti
- **Backend Architecture**: Node.js / Express, Prisma ORM, PostgreSQL, Redis (ZSET Leaderboard), BullMQ Worker Queue
- **Gateways**: bKash Tokenized Checkout API, Nagad Direct API, SSLCommerz

---

## 🛠️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/coderarifbd/education.git
   cd education
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

© 2026 MedhaKunj (মেধাকুঞ্জ) Job Prep Engine. All Rights Reserved.
