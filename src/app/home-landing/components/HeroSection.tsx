'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Shield, Search, AlertTriangle, ChevronRight, CheckCircle, XCircle } from 'lucide-react';

export default function HeroSection() {
  const [inputValue, setInputValue] = useState('');

  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-amber-400 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-screen-2xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-400/20 border border-amber-400/40 rounded-full text-amber-300 text-xs font-semibold mb-6">
              <AlertTriangle size={13} className="pulse-warning" />
              4,200+ fake job listings detected this month
            </div>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-tight mb-6">
              Don't Let a Fake Job
              <span className="block text-amber-400">Steal Your Future</span>
            </h1>

            <p className="text-lg text-blue-100 leading-relaxed mb-8 max-w-lg">
              JobGuard helps students and fresh graduates instantly detect fraudulent job postings — before you share your CV, pay any fees, or give away personal information.
            </p>

            {/* Quick check bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <div className="flex-1 relative">
                <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e?.target?.value)}
                  placeholder="Paste a job URL or listing text..."
                  className="w-full pl-10 pr-4 py-3.5 bg-white/10 backdrop-blur border border-white/20 rounded-xl text-white placeholder-blue-200 text-sm focus:outline-none focus:border-amber-400 focus:bg-white/15 transition-all"
                />
              </div>
              <Link
                href={`/job-checker${inputValue ? `?q=${encodeURIComponent(inputValue)}` : ''}`}
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-amber-500 hover:bg-amber-400 active:scale-95 text-white font-bold rounded-xl transition-all duration-150 shadow-lg shadow-amber-500/30 whitespace-nowrap"
              >
                <Shield size={17} />
                Check Now
              </Link>
            </div>

            {/* Trust signals */}
            <div className="flex flex-wrap gap-4 text-sm">
              {[
                { icon: CheckCircle, text: 'Free to use' },
                { icon: CheckCircle, text: 'No signup required' },
                { icon: CheckCircle, text: 'Results in seconds' },
              ]?.map((item) => (
                <div key={`trust-${item?.text}`} className="flex items-center gap-1.5 text-blue-200">
                  <item.icon size={15} className="text-green-400" />
                  {item?.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="hidden lg:block">
            <div className="relative">
              {/* Sample analysis card */}
              <div className="bg-white rounded-2xl shadow-2xl p-6 transform rotate-1">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-xs text-slate-500 font-medium">Analysis Result</p>
                    <p className="font-bold text-slate-800 mt-0.5">Remote Data Entry Specialist</p>
                    <p className="text-xs text-slate-500">Posted by: GlobalHire Solutions</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="risk-badge-high pulse-warning">
                      <AlertTriangle size={11} />
                      HIGH RISK
                    </span>
                    <span className="font-mono text-2xl font-bold text-red-600">87</span>
                    <span className="text-xs text-slate-400">Risk Score</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  {[
                    { flag: 'Upfront payment requested', sev: 'high' },
                    { flag: 'Unverifiable company domain', sev: 'high' },
                    { flag: 'Salary far above market rate', sev: 'medium' },
                    { flag: 'No interview process mentioned', sev: 'medium' },
                  ]?.map((item) => (
                    <div key={`hero-flag-${item?.flag}`} className="flex items-center gap-2">
                      <XCircle size={14} className={item?.sev === 'high' ? 'text-red-500' : 'text-amber-500'} />
                      <span className="text-xs text-slate-600">{item?.flag}</span>
                      <span className={`ml-auto text-xs font-semibold ${item?.sev === 'high' ? 'text-red-600' : 'text-amber-600'}`}>
                        {item?.sev?.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                  <p className="text-xs text-red-700 font-semibold">⚠ Recommendation: Do not apply. Report this listing immediately.</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -left-4 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 transform -rotate-3">
                <CheckCircle size={13} />
                Protected 12,400+ students
              </div>

              {/* Floating alert */}
              <div className="absolute -bottom-3 -right-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                <AlertTriangle size={12} className="text-amber-500" />
                3 new scams reported today
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll hint */}
        <div className="mt-12 flex items-center gap-2 text-blue-300 text-sm">
          <ChevronRight size={16} />
          <span>See how it works below</span>
        </div>
      </div>
    </section>
  );
}