import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Check, X, CreditCard } from 'lucide-react';

export const MonetizationPlans: React.FC = () => {
  const { isDarkMode } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: 'free',
      nameBn: 'ফ্রি প্ল্যান (Freemium)',
      priceBn: '৳০ / আজীবন',
      isPopular: false,
      featuresBn: [
        'মৌলিক প্রশ্ন ব্যাংক একসেস',
        'দৈনিক ৫টি প্র্যাকটিস সেট',
        'ডেইলি কারেন্ট অ্যাফেয়ার্স',
        'মৌলিক পারফরম্যান্স রিপোর্ট'
      ],
      missingFeaturesBn: [
        'অল-বাংলাদেশ লাইভ মডেল টেস্ট',
        'এআই উইকনেস ট্র্যাকার ও CAT Engine',
        'পিডিএফ (PDF) ডাউনলোড সুবিধা',
        '১-অন-১ মেন্টর কুইজ ফোরাম'
      ]
    },
    {
      id: 'bcs_pro',
      nameBn: 'বিসিএস ও ব্যাংক প্রোপাস (BCS Pro Pass)',
      priceBn: '৳৪৯৯ / ৬ মাস',
      isPopular: true,
      featuresBn: [
        'আজীবন ৩,০০০+ স্মার্ট MCQ ব্যাংক',
        'আনলিমিটেড অল-বাংলাদেশ লাইভ মডেল টেস্ট',
        'এআই উইকনেস ট্র্যাকার ও CAT Engine',
        'প্রতিটি পরীক্ষার পর PDF ডাউনলোড',
        '১-অন-১ মেন্টর কুইজ ফোরাম',
        'বিজ্ঞাপন মুক্ত অভিজ্ঞতা'
      ],
      missingFeaturesBn: []
    },
    {
      id: 'lifetime',
      nameBn: 'লাইফটাইম মেম্বারশিপ (Ultimate Lifetime)',
      priceBn: '৳৯৯৯ / আজীবন',
      isPopular: false,
      featuresBn: [
        'BCS Pro Pass এর সকল ফিচার',
        'বিসিএস + ব্যাংক + প্রাইমারি সকল প্রশ্ন ব্যাংক',
        'আজীবন নতুন সকল কন্টেন্ট ফ্রিতে প্রাপ্তি',
        '১-অন-১ লাইভ মেন্টর ডাউট সলভিং'
      ],
      missingFeaturesBn: []
    }
  ];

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
            <Sparkles className="w-3.5 h-3.5" /> মডিউল ৬: Monetization & Membership
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            প্রিমিয়াম সাবস্ক্রিপশন প্ল্যানসমূহ
          </h1>
          <p className="mt-2 text-sm text-slate-400 leading-relaxed">
            মৌলিক ফিচারগুলো আজীবন ফ্রি। প্রিমিয়াম মক টেস্ট, এআই অ্যানালিটিক্স এবং পিডিএফ ডাউনলোডের জন্য প্রোপাস আনলক করুন।
          </p>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`p-6 sm:p-8 rounded-3xl border relative flex flex-col justify-between space-y-6 transition ${
              plan.isPopular
                ? 'bg-gradient-to-b from-indigo-950/60 via-slate-900 to-slate-900 border-indigo-500/80 shadow-2xl shadow-indigo-500/20 ring-2 ring-indigo-500/50'
                : isDarkMode
                  ? 'bg-slate-900/80 border-slate-800'
                  : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            {plan.isPopular && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-indigo-500 to-purple-500 text-white uppercase tracking-wider shadow-md">
                সবচেয়ে জনপ্রিয় (Best Value)
              </span>
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-slate-100">{plan.nameBn}</h3>
                <p className="text-2xl font-black text-indigo-400 mt-2">{plan.priceBn}</p>
              </div>

              <div className="space-y-2.5 pt-2">
                {plan.featuresBn.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-200">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
                {plan.missingFeaturesBn.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-500 line-through">
                    <X className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedPlan(plan.nameBn)}
              className={`w-full py-3.5 rounded-2xl font-bold text-xs transition shadow-md ${
                plan.isPopular
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90 shadow-indigo-600/30'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
              }`}
            >
              {plan.id === 'free' ? 'বর্তমান ফ্রি প্ল্যান' : 'প্যাক আনলক করুন'}
            </button>
          </div>
        ))}
      </div>

      {/* Checkout Modal Preview */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md p-6 rounded-3xl border shadow-2xl space-y-4 ${
            isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
          }`}>
            <h3 className="text-lg font-bold flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-400" /> পেমেন্ট গেটওয়ে পোর্টালে স্বাগত
            </h3>
            <p className="text-xs text-slate-400">
              আপনি <span className="font-bold text-indigo-400">{selectedPlan}</span> সাবস্ক্রাইব করছেন।
            </p>

            <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700 space-y-2 text-xs">
              <span className="font-bold text-slate-300 block">পেমেন্ট মেথড নির্বাচন করুন:</span>
              <div className="grid grid-cols-3 gap-2">
                <button className="p-2 rounded-xl bg-pink-500/20 text-pink-400 font-bold border border-pink-500/30">bKash</button>
                <button className="p-2 rounded-xl bg-orange-500/20 text-orange-400 font-bold border border-orange-500/30">Nagad</button>
                <button className="p-2 rounded-xl bg-purple-500/20 text-purple-400 font-bold border border-purple-500/30">Rocket</button>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setSelectedPlan(null)} className="px-4 py-2 text-xs text-slate-400 hover:text-slate-200">
                বাতিল
              </button>
              <button
                onClick={() => { alert('ধন্যবাদ! পেমেন্ট ডেমো সফল হয়েছে।'); setSelectedPlan(null); }}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 font-bold text-white text-xs shadow-md"
              >
                পেমেন্ট সম্পন্ন করুন
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
