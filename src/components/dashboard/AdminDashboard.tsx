import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  Users, 
  Database, 
  Activity, 
  CreditCard, 
  Server, 
  FileSpreadsheet, 
  Lock, 
  Terminal, 
  Plus, 
  ChevronRight
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { isDarkMode, setActiveTab } = useApp();

  const adminModules = [
    {
      id: 'admin-cms' as const,
      num: '১',
      titleBn: 'কন্টেন্ট প্যানেল (Admin CMS)',
      descBn: 'নতুন প্রশ্ন এন্ট্রি, LaTeX ফর্মুলা ভিউয়ার ও এডিটর',
      icon: Plus,
      color: 'from-indigo-600 to-purple-600',
      badge: 'MCQ Authoring'
    },
    {
      id: 'backend-architecture' as const,
      num: '২',
      titleBn: 'বাল্ক কোশ্চেন আপলোড Engine',
      descBn: 'CSV বা Excel ফাইলের মাধ্যমে একসাথে হাজার হাজার প্রশ্ন ইনসার্ট',
      icon: FileSpreadsheet,
      color: 'from-emerald-600 to-teal-600',
      badge: 'Bulk CSV Importer'
    },
    {
      id: 'backend-architecture' as const,
      num: '৩',
      titleBn: 'Redis Leaderboard & Evaluator',
      descBn: 'Redis Sorted Sets (ZSET) ভিত্তিক সাব-মিলিসেকেন্ড র্যাঙ্কিং',
      icon: Activity,
      color: 'from-blue-600 to-indigo-600',
      badge: 'Sub-5ms Query'
    },
    {
      id: 'pricing-plans' as const,
      num: '৪',
      titleBn: 'পেমেন্ট ও সাবস্ক্রিপশন',
      descBn: 'bKash, Nagad, SSLCommerz পেমেন্ট এপিআই ও কুপন ম্যানেজার',
      icon: CreditCard,
      color: 'from-purple-600 to-pink-600',
      badge: 'Multi-Gateway API'
    },
    {
      id: 'backend-architecture' as const,
      num: '৫',
      titleBn: 'সিকিউরিটি & ডিভাইস লিমিটিং (RBAC)',
      descBn: 'সিঙ্গেল একটিভ ডিভাইস সেসন ও রোল-বেসড এক্সেস কন্ট্রোল',
      icon: Lock,
      color: 'from-rose-600 to-pink-600',
      badge: 'RBAC Enforcement'
    },
    {
      id: 'backend-architecture' as const,
      num: '৬',
      titleBn: 'BullMQ Queue & System Telemetry',
      descBn: 'অ্যাসিঙ্ক্রোনাস নোটিফিকেশন কিউ ও অডিট লগিং স্ট্রিম',
      icon: Terminal,
      color: 'from-amber-500 to-orange-600',
      badge: 'System Audit'
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Executive Admin Hero Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl border relative overflow-hidden ${
        isDarkMode 
          ? 'bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-indigo-800/40 text-slate-100' 
          : 'bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 text-white shadow-xl'
      }`}>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            <ShieldCheck className="w-4 h-4 text-emerald-400" /> এডমিন ও কন্টেন্ট ক্রিয়েটর কন্ট্রোল প্যানেল (Admin Portal)
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            মেধাকুঞ্জ সিস্টেম এডমিনিস্ট্রেশন & ডাটাবেস পোর্টাল
          </h1>
          <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed max-w-2xl">
            প্ল্যাটফর্মের সকল প্রশ্ন ব্যাংক, বাল্ক ইমপোর্ট ইঞ্জিন, Redis লিডারবোর্ড, bKash পেমেন্ট গেটওয়ে, RBAC ডিভাইস সেসন এবং সিস্টেম সিকিউরিটি মনিটর করুন।
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('admin-cms')}
              className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/30 transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> নতুন প্রশ্ন এন্ট্রি করুন
            </button>
            <button
              onClick={() => setActiveTab('backend-architecture')}
              className="px-6 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs border border-slate-700 transition flex items-center gap-2"
            >
              <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> বাল্ক CSV ইমপোর্ট করুন
            </button>
          </div>
        </div>
      </div>

      {/* Admin Executive Stat Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>মোট নিবন্ধিত পরীক্ষার্থী</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-indigo-400">৫২,৪৮০ জন</p>
          <span className="text-[10px] text-emerald-400 font-semibold">+১,৪২০ জন এই সপ্তাহে</span>
        </div>

        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>প্রশ্ন ব্যাংক সাইজ</span>
            <Database className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-emerald-400">১৪,৮৫০ টি</p>
          <span className="text-[10px] text-slate-500">৬টি বিষয়ে ট্যাগকৃত</span>
        </div>

        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>দৈনিক একটিভ সেশন</span>
            <Activity className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-black text-amber-400">৮,৪২০ টি</p>
          <span className="text-[10px] text-slate-500">Peak concurrences</span>
        </div>

        <div className={`p-5 rounded-3xl border ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-2">
            <span>চলতি মাসের রাজস্ব (Revenue)</span>
            <CreditCard className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-black text-purple-400">৳৪,৮৫,০০০</p>
          <span className="text-[10px] text-slate-500">bKash/Nagad Verified</span>
        </div>

      </div>

      {/* Infrastructure Telemetry Row */}
      <div className={`p-6 rounded-3xl border space-y-4 ${
        isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Server className="w-4 h-4 text-indigo-400" /> সিস্টেম ইনফ্রাস্ট্রাকচার স্ট্যাটাস (Server Telemetry)
          </h3>
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            ● 99.99% Uptime
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold">
          <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700">
            <span className="text-slate-400 block font-normal">PostgreSQL Engine</span>
            <span className="text-emerald-400 text-sm">24 Active Connections</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700">
            <span className="text-slate-400 block font-normal">Redis Sorted Sets</span>
            <span className="text-indigo-400 text-sm">142.5 MB Memory</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700">
            <span className="text-slate-400 block font-normal">BullMQ Worker</span>
            <span className="text-purple-400 text-sm">1,420 Jobs Completed</span>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700">
            <span className="text-slate-400 block font-normal">WAF Rate Limiter</span>
            <span className="text-amber-400 text-sm">0 DDoS Blocked</span>
          </div>
        </div>
      </div>

      {/* Admin Modules Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-400" /> অ্যাডমিনিস্ট্রেটিভ টুলস ও সার্ভিসেস (Admin Controls)
          </h2>
          <span className="text-xs text-indigo-400 font-medium">RBAC Admin Access</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminModules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <div
                key={idx}
                onClick={() => setActiveTab(mod.id)}
                className={`p-6 rounded-3xl border cursor-pointer transition group flex flex-col justify-between space-y-4 hover:scale-[1.02] ${
                  isDarkMode 
                    ? 'bg-slate-900/80 border-slate-800 hover:border-indigo-500/50 hover:shadow-xl' 
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${mod.color} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {mod.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-indigo-400 transition">
                      {mod.titleBn}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {mod.descBn}
                    </p>
                  </div>
                </div>

                <div className="flex items-center text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition">
                  <span>প্যানেল পরিচালনা করুন</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
