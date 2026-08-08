import type { MCQ, PastExamPaper, TopicStudyMaterial, CurrentAffairsItem, DiscussionComment } from '../types';

export const MOCK_MCQS: MCQ[] = [
  // MATH
  {
    id: 'm-101',
    subject: 'math',
    topic: 'বীজগণিত (Algebra)',
    subtopic: 'মান নির্ণয় (Value Determination)',
    questionBn: 'যদি x + 1/x = 3 হয়, তবে x³ + 1/x³ এর মান কত?',
    questionEn: 'If x + 1/x = 3, what is the value of x³ + 1/x³?',
    optionsBn: ['18', '27', '24', '36'],
    optionsEn: ['18', '27', '24', '36'],
    correctAnswer: 0,
    explanationBn: 'সূত্রের সাহায্যে: a³ + b³ = (a + b)³ - 3ab(a + b)।\nঅতএব x³ + 1/x³ = (x + 1/x)³ - 3(x)(1/x)(x + 1/x) = 3³ - 3(3) = 27 - 9 = 18।',
    explanationEn: 'Using formula: a³ + b³ = (a + b)³ - 3ab(a + b). Hence 3³ - 3(3) = 27 - 9 = 18.',
    shortcutTrickBn: '⚡ শর্টকাট: x + 1/x = k হলে, x³ + 1/x³ = k³ - 3k। এখানে k=3, সুতরাং 3³ - 3×3 = 18।',
    referenceBook: 'BCS Math Magic / 9-10 General Math Class 9',
    difficulty: 'medium',
    tags: ['Algebra', 'Formula', 'BCS-Prelim'],
    examCategory: 'bcs',
    yearTag: '44th BCS Prelims'
  },
  {
    id: 'm-102',
    subject: 'math',
    topic: 'শতকরা ও লাভ-ক্ষতি (Percentage & Profit-Loss)',
    subtopic: 'লাভ-ক্ষতি (Profit & Loss)',
    questionBn: 'একটি দ্রব্য ৫০০ টাকায় ক্রয় করে ১০% লাভে বিক্রি করা হলো। দ্রব্যটির বিক্রয়মূল্য কত?',
    questionEn: 'A product was bought for 500 BDT and sold at 10% profit. What is the selling price?',
    optionsBn: ['৫২০ টাকা', '৫৫০ টাকা', '৪৫০ টাকা', '৫৭৫ টাকা'],
    optionsEn: ['520 BDT', '550 BDT', '450 BDT', '575 BDT'],
    correctAnswer: 1,
    explanationBn: '১০% লাভ = ক্রয়মূল্যের (১০০+১০)% = ১১০%।\nবিক্রয়মূল্য = ৫০০ × (১১০ / ১০০) = ৫৫০ টাকা।',
    explanationEn: '10% profit means selling at 110% of cost price. SP = 500 * 1.10 = 550 BDT.',
    shortcutTrickBn: '⚡ শর্টকাট: ক্রয়মূল্য × ১.১০ = ৫০০ × ১.১০ = ৫৫০।',
    referenceBook: 'Khairul Math',
    difficulty: 'easy',
    tags: ['Profit-Loss', 'Percentage'],
    examCategory: 'bank',
    yearTag: 'Combined Bank Officer 2023'
  },
  {
    id: 'm-103',
    subject: 'math',
    topic: 'অনুপাত ও সমানুপাত (Ratio & Proportion)',
    subtopic: 'মিশ্রণ (Mixture)',
    questionBn: '৬০ লিটার মিশ্রণে এসিড ও পানির অনুপাত ২:১। ওই মিশ্রণে আর কত লিটার পানি মেশালে অনুপাত ১:২ হবে?',
    questionEn: 'In a 60L mixture, the ratio of acid to water is 2:1. How much water must be added to make the ratio 1:2?',
    optionsBn: ['৩০ লিটার', '৪০ লিটার', '৬০ লিটার', '২০ লিটার'],
    optionsEn: ['30 Liters', '40 Liters', '60 Liters', '20 Liters'],
    correctAnswer: 2,
    explanationBn: 'বর্তমান এসিড = ৬০ × (২/৩) = ৪০ লিটার, পানি = ২০ লিটার।\nনতুন মিশ্রণে এসিড ১ ভাগ = ৪০ লিটার। তাহলে পানি ২ ভাগ = ৮০ লিটার হতে হবে।\nনতুন পানি যোগ করতে হবে = ৮০ - ২০ = ৬০ লিটার।',
    explanationEn: 'Initial acid = 40L, water = 20L. In new 1:2 ratio, 1 part = 40L acid. So 2 parts water = 80L. Added water = 80 - 20 = 60L.',
    shortcutTrickBn: '⚡ শর্টকাট: যোগ করতে হবে = মোট পরিমাণ × (অনুপাতের পার্থক্য / ১ম অনুপাতের ছোট পদ) = ৬০ × (১/১) = ৬০ লিটার।',
    referenceBook: 'Shahin Math Digest',
    difficulty: 'hard',
    tags: ['Ratio', 'Mixture', 'BCS-Prelim'],
    examCategory: 'bcs',
    yearTag: '43rd BCS Prelims'
  },

  // ENGLISH
  {
    id: 'e-201',
    subject: 'english',
    topic: 'Grammar & Idioms',
    subtopic: 'Subject-Verb Agreement',
    questionBn: 'সঠিক বাক্যটি নির্বাচন করুন: "Neither of the boys ____ present yesterday."',
    questionEn: 'Select the correct option: "Neither of the boys ____ present yesterday."',
    optionsBn: ['was', 'were', 'are', 'have been'],
    optionsEn: ['was', 'were', 'are', 'have been'],
    correctAnswer: 0,
    explanationBn: '"Neither of + plural noun" থাকলে Verb সর্বদা Singular হয়। যেহেতু বাক্যটিতে "yesterday" আছে, তাই Past Tense Singular Verb "was" বসবে।',
    explanationEn: '"Neither of + plural noun" takes a singular verb. Since "yesterday" denotes past time, singular "was" is used.',
    shortcutTrickBn: '⚡ Rule: Neither of / Either of / Each of + Plural Noun + Singular Verb.',
    referenceBook: 'Master English by Jahangir Alam',
    difficulty: 'medium',
    tags: ['Grammar', 'Subject-Verb-Agreement', 'BCS'],
    examCategory: 'bcs',
    yearTag: '45th BCS Prelims'
  },
  {
    id: 'e-202',
    subject: 'english',
    topic: 'Vocabulary & Synonyms',
    subtopic: 'Synonym Identification',
    questionBn: '"EPHEMERAL" শব্দটির সমার্থক (Synonym) কোনটি?',
    questionEn: 'What is the Synonym of "EPHEMERAL"?',
    optionsBn: ['Permanent', 'Short-lived / Transient', 'Eternal', 'Substantial'],
    optionsEn: ['Permanent', 'Short-lived / Transient', 'Eternal', 'Substantial'],
    correctAnswer: 1,
    explanationBn: 'Ephemeral অর্থ ক্ষণস্থায়ী, স্বল্পস্থায়ী। এর Synonym হলো Short-lived, Transient বা Momentary।',
    explanationEn: 'Ephemeral means lasting for a very short time. Synonym: Short-lived, Transient.',
    shortcutTrickBn: '⚡ Root Trick: Ephemer = day, lasting only a day.',
    referenceBook: 'Barron 1100 Words',
    difficulty: 'hard',
    tags: ['Vocabulary', 'Synonym', 'Bank-Exam'],
    examCategory: 'bank',
    yearTag: 'Senior Officer Combined Bank'
  },

  // BANGLA
  {
    id: 'b-301',
    subject: 'bangla',
    topic: 'বাংলা ব্যাকরণ (Bangla Grammar)',
    subtopic: 'সমাস (Samas)',
    questionBn: '"স্মৃতিসৌধ" শব্দটির সঠিক ব্যাসবাক্য ও সমাস কোনটি?',
    questionEn: 'What is the correct Vyasvakya and Samas for "স্মৃতিসৌধ"?',
    optionsBn: ['স্মৃতির সৌধ - ষষ্ঠী তৎপুরুষ', 'স্মৃতি রক্ষার্থে সৌধ - মধ্যপদলোপী কর্মধারয়', 'স্মৃতি ও সৌধ - দ্বন্দ্ব সমাস', 'স্মৃতির উদ্দেশ্যে সৌধ - চতুর্থী তৎপুরুষ'],
    optionsEn: ['Smritir Saudha - Shasthi Tatpurush', 'Smriti Rokharrthe Saudha - Madhyapadlopi Karmadharay', 'Smriti o Saudha - Dvandva', 'Smritir Uddeshe - Chaturthi Tatpurush'],
    correctAnswer: 1,
    explanationBn: '"স্মৃতি রক্ষার্থে সৌধ = স্মৃতিসৌধ"। যে কর্মধারয় সমাসে ব্যাসবাক্যের মধ্যপদের লোপ হয় তাকে মধ্যপদলোপী কর্মধারয় সমাস বলে। (যেমন: পল মিশ্রিত অন্ন = পলান্ন)।',
    explanationEn: 'Smriti Rokharrthe Saudha = Smriti Saudha. Madhyapadlopi Karmadharay deletes middle explanatory word.',
    shortcutTrickBn: '⚡ ট্রিক: ব্যাসবাক্যে "রক্ষার্থে", "চিহ্নিত", "মিশ্রিত" পদ লুপ্ত হলে তা মধ্যপদলোপী কর্মধারয়।',
    referenceBook: 'নবম-দশম শ্রেণীর বাংলা ব্যাকরণ (মনির চৌধুরী)',
    difficulty: 'medium',
    tags: ['Samas', 'Bangla-Grammar', 'BCS'],
    examCategory: 'bcs',
    yearTag: '42nd BCS Prelims'
  },
  {
    id: 'b-302',
    subject: 'bangla',
    topic: 'বাংলা সাহিত্য (Bangla Literature)',
    subtopic: 'আধুনিক যুগ (Modern Age)',
    questionBn: 'বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস "durgeshnondini" কত সালে প্রকাশিত হয়?',
    questionEn: 'In which year was the first successful Bengali novel "Durgeshnondini" published?',
    optionsBn: ['১৮৬৫ সালে', '১৮৫২ সালে', '১৮৯১ সালে', '১৯০১ সালে'],
    optionsEn: ['1865', '1852', '1891', '1901'],
    correctAnswer: 0,
    explanationBn: 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়ের রচিত "দুর্গেশনন্দিনী" ১৮৬৫ সালে প্রকাশিত হয়। এটি বাংলা ভাষার প্রথম সার্থক উপন্যাস।',
    explanationEn: 'Bankim Chandra Chattopadhyay\'s "Durgeshnondini" was published in 1865.',
    shortcutTrickBn: '⚡ মনে রাখার ছন্দ: বঙ্কিম ১৮৬৫ তে দুর্গেশনন্দিনী লিখে বাংলা উপন্যাসের যাত্রা শুরু করেন।',
    referenceBook: 'বাংলা সাহিত্য পরিচয় - ড. সৌমিত্র শেখর',
    difficulty: 'easy',
    tags: ['Literature', 'Bankimchandra', 'BCS'],
    examCategory: 'bcs',
    yearTag: '41st BCS Prelims'
  },

  // GK
  {
    id: 'gk-401',
    subject: 'gk',
    topic: 'বাংলাদেশ বিষয়াবলী (Bangladesh Affairs)',
    subtopic: 'মুক্তিযুদ্ধ ও স্বাধীনতা (Liberation War)',
    questionBn: 'মুক্তিযুদ্ধকালে বাংলাদেশকে কয়টি সেক্টরে ভাগ করা হয়েছিল এবং ঢাকা কত নম্বর সেক্টরের অধীনে ছিল?',
    questionEn: 'How many sectors was Bangladesh divided into during the Liberation War, and which sector was Dhaka under?',
    optionsBn: ['১১টি সেক্টর, ২ নম্বর সেক্টর', '১০টি সেক্টর, ১ নম্বর সেক্টর', '১১টি সেক্টর, ৩ নম্বর সেক্টর', '৬টি সেক্টর, ২ নম্বর সেক্টর'],
    optionsEn: ['11 Sectors, Sector 2', '10 Sectors, Sector 1', '11 Sectors, Sector 3', '6 Sectors, Sector 2'],
    correctAnswer: 0,
    explanationBn: '১৯৭১ সালের স্বাধীনতা যুদ্ধে সমগ্র বাংলাদেশকে ১১টি সেক্টরে এবং ৬৪টি সাব-সেক্টরে ভাগ করা হয়। ঢাকা ২ নম্বর সেক্টরের অধীনে ছিল (কমান্ডার: মেজর খালেদ মোশাররফ ও মেজর এ.টি.এম হায়দার)।',
    explanationEn: 'Bangladesh was divided into 11 sectors. Dhaka was under Sector 2 commanded by Major Khaled Mosharraf.',
    shortcutTrickBn: '⚡ ট্রিক: ঢাকা রাজধানী, ২ নম্বর সেক্টরে ক্যাপিটাল অপারেশন ও ক্র্যাক প্লাটুন পরিচালিত হয়েছিল।',
    referenceBook: 'আজকের বিশ্ব / জয়কলি বিসিএস ডাইজেস্ট',
    difficulty: 'easy',
    tags: ['Liberation-War', 'Sector-2', 'BCS-Core'],
    examCategory: 'bcs',
    yearTag: '40th BCS Prelims'
  },
  {
    id: 'gk-402',
    subject: 'gk',
    topic: 'আন্তর্জাতিক বিষয়াবলী (International Affairs)',
    subtopic: 'আন্তর্জাতিক সংস্থা (International Organizations)',
    questionBn: 'জাতিসংঘের বর্তমান মহাসচিব অ্যান্টোনিও গুতেরেস কোন দেশের নাগরিক?',
    questionEn: 'Which country is UN Secretary-General António Guterres a citizen of?',
    optionsBn: ['পর্তুগাল', 'স্পেন', 'ব্রাজিল', 'ইতালি'],
    optionsEn: ['Portugal', 'Spain', 'Brazil', 'Italy'],
    correctAnswer: 0,
    explanationBn: 'অ্যান্টোনিও গুতেরেস জাতিসংঘের ৯ম মহাসচিব। তিনি পর্তুগালের প্রাক্তন প্রধানমন্ত্রী ছিলেন। ২০১৭ সালের ১ জানুয়ারি দায়িত্ব গ্রহণ করেন।',
    explanationEn: 'António Guterres is the 9th UN Secretary-General and former Prime Minister of Portugal.',
    shortcutTrickBn: '⚡ ট্রিক: গুতেরেস = পর্তুগাল (Guterres from Portugal).',
    referenceBook: 'Current Affairs Monthly',
    difficulty: 'medium',
    tags: ['UN', 'International', 'Current-GK'],
    examCategory: 'general',
    yearTag: 'NTRCA Exam 2023'
  },

  // ICT
  {
    id: 'ict-501',
    subject: 'ict',
    topic: 'কম্পিউটার নেটওয়ার্ক ও সাইবার নিরাপত্তা',
    subtopic: 'IP Address & Protocol',
    questionBn: 'IPv4 অ্যাড্রেসের দৈর্ঘ্য কত বিট?',
    questionEn: 'What is the length of an IPv4 address in bits?',
    optionsBn: ['৩২ বিট (32-bit)', '৬৪ বিট (64-bit)', '১২৮ বিট (128-bit)', '১৬ বিট (16-bit)'],
    optionsEn: ['32 bits', '64 bits', '128 bits', '16 bits'],
    correctAnswer: 0,
    explanationBn: 'IPv4 অ্যাড্রেস হলো ৩২ বিটের (৪ বাইট), যা ডটেড ডেসিমাল নোটেশনে লেখা হয় (যেমন: 192.168.1.1)। পক্ষান্তরে IPv6 অ্যাড্রেস ১২৮ বিটের।',
    explanationEn: 'IPv4 address is 32 bits (4 bytes). IPv6 is 128 bits.',
    shortcutTrickBn: '⚡ ট্রিক: IPv4 = 32 bits | IPv6 = 128 bits (4 গুণ বেশি)।',
    referenceBook: 'ICT for BCS Prelims (Mahbubur Rahman)',
    difficulty: 'easy',
    tags: ['ICT', 'IPv4', 'Networking'],
    examCategory: 'bcs',
    yearTag: '44th BCS Prelims'
  },

  // SCIENCE
  {
    id: 'sci-601',
    subject: 'science',
    topic: 'সাধারণ বিজ্ঞান (General Science)',
    subtopic: 'পদার্থবিজ্ঞান (Physics)',
    questionBn: 'সূর্যের আলো থেকে আমরা কোন ভিটামিন পাই?',
    questionEn: 'Which vitamin do we synthesize from sunlight?',
    optionsBn: ['ভিটামিন ডি (Vitamin D)', 'ভিটামিন সি (Vitamin C)', 'ভিটামিন এ (Vitamin A)', 'ভিটামিন কে (Vitamin K)'],
    optionsEn: ['Vitamin D', 'Vitamin C', 'Vitamin A', 'Vitamin K'],
    correctAnswer: 0,
    explanationBn: 'সূর্যের আলট্রাভায়োলেট (UVB) রশি মানুষের ত্বকে 7-dehydrocholesterol কে ভিটামিন D3 তে রূপান্তরিত করে।',
    explanationEn: 'Ultraviolet-B rays convert skin cholesterol derivative into Vitamin D3.',
    shortcutTrickBn: '⚡ Sun = D (Sunshine Vitamin).',
    referenceBook: 'BCS Everyday Science Guide',
    difficulty: 'easy',
    tags: ['Science', 'Vitamins', 'Primary-Exam'],
    examCategory: 'primary',
    yearTag: 'Primary Assistant Teacher 2022'
  }
];

