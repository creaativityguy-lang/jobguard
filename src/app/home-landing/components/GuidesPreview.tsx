import React from 'react';
import Link from 'next/link';
import { BookOpen, Clock, ArrowRight, Tag } from 'lucide-react';

const guides = [
  {
    id: 'guide-prev-001',
    title: '7 Red Flags Every Fresh Graduate Must Know Before Applying',
    category: 'Fake Recruiters',
    categoryColor: 'bg-blue-100 text-blue-700',
    readTime: '5 min read',
    excerpt: 'From LinkedIn cold messages to WhatsApp-only job offers — learn the exact signals that separate legitimate recruiters from scammers targeting new graduates.',
    tags: ['recruiters', 'linkedin', 'freshers'],
    date: 'Apr 10, 2026',
  },
  {
    id: 'guide-prev-002',
    title: 'The "Pay-to-Work" Trap: Why No Real Job Costs You Money',
    category: 'Payment Scams',
    categoryColor: 'bg-red-100 text-red-700',
    readTime: '4 min read',
    excerpt: 'Training fees, equipment deposits, background check payments — scammers have a dozen names for the same trap. Here\'s how to recognize and refuse every variant.',
    tags: ['payment', 'fees', 'training-scam'],
    date: 'Apr 8, 2026',
  },
  {
    id: 'guide-prev-003',
    title: 'How Scammers Steal Your Identity Through Fake Job Applications',
    category: 'Identity Theft',
    categoryColor: 'bg-purple-100 text-purple-700',
    readTime: '6 min read',
    excerpt: 'IC numbers, bank account details, and photos of your ID — find out exactly which documents you should never share before a verified job offer is in hand.',
    tags: ['identity', 'documents', 'privacy'],
    date: 'Apr 5, 2026',
  },
];

export default function GuidesPreview() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">Education</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Latest Guides & Tips</h2>
            <p className="text-slate-500 text-sm mt-1">Written by career safety experts. Updated monthly.</p>
          </div>
          <Link
            href="/guides-tips"
            className="flex items-center gap-2 px-5 py-2.5 border border-blue-200 hover:border-blue-400 text-blue-700 hover:bg-blue-50 text-sm font-semibold rounded-lg transition-all"
          >
            All Guides
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {guides?.map((guide) => (
            <Link
              key={guide?.id}
              href="/guides-tips"
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-200"
            >
              {/* Color accent top bar */}
              <div className="h-1.5 bg-gradient-to-r from-blue-600 to-blue-400" />

              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${guide?.categoryColor}`}>
                    <BookOpen size={11} />
                    {guide?.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <Clock size={11} />
                    {guide?.readTime}
                  </span>
                </div>

                <h3 className="font-bold text-slate-800 text-base leading-snug mb-3 group-hover:text-blue-700 transition-colors line-clamp-2">
                  {guide?.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3">
                  {guide?.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {guide?.tags?.map((tag) => (
                    <span key={`${guide?.id}-tag-${tag}`} className="flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-500 text-xs rounded-full">
                      <Tag size={9} />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100">
                  <span>{guide?.date}</span>
                  <span className="flex items-center gap-1 text-blue-600 font-semibold group-hover:gap-2 transition-all">
                    Read Guide <ArrowRight size={12} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}