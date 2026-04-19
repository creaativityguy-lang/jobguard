'use client';
import React, { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Building2, MapPin, DollarSign, Clock, ChevronDown, ChevronUp } from 'lucide-react';

const realJob = {
  id: 'real-job-001',
  title: 'Junior Marketing Coordinator',
  company: 'Meridian Communications Pte Ltd',
  location: 'Singapore (Hybrid)',
  salary: 'SGD 2,800 – 3,400/month',
  posted: '2 days ago',
  type: 'Full-time',
  verdict: 'LOW RISK',
  verdictClass: 'risk-badge-low',
  score: 12,
  scoreColor: 'text-green-600',
  indicators: [
    { text: 'Verified company registration (UEN: 200912345E)', good: true },
    { text: 'Salary within market range for role and experience', good: true },
    { text: 'Application via official company careers page', good: true },
    { text: 'Professional job description with specific responsibilities', good: true },
    { text: 'No upfront fees or payment requests', good: true },
    { text: 'LinkedIn company page active and verified', good: true },
  ],
  description: 'Assist the marketing team in coordinating campaigns, managing social media calendars, and producing monthly performance reports. Minimum 1 year experience preferred. Degree in Communications or related field.',
};

const fakeJob = {
  id: 'fake-job-001',
  title: 'Work From Home — Data Entry Specialist (No Experience)',
  company: 'GlobalTech Opportunities Inc.',
  location: 'Fully Remote (Worldwide)',
  salary: 'USD 5,000 – 8,000/month',
  posted: '1 hour ago',
  type: 'Part-time / Flexible',
  verdict: 'HIGH RISK',
  verdictClass: 'risk-badge-high',
  score: 91,
  scoreColor: 'text-red-600',
  indicators: [
    { text: 'Company has no verifiable registration or physical address', good: false },
    { text: 'Salary 4–6x above market rate for stated role', good: false },
    { text: 'Requires SGD 200 "training kit" payment before starting', good: false },
    { text: 'No specific responsibilities listed — vague description', good: false },
    { text: 'Application via WhatsApp only (no official portal)', good: false },
    { text: 'Domain registered 3 weeks ago (whois verified)', good: false },
  ],
  description: 'Earn $5,000–$8,000 monthly working from home! No experience needed. Just follow our simple system. Start immediately. Message us on WhatsApp to receive your starter kit. Limited slots available — act fast!',
};

function JobCard({ job, type }: { job: typeof realJob; type: 'real' | 'fake' }) {
  const [expanded, setExpanded] = useState(false);
  const isReal = type === 'real';

  return (
    <div className={`rounded-2xl border-2 overflow-hidden ${isReal ? 'border-green-200' : 'border-red-200'}`}>
      {/* Header strip */}
      <div className={`px-5 py-2.5 flex items-center justify-between ${isReal ? 'bg-green-600' : 'bg-red-600'}`}>
        <span className="text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
          {isReal ? <CheckCircle size={13} /> : <XCircle size={13} />}
          {isReal ? 'Real Job Example' : 'Fake Job Example'}
        </span>
        <span className="font-mono text-white text-xs font-bold">Risk Score: {job.score}</span>
      </div>

      <div className="bg-white p-6">
        {/* Job header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <h3 className="font-bold text-slate-800 text-base leading-tight">{job.title}</h3>
            <div className="flex items-center gap-1.5 mt-1 text-sm text-slate-500">
              <Building2 size={13} />
              {job.company}
            </div>
          </div>
          <span className={job.verdictClass}>
            {isReal ? <CheckCircle size={11} /> : <AlertTriangle size={11} />}
            {job.verdict}
          </span>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap gap-3 mb-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><MapPin size={11} />{job.location}</span>
          <span className="flex items-center gap-1"><DollarSign size={11} />{job.salary}</span>
          <span className="flex items-center gap-1"><Clock size={11} />{job.posted}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-600 leading-relaxed mb-4 bg-slate-50 rounded-lg p-3 italic">
          "{job.description}"
        </p>

        {/* Indicators */}
        <div className="space-y-2">
          {(expanded ? job.indicators : job.indicators.slice(0, 3)).map((indicator, idx) => (
            <div key={`${job.id}-ind-${idx}`} className="flex items-start gap-2">
              {indicator.good
                ? <CheckCircle size={14} className="text-green-500 mt-0.5 shrink-0" />
                : <XCircle size={14} className="text-red-500 mt-0.5 shrink-0" />
              }
              <span className="text-xs text-slate-600">{indicator.text}</span>
            </div>
          ))}
        </div>

        {job.indicators.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-3 flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            {expanded ? 'Show less' : `Show ${job.indicators.length - 3} more indicators`}
          </button>
        )}
      </div>
    </div>
  );
}

export default function RealVsFake() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">Learn the Difference</span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
            Real Job vs. Fake Job — Side by Side
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-base">
            See exactly what separates a legitimate posting from a scam. These examples are based on real cases reported by students.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <JobCard job={realJob} type="real" />
          <JobCard job={fakeJob} type="fake" />
        </div>

        <div className="mt-8 p-5 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
          <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Remember: Scammers are getting smarter.</p>
            <p className="text-sm text-amber-700 mt-1">
              Modern fake job listings can look very professional. Always verify the company independently, never pay to get a job, and use JobGuard before applying to any listing that feels off.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}