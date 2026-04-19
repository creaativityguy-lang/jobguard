import React from 'react';
import { ScanSearch, Shield, AlertTriangle } from 'lucide-react';

export default function JobCheckerHero() {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-700 py-14">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full text-blue-100 text-xs font-semibold mb-5">
          <ScanSearch size={13} />
          320+ scam patterns in our database
        </div>
        <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-4">
          Job Listing Checker
        </h1>
        <p className="text-blue-100 text-base lg:text-lg max-w-2xl mx-auto mb-6">
          Paste a job description, recruiter message, or URL below. Our detection engine will analyze it against known scam patterns and give you a clear risk verdict in seconds.
        </p>
        <div className="flex items-center justify-center gap-6 text-sm text-blue-200">
          <span className="flex items-center gap-1.5"><Shield size={14} className="text-green-400" />Free analysis</span>
          <span className="flex items-center gap-1.5"><Shield size={14} className="text-green-400" />No account needed</span>
          <span className="flex items-center gap-1.5"><AlertTriangle size={14} className="text-amber-400" />Results in under 5 seconds</span>
        </div>
      </div>
    </section>
  );
}