export const MOCK_PAST_EXAMS: PastExamPaper[] = [
  {
    id: 'bcs-45',
    titleBn: '৪৫তম বিসিএস প্রিলিমিনারি পরীক্ষা ২০২৩',
    titleEn: '45th BCS Preliminary Examination 2023',
    category: 'bcs',
    year: 2023,
    totalQuestions: 200,
    timeMinutes: 120,
    negativeMarking: 0.50,
    mcqs: MOCK_MCQS.filter(q => q.examCategory === 'bcs' || q.subject === 'math')
  },
  {
    id: 'bank-combined-2023',
    titleBn: 'কম্বাইন্ড ৮ ব্যাংক সিনিয়র অফিসার ২০২৩',
    titleEn: 'Combined 8 Bank Senior Officer 2023',
    category: 'bank',
    year: 2023,
    totalQuestions: 100,
    timeMinutes: 60,
    negativeMarking: 0.25,
    mcqs: MOCK_MCQS.filter(q => q.subject === 'math' || q.subject === 'english')
  },
  {
    id: 'primary-2022',
    titleBn: 'প্রাথমিক সহকারী শিক্ষক নিয়োগ পরীক্ষা ২০২২',
    titleEn: 'Primary Assistant Teacher Recruitment 2022',
    category: 'primary',
    year: 2022,
    totalQuestions: 80,
    timeMinutes: 60,
    negativeMarking: 0.25,
    mcqs: MOCK_MCQS.filter(q => q.subject === 'gk' || q.subject === 'science' || q.subject === 'bangla')
  }
];

