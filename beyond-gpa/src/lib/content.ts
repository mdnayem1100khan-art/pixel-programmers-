export type Problem = {
  id: string;
  number: string;
  title: string;
  description: string;
  body: string;
};

export const problems: Problem[] = [
  {
    id: "attention",
    number: "01",
    title: "মনোযোগ হারানো শিক্ষা",
    description: "ক্লাসে বসে আছি, কিন্তু মন অন্যখানে।",
    body: "ঘণ্টার পর ঘণ্টা আমরা ক্লাসে বসে থাকি — কিন্তু সত্যিকারের মনোযোগ থাকে না। স্ক্রিন, মুখস্থ, পরীক্ষার চাপ — শিক্ষাকে আগ্রহের জায়গা থেকে দায়িত্বে পরিণত করেছে।",
  },
  {
    id: "disconnection",
    number: "02",
    title: "ক্লাসরুম থেকে বিচ্ছিন্নতা",
    description: "যা শিখি, তা জীবনে কোথাও কাজে আসে না।",
    body: "পাঠ্যবইয়ের পাতা আর আমাদের চারপাশের পৃথিবীর মধ্যে এক বিশাল দূরত্ব তৈরি হয়েছে। শেখার সাথে অনুভূতির সংযোগ ছিন্ন হয়ে গেলে শিক্ষা শুধু একটা পরীক্ষার নাম হয়ে যায়।",
  },
  {
    id: "unprepared",
    number: "03",
    title: "বাস্তব জীবনের জন্য অপ্রস্তুতি",
    description: "ডিগ্রি আছে, কিন্তু দক্ষতা নেই।",
    body: "চাকরির বাজারে গিয়ে আমরা বুঝি — সার্টিফিকেট আর বাস্তব দক্ষতার মাঝে যে ফাঁক, সেটা কেউ আমাদের শেখায়নি। যোগাযোগ, সমস্যা সমাধান, নেতৃত্ব — এগুলো আমাদের পাঠ্যক্রমে নেই।",
  },
  {
    id: "future-tech",
    number: "04",
    title: "ভবিষ্যৎ প্রযুক্তি সম্পর্কে অজ্ঞতা",
    description: "AI আসছে। আমরা এখনও মুখস্থ করছি।",
    body: "পৃথিবী এক প্রজন্মে যত পরিবর্তন দেখেছে, তত পরিবর্তন এক দশকে দেখবে। কিন্তু আমাদের শিক্ষাব্যবস্থা এখনও সেই প্রযুক্তি নিয়ে কথা বলতে শেখায় না, যেটা আমাদের ভবিষ্যৎ গড়বে।",
  },
  {
    id: "money",
    number: "05",
    title: "মানি ম্যানেজমেন্ট ও উদ্যোক্তা জ্ঞানের অভাব",
    description: "টাকা চিনতে শেখা — কেউ শেখায়নি।",
    body: "আমরা শিখি লাভ-ক্ষতির অংক, কিন্তু শিখি না কীভাবে নিজের আয় তৈরি করতে হয়। উদ্যোক্তা মানসিকতা, বিনিয়োগ, ঝুঁকি বোঝা — এগুলো প্রতিটি শিক্ষার্থীর প্রয়োজন।",
  },
];

export type Solution = {
  id: string;
  title: string;
  english: string;
  description: string;
  icon: string;
};

export const solutions: Solution[] = [
  {
    id: "cv",
    title: "Smart CV Builder",
    english: "CV Builder",
    description: "তোমার গল্পকে এমনভাবে সাজাও যেন প্রথম দৃষ্টিতেই আলাদা হয়।",
    icon: "FileText",
  },
  {
    id: "interview",
    title: "Interview Practice",
    english: "Interview Lab",
    description: "AI ইন্টারভিউয়ারের সাথে নিজেকে প্রস্তুত করো, যেকোনো সময়।",
    icon: "Mic",
  },
  {
    id: "focus",
    title: "Focus Training System",
    english: "Deep Work",
    description: "মনোযোগকে আবার অভ্যাসে পরিণত করো — বৈজ্ঞানিকভাবে।",
    icon: "Target",
  },
  {
    id: "ai",
    title: "AI Learning Hub",
    english: "AI Hub",
    description: "ভবিষ্যতের প্রযুক্তি, এখনই শেখো — তোমার নিজের ভাষায়।",
    icon: "Sparkles",
  },
  {
    id: "finance",
    title: "Financial Literacy Lab",
    english: "Money Lab",
    description: "আয়, সঞ্চয়, বিনিয়োগ — পাঠ্যবইয়ের বাইরের জীবনদর্শন।",
    icon: "TrendingUp",
  },
  {
    id: "entrepreneur",
    title: "Entrepreneurship Space",
    english: "Founder Space",
    description: "আইডিয়া থেকে উদ্যোগ — এক প্রজন্মের নতুন পথ।",
    icon: "Rocket",
  },
];
