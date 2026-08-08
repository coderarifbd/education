import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { redisLeaderboardService } from '../../backend/services/redisLeaderboardService';
import type { LeaderboardEntry } from '../../backend/services/redisLeaderboardService';
import { bulkUploadService } from '../../backend/services/bulkUploadService';
import type { BulkUploadResult } from '../../backend/services/bulkUploadService';
import { paymentGatewayService } from '../../backend/services/paymentGatewayService';
import type { PaymentInitResponse } from '../../backend/services/paymentGatewayService';
import { notificationQueueService } from '../../backend/services/notificationQueueService';
import { authSecurityMiddleware } from '../../backend/middleware/authAndSecurityMiddleware';
import { 
  Database, 
  Server, 
  CreditCard, 
  BellRing, 
  Lock, 
  Activity, 
  RefreshCw, 
  Terminal
} from 'lucide-react';

export const BackendControlCenter: React.FC = () => {
  const { isDarkMode } = useApp();

  const [activeSection, setActiveSection] = useState<'auth' | 'question-db' | 'redis' | 'payments' | 'queue' | 'telemetry'>('redis');

  // Device Limiting State
  const [deviceLogs, setDeviceLogs] = useState<string[]>([
    ' [AUTH] User ID: usr-9042 logged in from Device A (Chrome/Windows). Session token generated.',
    ' [SECURITY] User ID: usr-9042 logged in from Device B (Android App). Previous session token invalidated in Redis.'
  ]);

  // Redis Bench state
  const [redisLeaderboard, setRedisLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isBenchmarking, setIsBenchmarking] = useState(false);

  // Bulk Upload state
  const [bulkResult, setBulkResult] = useState<BulkUploadResult | null>(null);

  // Payment state
  const [promoCodeInput, setPromoCodeInput] = useState('BCS2026');
  const [paymentResult, setPaymentResult] = useState<PaymentInitResponse | null>(null);

  // Notification Queue state
  const [notificationLog, setNotificationLog] = useState<string[]>([
    ' [BullMQ] Job #job-bullmq-101 (SMS Mass Alert) queued for 15,000 BCS candidates.',
    ' [BullMQ] Worker #3 completed job #job-bullmq-101 in 420ms.'
  ]);

  const runRedisBenchmark = async () => {
    setIsBenchmarking(true);
    await new Promise(r => setTimeout(r, 600));
    const rankings = await redisLeaderboardService.getTopRankings('bcs-46-live', 8);
    setRedisLeaderboard(rankings);
    setIsBenchmarking(false);
  };

  const runBulkImportBenchmark = async () => {
    const mockRows = Array.from({ length: 50 }, (_, i) => ({
      questionBn: `বীজগণিতীয় মান নির্ণয় প্রশ্ন #${i + 1}`,
      optionsBn: ['১০', '১৮', '২৪', '৩৬'],
      correctOption: 1,
      subjectCode: 'math',
      chapterName: 'Algebra',
      explanationBn: 'x³ + 1/x³ = k³ - 3k সূত্রের প্রয়োগ।',
      difficulty: 'MEDIUM' as const,
      examCategory: 'BCS'
    }));

    const result = await bulkUploadService.processBulkRows(mockRows);
    setBulkResult(result);
  };

  const handleTestPayment = async (method: 'BKASH' | 'NAGAD' | 'SSLCOMMERZ') => {
    const res = await paymentGatewayService.initiatePayment({
      userId: 'user-bcs-99',
      planId: 'bcs_pro',
      amountBDT: 499,
      paymentMethod: method,
      couponCode: promoCodeInput
    });
    setPaymentResult(res);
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
            <Server className="w-3.5 h-3.5" /> ব্যাকএন্ড কন্ট্রোল সেন্টার & System Telemetry
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ৮টি ব্যাকএন্ড টেকনিক্যাল সার্ভিস প্যানেল
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            Redis Sorted Sets লিডারবোর্ড, বাল্ক CSV ইমপোর্ট ইঞ্জিন, bKash/SSLCommerz পেমেন্ট এপিআই, ডিভাইস লিমিটিং ও BullMQ নোটিফিকেশন কিউ সার্ভিসের লাইভ টেস্ট পোর্টাল।
          </p>
        </div>
      </div>

      {/* Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'redis', label: '১. Redis Dynamic Leaderboard', icon: Activity },
          { id: 'auth', label: '২. Auth, RBAC & Device Limiter', icon: Lock },
          { id: 'question-db', label: '৩. Bulk Question Import Engine', icon: Database },
          { id: 'payments', label: '৪. Payment Gateways API', icon: CreditCard },
          { id: 'queue', label: '৫. BullMQ Async Queue', icon: BellRing },
          { id: 'telemetry', label: '৬. System Telemetry & Logs', icon: Terminal }
        ].map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition border flex items-center gap-2 ${
                isActive
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30'
                  : isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. Redis Leaderboard Panel */}
      {activeSection === 'redis' && (
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-indigo-400" /> Redis Sorted Sets (ZSET) Dynamic Leaderboard Engine
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Redis Commands: <code className="text-indigo-300 font-mono">ZADD leaderboard:live:bcs46 &#123;score&#125; &#123;candidateId&#125;</code> & <code className="text-indigo-300 font-mono">ZREVRANGE</code>
              </p>
            </div>

            <button
              onClick={runRedisBenchmark}
              disabled={isBenchmarking}
              className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-xs shadow-md transition flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isBenchmarking ? 'animate-spin' : ''}`} />
              <span>{isBenchmarking ? 'ZSET ক্যোয়ারী প্রসেসিং...' : 'Redis Leaderboard টেস্ট করুন'}</span>
            </button>
          </div>

          {redisLeaderboard.length > 0 && (
            <div className="overflow-x-auto pt-2">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className={`border-b ${isDarkMode ? 'border-slate-800 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
                    <th className="py-2.5 px-3">র্যাঙ্ক</th>
                    <th className="py-2.5 px-3">ক্যান্ডিডেট ID</th>
                    <th className="py-2.5 px-3">পরীক্ষার্থীর নাম</th>
                    <th className="py-2.5 px-3">স্কোর (Raw)</th>
                    <th className="py-2.5 px-3">সময় spent</th>
                    <th className="py-2.5 px-3 text-right">পারসেন্টাইল</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {redisLeaderboard.map((row) => (
                    <tr key={row.rank} className="hover:bg-slate-800/40 transition">
                      <td className="py-3 px-3 font-extrabold text-indigo-400">#{row.rank}</td>
                      <td className="py-3 px-3 font-mono text-[11px] text-slate-400">{row.candidateId}</td>
                      <td className="py-3 px-3 font-semibold text-slate-200">{row.candidateName}</td>
                      <td className="py-3 px-3 font-extrabold text-emerald-400">{row.rawScore}</td>
                      <td className="py-3 px-3 text-slate-400">{row.timeSpentSec}s</td>
                      <td className="py-3 px-3 text-right font-bold text-purple-400">{row.percentile}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 2. Auth, RBAC & Device Limiter Panel */}
      {activeSection === 'auth' && (
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Lock className="w-5 h-5 text-indigo-400" /> Single Device Active Session Enforcement & RBAC Shield
          </h3>

          <div className="p-4 rounded-2xl bg-slate-950 font-mono text-xs text-emerald-400 space-y-2 border border-slate-800">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
              <span>Security Event Stream</span>
              <span>Redis Session Key: <code className="text-indigo-300">user:session:usr-9042</code></span>
            </div>
            {deviceLogs.map((log, i) => (
              <div key={i} className="leading-relaxed">{log}</div>
            ))}
          </div>

          <button
            onClick={() => {
              authSecurityMiddleware.registerDeviceSession('usr-9042', `dev-mobile-${Date.now()}`);
              setDeviceLogs(prev => [
                ...prev,
                `⚡ [SECURITY EVENT] New device login registered. Redis session updated. Previous active session terminated.`
              ]);
            }}
            className="px-6 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 font-bold text-white text-xs shadow-md transition"
          >
            নতুন ডিভাইস লগইন সিমুলেট করুন (Session Termination Test)
          </button>
        </div>
      )}

      {/* 3. Bulk Question DB Engine */}
      {activeSection === 'question-db' && (
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" /> Bulk CSV/Excel Question Insertion Engine
            </h3>
            <button
              onClick={runBulkImportBenchmark}
              className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 font-bold text-white text-xs shadow-md transition"
            >
              ৫০টি প্রশ্নের বাল্ক ইনসার্ট টেস্ট চালান
            </button>
          </div>

          {bulkResult && (
            <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                <span>✓ বাল্ক ইনসার্ট সফল!</span>
                <span>সময় লেগেছে: {bulkResult.durationMs}ms</span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs text-slate-300">
                <div>মোট প্রসেসড: <strong>{bulkResult.totalProcessed}</strong></div>
                <div>সফল ইনসার্ট: <strong className="text-emerald-400">{bulkResult.successCount}</strong></div>
                <div>এরর সংখ্যা: <strong className="text-rose-400">{bulkResult.errorCount}</strong></div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Payment Gateways API Panel */}
      {activeSection === 'payments' && (
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-indigo-400" /> Multi-Gateway Payment API (bKash Tokenized, Nagad, SSLCommerz)
          </h3>

          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="প্রোমো কোড (যেমন: BCS2026)"
              value={promoCodeInput}
              onChange={(e) => setPromoCodeInput(e.target.value)}
              className={`p-3 rounded-2xl text-xs font-bold border outline-none ${
                isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            />

            <button onClick={() => handleTestPayment('BKASH')} className="px-4 py-3 rounded-2xl bg-pink-600 text-white font-bold text-xs shadow-md">
              bKash API টেস্ট
            </button>
            <button onClick={() => handleTestPayment('NAGAD')} className="px-4 py-3 rounded-2xl bg-orange-600 text-white font-bold text-xs shadow-md">
              Nagad API টেস্ট
            </button>
            <button onClick={() => handleTestPayment('SSLCOMMERZ')} className="px-4 py-3 rounded-2xl bg-indigo-600 text-white font-bold text-xs shadow-md">
              SSLCommerz API টেস্ট
            </button>
          </div>

          {paymentResult && (
            <div className="p-5 rounded-2xl bg-slate-950 font-mono text-xs text-indigo-300 border border-slate-800 space-y-2">
              <div>TRX ID: <span className="text-slate-100">{paymentResult.trxId}</span></div>
              <div>পেমেন্ট গেটওয়ে ইউআরএল: <span className="text-emerald-400 underline">{paymentResult.redirectUrl}</span></div>
              <div>ডিসকাউন্ট: <span className="text-amber-400">৳{paymentResult.discountBDT}</span> | চূড়ান্ত পরিমাণ: <span className="text-emerald-400">৳{paymentResult.finalAmountBDT}</span></div>
            </div>
          )}
        </div>
      )}

      {/* 5. BullMQ Notification Queue Panel */}
      {activeSection === 'queue' && (
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <BellRing className="w-5 h-5 text-indigo-400" /> BullMQ Asynchronous Notification Worker Queue
          </h3>

          <div className="p-4 rounded-2xl bg-slate-950 font-mono text-xs text-indigo-400 space-y-2 border border-slate-800">
            {notificationLog.map((log, i) => (
              <div key={i}>{log}</div>
            ))}
          </div>

          <button
            onClick={async () => {
              const res = await notificationQueueService.enqueueNotificationJob({
                type: 'SMS',
                targetUserIds: ['user-1', 'user-2'],
                titleBn: 'পরীক্ষার রিমাইন্ডার',
                bodyBn: 'আজ রাত ৯টায় কম্বাইন্ড ব্যাংক লাইভ মডেল টেস্ট শুরু।'
              });
              setNotificationLog(prev => [
                ...prev,
                `⚡ [BullMQ Enqueue] Job #${res.jobId} enqueued at position ${res.queuePosition}. Worker processing...`
              ]);
            }}
            className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 font-bold text-white text-xs shadow-md transition"
          >
            মাসিক ১৫,০০০ ইউজার SMS Job কিউতে যুক্ত করুন
          </button>
        </div>
      )}

      {/* 6. System Telemetry */}
      {activeSection === 'telemetry' && (
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
          isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-md'
        }`}>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-400" /> System Audit Logging & Telemetry Status
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-bold">
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700">
              <span className="text-slate-400 block font-normal">এপিআই রেট লিমিট</span>
              <span className="text-emerald-400 text-lg">100 req/min</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700">
              <span className="text-slate-400 block font-normal">Redis Memory</span>
              <span className="text-indigo-400 text-lg">142.5 MB</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700">
              <span className="text-slate-400 block font-normal">PostgreSQL Conns</span>
              <span className="text-purple-400 text-lg">24 Active</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-700">
              <span className="text-slate-400 block font-normal">System Uptime</span>
              <span className="text-amber-400 text-lg">99.99%</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