export const MOCK_TOPIC_MATERIALS: TopicStudyMaterial[] = [
  {
    id: 'top-math-1',
    subject: 'math',
    topicNameBn: 'বীজগণিত ও সমীকরণ (Algebra & Equations)',
    topicNameEn: 'Algebra & Equations',
    iconName: 'Calculator',
    overviewBn: 'বিসিএস ও ব্যাংক পরীক্ষায় বীজগণিত অংশ থেকে ৪-৬টি প্রশ্ন নিশ্চিত আসে। সূত্রের মান বসানো ও শর্টকাট জানা থাকলে ১০ সেকেন্ডে উত্তর দেওয়া সম্ভব।',
    theoryContentBn: `
### মূল বীজগণিতীয় সূত্রাবলি:
1. **(a + b)²** = a² + 2ab + b² = (a - b)² + 4ab
2. **(a - b)²** = a² - 2ab + b² = (a + b)² - 4ab
3. **a² - b²** = (a + b)(a - b)
4. **a³ + b³** = (a + b)(a² - ab + b²) = (a + b)³ - 3ab(a + b)
5. **a³ - b³** = (a - b)(a² + ab + b²) = (a - b)³ + 3ab(a - b)
    `,
    formulasAndShortcutsBn: [
      'x + 1/x = a হলে, x² + 1/x² = a² - 2',
      'x - 1/x = a হলে, x² + 1/x² = a² + 2',
      'x + 1/x = a হলে, x³ + 1/x³ = a³ - 3a',
      'দ্বিঘাত সমীকরণ ax² + bx + c = 0 এর মূলদ্বয়: x = (-b ± √(b² - 4ac)) / 2a'
    ],
    keyExamPointsBn: [
      'বিসিএস প্রিলিতে মান নির্ণয় ও সূচক-লগারিদম থেকে প্রশ্ন স্থায়ী।',
      'কম্বাইন্ড ব্যাংক পরীক্ষায় Algebra Word Problems বেশি আসে।'
    ],
    sampleQuestionsCount: 45
  },
  {
    id: 'top-eng-1',
    subject: 'english',
    topicNameBn: 'Grammar & Usage (Right Forms of Verbs)',
    topicNameEn: 'Right Forms of Verbs & Tense',
    iconName: 'BookOpen',
    overviewBn: 'English Grammar section tests core rules of Subject-Verb agreement, Conditionals, Causative verbs, and Prepositions.',
    theoryContentBn: `
### Top Golden Grammar Rules:
1. **No sooner had ... than / Scarcely had ... when / Hardley had ... when**
   * Structure: No sooner had + Subject + V3 ... than + Subject + V2 (Past Indefinite).
2. **As if / As though**
   * Present Tense + as if / as though + Past Indefinite (were for to be verb).
   * Example: He speaks as if he *were* mad.
3. **Lest**
   * Structure: Subject + V1 ... lest + Subject + should/might + V1.
    `,
    formulasAndShortcutsBn: [
      'Lest এর পর সর্বদা Should অথবা Might বসে (Never use Not after Lest).',
      'Look forward to / With a view to / Mind / Worth + Verb-ing',
      'It is high time / It is time + Subject + Past Tense (V2)'
    ],
    keyExamPointsBn: [
      'BCS Prelims contains 20 English Grammar & 15 Literature questions.',
      'Bank Officer exams focus heavily on Error Identification & Sentence Correction.'
    ],
    sampleQuestionsCount: 60
  },
  {
    id: 'top-gk-1',
    subject: 'gk',
    topicNameBn: 'বাংলাদেশের সংবিধান ও মুক্তিযুদ্ধ (Constitution & War)',
    topicNameEn: 'Constitution of Bangladesh & Liberation War',
    iconName: 'Flag',
    overviewBn: 'বাংলাদেশ বিষয়াবলীর সবচেয়ে গুরুত্বপূর্ণ অংশ। সংবিধানের অনুচ্ছেদ ও মুক্তিযুদ্ধের ১১টি সেক্টর থেকে বিসিএসে ৮-১০টি প্রশ্ন থাকে।',
    theoryContentBn: `
### সংবিধানের মূল তথ্য:
- গণপরিষদে গৃহীত: ৪ নভেম্বর ১৯৭২ (সংবিধান দিবস)।
- কার্যকর: ১৬ ডিসেম্বর ১৯৭২।
- মোট অনুচ্ছেদ: ১৫৩টি, ভাগ: ১১টি, তফসিল: ৭টি।

### মুক্তিযুদ্ধের গুরুত্বপূর্ণ সেক্টর:
- **সেক্টর ১**: চট্টগ্রাম, পার্বত্য চট্টগ্রাম ও ফেনী নদী পর্যন্ত।
- **সেক্টর ২**: ঢাকা, কুমিল্লা, ফরিদপুর ও নোয়াখালীর অংশ (মেজর খালেদ মোশাররফ)।
- **সেক্টর ১০**: নৌ সেক্টর (কোনো নিয়মিত কমান্ডার ছিল না)।
    `,
    formulasAndShortcutsBn: [
      'সংবিধানের মৌলিক অধিকার: অনুচ্ছেদ ২৬ থেকে ৪৪ (মোট ১৯টি)।',
      'জরুরি অবস্থা ঘোষণার অনুচ্ছেদ: ১৪১ ক, ১৪১ খ, ১৪১ গ।',
      'আদালতের রীট (Writ) বিচার: অনুচ্ছেদ ১০২।'
    ],
    keyExamPointsBn: [
      'বঙ্গবন্ধুর ঐতিহাসিক ৭ই মার্চের ভাষণ সংবিধানের ৫ম তফসিলে অন্তর্ভুক্ত।',
      'সংবিধানের মূলনীতি ৪টি: জাতীয়তাবাদ, সমাজতন্ত্র, গণতন্ত্র ও ধর্মনিরপেক্ষতা।'
    ],
    sampleQuestionsCount: 120
  }
];

