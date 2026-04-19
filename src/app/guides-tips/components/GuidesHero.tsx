import React from 'react';
import { BookOpen, Users, Shield } from 'lucide-react';

export default function GuidesHero() {
  return (
    <section className="bg-gradient-to-r from-slate-800 to-blue-900 py-14">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full text-blue-100 text-xs font-semibold mb-5">
          <BookOpen size={13} />
          48 guides published — updated monthly
        </div>
        <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-4">Guides & Tips</h1>
        <p className="text-slate-300 text-base lg:text-lg max-w-2xl mx-auto mb-8">
          Everything a student or fresh graduate needs to navigate the job market safely. Written by career safety experts and updated with real scam case studies.
        </p>
        <div className="flex items-center justify-center gap-8 text-sm text-slate-300">
          <span className="flex items-center gap-2"><BookOpen size={15} className="text-blue-300" />48 Guides</span>
          <span className="flex items-center gap-2"><Users size={15} className="text-blue-300" />6 Categories</span>
          <span className="flex items-center gap-2"><Shield size={15} className="text-green-400" />Expert-reviewed</span>
        </div>
      </div>
    </section>
  );
}