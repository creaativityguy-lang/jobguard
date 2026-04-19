'use client';
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    id: 'faq-001',
    q: 'How accurate is the Job Checker?',
    a: 'Our detection engine matches listings against 320+ known scam patterns derived from verified reports. It achieves approximately 89% accuracy on confirmed scam listings. However, it is a detection aid — not a guarantee. Always verify independently.',
  },
  {
    id: 'faq-002',
    q: 'Does JobGuard store my pasted job text?',
    a: 'Text you paste is processed in real-time and not stored permanently. Anonymized pattern data may be retained to improve detection accuracy. We never store personally identifiable information from job listings.',
  },
  {
    id: 'faq-003',
    q: 'What does a "Medium Risk" verdict mean?',
    a: 'Medium Risk means the listing contains some concerning signals but is not definitively fraudulent. Verify the company via official channels (company website, ACRA/SSM registration, LinkedIn company page) before sharing any personal information.',
  },
  {
    id: 'faq-004',
    q: 'Can I check a job that was sent via WhatsApp or Telegram?',
    a: 'Yes — simply copy the full message text and paste it into the "Paste Job Text" tab. Our engine will analyze the text content regardless of where it was originally received.',
  },
  {
    id: 'faq-005',
    q: 'What if a legitimate job scores as High Risk?',
    a: 'False positives can occur if a legitimate listing uses language that resembles scam patterns. If you believe a listing is genuine, verify the company through official channels independently. The checker is one tool among several — not the final word.',
  },
];

export default function HowCheckerWorks() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm">About the Job Checker tool and how it works.</p>
          </div>

          <div className="space-y-3">
            {faqs?.map((faq) => (
              <div key={faq?.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenId(openId === faq?.id ? null : faq?.id)}
                  className="w-full flex items-center justify-between gap-3 p-5 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="text-sm font-semibold text-slate-800">{faq?.q}</span>
                  {openId === faq?.id ? (
                    <ChevronUp size={17} className="text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown size={17} className="text-slate-500 shrink-0" />
                  )}
                </button>
                {openId === faq?.id && (
                  <div className="px-5 pb-5 pt-0">
                    <p className="text-sm text-slate-600 leading-relaxed">{faq?.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}