export const MOCK_CURRENT_AFFAIRS: CurrentAffairsItem[] = [
  {
    id: 'ca-2026-08',
    date: '০৮ আগস্ট ২০২৬',
    titleBn: 'জাতীয় ও আন্তর্জাতিক অর্থনৈতিক বুলেটিন আগস্ট ২০২৬',
    category: 'economy',
    summaryBn: 'বাংলাদেশ ব্যাংক প্রকাশিত তথ্য অনুযায়ী দেশের বৈদেশিক মুদ্রার রিজার্ভ বৃদ্ধি পেয়ে ২৫ বিলিয়ন ডলার স্পর্শ করেছে। পাশাপাশি তথ্যপ্রযুক্তি খাতের রপ্তানি আয়ে অভাবনীয় প্রবৃদ্ধি দেখা গেছে।',
    bulletPointsBn: [
      'বাংলাদেশ ব্যাংকের রিজার্ভ বর্তমানে ২৫.২ বিলিয়ন মার্কিন ডলার।',
      'রপ্তানি উন্নয়ন ব্যুরোর (EPB) হিসাবে ফ্রিল্যান্সিং ও সফটওয়্যার খাতে বার্ষিক আয় ১.৮ বিলিয়ন ডলার অতিক্রম করেছে।',
      'এশীয় উন্নয়ন ব্যাংক (ADB) বাংলাদেশের জন্য ৫২২ মিলিয়ন ডলারের নতুন ঋণ অনুমোদন করেছে।'
    ],
    miniQuiz: [
      {
        id: 'ca-q1',
        subject: 'gk',
        topic: 'সাম্প্রতিক অর্থনীতি',
        questionBn: 'সাম্প্রতিক তথ্য অনুযায়ী এশীয় উন্নয়ন ব্যাংক (ADB) বাংলাদেশের জন্য কত মিলিয়ন ডলার ঋণ অনুমোদন করেছে?',
        questionEn: 'How much loan did ADB recently approve for Bangladesh?',
        optionsBn: ['৫২২ মিলিয়ন ডলার', '৪০০ মিলিয়ন ডলার', '৬৫০ মিলিয়ন ডলার', '৩০০ মিলিয়ন ডলার'],
        optionsEn: ['522 Million USD', '400 Million USD', '650 Million USD', '300 Million USD'],
        correctAnswer: 0,
        explanationBn: 'এশীয় উন্নয়ন ব্যাংক (ADB) টেকসই উন্নয়ন প্রকল্পের জন্য ৫২২ মিলিয়ন ডলার ঋণ অনুমোদন করেছে।',
        explanationEn: 'ADB approved 522M USD loan for sustainable development.',
        difficulty: 'easy',
        tags: ['CurrentAffairs', 'ADB']
      }
    ]
  },
  {
    id: 'ca-2026-07',
    date: '০১ আগস্ট ২০২৬',
    titleBn: 'প্যারিস অলিম্পিক ও আন্তর্জাতিক সামিট হাইলাইটস',
    category: 'international',
    summaryBn: 'আন্তর্জাতিক ক্ষেত্রে জলবায়ু পরিবর্তন রোধে নতুন বিশ্ব চুক্তি স্বাক্ষরিত হয়েছে এবং বৈশ্বিক প্রযুক্তি সম্মেলনে কৃত্রিম বুদ্ধিমত্তা (AI) নিয়ন্ত্রণ সংক্রান্ত নতুন গাইডলাইন প্রকাশ করা হয়েছে।',
    bulletPointsBn: [
      'জাতিসংঘের গ্লোবাল এআই গভর্নেন্স ফ্রেমওয়ার্ক আনুষ্ঠানিকভাবে গৃহীত।',
      'ব্রিকস (BRICS) ব্লকে নতুন তিনটি দেশের সদস্যপদ কার্যকর।'
    ],
    miniQuiz: []
  }
];

