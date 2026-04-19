import React from 'react';
import Link from 'next/link';
import { ClipboardPaste, ScanSearch, ShieldCheck, ArrowRight } from 'lucide-react';

const steps = [
  {
    id: 'step-paste',
    number: '01',
    icon: ClipboardPaste,
    title: 'Paste the Job Listing',
    description: 'Copy and paste the full job description, recruiter message, or job URL into our checker tool. No account needed.',
    color: 'bg-blue-50 text-blue-700 border-blue-200',
    iconBg: 'bg-blue-100',
  },
  {
    id: 'step-scan',
    number: '02',
    icon: ScanSearch,
    title: 'We Scan for Red Flags',
    description: 'Our system checks for 320+ known scam patterns — upfront fees, fake company domains, unrealistic salaries, and more.',
    color: 'bg-amber-50 text-amber-700 border-amber-200',
    iconBg: 'bg-amber-100',
  },
  {
    id: 'step-result',
    number: '03',
    icon: ShieldCheck,
    title: 'Get Your Risk Verdict',
    description: 'Receive a clear Low / Medium / High risk rating, a detailed breakdown of detected red flags, and actionable next steps.',
    color: 'bg-green-50 text-green-700 border-green-200',
    iconBg: 'bg-green-100',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">Simple Process</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
            How JobGuard Protects You
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            Three steps between you and a potential scam. The entire process takes under 30 seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-blue-200 via-amber-200 to-green-200 z-0" />

          {steps?.map((step, i) => (
            <div key={step?.id} className="relative z-10 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between mb-6">
                <div className={`p-3 rounded-xl ${step?.iconBg}`}>
                  <step.icon size={24} className={step?.color?.split(' ')?.[1]} />
                </div>
                <span className="font-mono text-4xl font-bold text-slate-100">{step?.number}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3">{step?.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{step?.description}</p>

              {i < steps?.length - 1 && (
                <div className="md:hidden flex justify-center mt-6">
                  <ArrowRight size={20} className="text-slate-300 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/job-checker"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-bold rounded-xl transition-all duration-150 shadow-md"
          >
            Try the Job Checker
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}