export const MOCK_DISCUSSION_THREADS: DiscussionComment[] = [
  {
    id: 'comm-1',
    mcqId: 'm-101',
    userName: 'আব্দুল্লাহ আল মামুন (BCS Cadre Aspirant)',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    isMentor: true,
    text: 'এই অংকটি করার সবচেয়ে দ্রুত পদ্ধতি হলো k³ - 3k শর্টকাট ফর্মুলা। তবে মাইনাস থাকলে (x - 1/x = 3) উত্তর হতো k³ + 3k = 27 + 9 = 36। চিহ্ন খেয়াল রাখা জরুরি!',
    upvotes: 42,
    createdAt: '২ ঘণ্টা আগে',
    replies: [
      {
        id: 'comm-1-1',
        mcqId: 'm-101',
        userName: 'তানজিলা রহমান',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
        isMentor: false,
        text: 'ধন্যবাদ স্যার! প্লাস আর মাইনাসের বিভ্রান্তি দূর হলো।',
        upvotes: 12,
        createdAt: '১ ঘণ্টা আগে'
      }
    ]
  },
  {
    id: 'comm-2',
    mcqId: 'gk-401',
    userName: 'ড. রফিকুল ইসলাম (সিনিয়র মেন্টর)',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    isMentor: true,
    text: '২ নম্বর সেক্টর নিয়ে আরেকটি বহুনির্বাচনী প্রশ্ন আসে: "ক্র্যাক প্লাটুন কোন সেক্টরের অধীনে ছিল?" উত্তর: ২ নম্বর সেক্টর।',
    upvotes: 89,
    createdAt: '১ দিন আগে'
  }
];
