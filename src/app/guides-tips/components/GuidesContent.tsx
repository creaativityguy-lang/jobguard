'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Search, BookOpen, Clock, Tag, ArrowRight, Star,
  AlertTriangle, CreditCard, UserX, Briefcase, FileWarning, MessageSquareWarning, X
} from 'lucide-react';

const categories = [
  { id: 'cat-all', label: 'All Guides', icon: BookOpen, count: 12 },
  { id: 'cat-resume', label: 'Resume Scams', icon: FileWarning, count: 3 },
  { id: 'cat-recruiter', label: 'Fake Recruiters', icon: UserX, count: 3 },
  { id: 'cat-payment', label: 'Payment Traps', icon: CreditCard, count: 2 },
  { id: 'cat-identity', label: 'Identity Theft', icon: AlertTriangle, count: 2 },
  { id: 'cat-tgtbt', label: 'Too Good To Be True', icon: Star, count: 1 },
  { id: 'cat-interview', label: 'Interview Scams', icon: MessageSquareWarning, count: 1 },
];

const allGuides = [
  {
    id: 'guide-001',
    title: '7 Red Flags Every Fresh Graduate Must Know Before Applying to Any Job',
    category: 'Fake Recruiters',
    categoryId: 'cat-recruiter',
    categoryColor: 'bg-blue-100 text-blue-700',
    readTime: '5 min',
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-100 text-green-700',
    tags: ['recruiters', 'linkedin', 'freshers', 'red-flags'],
    excerpt: 'From LinkedIn cold messages to WhatsApp-only job offers — learn the exact signals that separate legitimate recruiters from scammers targeting new graduates.',
    date: 'Apr 10, 2026',
    featured: true,
    views: 14820,
  },
  {
    id: 'guide-002',
    title: 'The "Pay-to-Work" Trap: Why No Real Job Ever Costs You Money',
    category: 'Payment Traps',
    categoryId: 'cat-payment',
    categoryColor: 'bg-red-100 text-red-700',
    readTime: '4 min',
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-100 text-green-700',
    tags: ['payment', 'fees', 'training-scam', 'deposit'],
    excerpt: 'Training fees, equipment deposits, background check payments — scammers have a dozen names for the same trap. Here\'s how to recognize and refuse every variant.',
    date: 'Apr 8, 2026',
    featured: false,
    views: 9340,
  },
  {
    id: 'guide-003',
    title: 'How Scammers Steal Your Identity Through Fake Job Applications',
    category: 'Identity Theft',
    categoryId: 'cat-identity',
    categoryColor: 'bg-purple-100 text-purple-700',
    readTime: '6 min',
    difficulty: 'Intermediate',
    difficultyColor: 'bg-amber-100 text-amber-700',
    tags: ['identity', 'documents', 'privacy', 'ic-number'],
    excerpt: 'IC numbers, bank account details, and photos of your ID — find out exactly which documents you should never share before a verified job offer is in hand.',
    date: 'Apr 5, 2026',
    featured: false,
    views: 7210,
  },
  {
    id: 'guide-004',
    title: 'Resume Mills: When Your CV Becomes a Tool for Fraud',
    category: 'Resume Scams',
    categoryId: 'cat-resume',
    categoryColor: 'bg-orange-100 text-orange-700',
    readTime: '5 min',
    difficulty: 'Intermediate',
    difficultyColor: 'bg-amber-100 text-amber-700',
    tags: ['resume', 'cv', 'data-harvesting', 'fake-portals'],
    excerpt: 'Fake job portals that "collect resumes for future roles" are often fronts for harvesting your personal data. Learn how to spot and avoid them.',
    date: 'Apr 2, 2026',
    featured: false,
    views: 5880,
  },
  {
    id: 'guide-005',
    title: 'The Fake Offer Letter: How to Verify a Job Offer is Real',
    category: 'Fake Recruiters',
    categoryId: 'cat-recruiter',
    categoryColor: 'bg-blue-100 text-blue-700',
    readTime: '4 min',
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-100 text-green-700',
    tags: ['offer-letter', 'verification', 'company-check'],
    excerpt: 'Scammers send convincing offer letters to trick graduates into sharing bank details for "payroll setup." Here\'s a step-by-step verification checklist.',
    date: 'Mar 29, 2026',
    featured: false,
    views: 11650,
  },
  {
    id: 'guide-006',
    title: '"You\'ve Been Selected!" — The Unsolicited Job Offer Scam',
    category: 'Too Good To Be True',
    categoryId: 'cat-tgtbt',
    categoryColor: 'bg-yellow-100 text-yellow-700',
    readTime: '3 min',
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-100 text-green-700',
    tags: ['unsolicited', 'cold-contact', 'too-good', 'sms'],
    excerpt: 'You never applied, but suddenly you\'re "selected" for a high-paying role. This guide explains exactly why these messages are almost always scams.',
    date: 'Mar 25, 2026',
    featured: false,
    views: 8420,
  },
  {
    id: 'guide-007',
    title: 'Video Interview Scams: When the "Recruiter" Isn\'t Who They Claim',
    category: 'Interview Scams',
    categoryId: 'cat-interview',
    categoryColor: 'bg-pink-100 text-pink-700',
    readTime: '7 min',
    difficulty: 'Advanced',
    difficultyColor: 'bg-red-100 text-red-700',
    tags: ['video-interview', 'deepfake', 'impersonation', 'zoom'],
    excerpt: 'AI-generated deepfake recruiters, fake Zoom interviews, and impersonated hiring managers — the new frontier of job scams targeting tech-savvy graduates.',
    date: 'Mar 20, 2026',
    featured: false,
    views: 6730,
  },
  {
    id: 'guide-008',
    title: 'How to Verify a Company is Real Before Applying (5-Minute Checklist)',
    category: 'Fake Recruiters',
    categoryId: 'cat-recruiter',
    categoryColor: 'bg-blue-100 text-blue-700',
    readTime: '4 min',
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-100 text-green-700',
    tags: ['company-check', 'acra', 'ssm', 'verification'],
    excerpt: 'ACRA search, LinkedIn company page checks, domain age lookup — a fast and reliable checklist to confirm any company is legitimate before you apply.',
    date: 'Mar 15, 2026',
    featured: false,
    views: 19040,
  },
  {
    id: 'guide-009',
    title: 'Bank Account Mule Scams: How Fresh Graduates Get Recruited Unknowingly',
    category: 'Payment Traps',
    categoryId: 'cat-payment',
    categoryColor: 'bg-red-100 text-red-700',
    readTime: '6 min',
    difficulty: 'Advanced',
    difficultyColor: 'bg-red-100 text-red-700',
    tags: ['bank-mule', 'money-laundering', 'criminal-liability'],
    excerpt: 'Some "jobs" are actually recruitment into money laundering operations. Understand how this works and why accepting such an offer can result in criminal charges.',
    date: 'Mar 10, 2026',
    featured: false,
    views: 12300,
  },
  {
    id: 'guide-010',
    title: 'Protecting Your NRIC/IC Number: What Employers Can and Cannot Ask',
    category: 'Identity Theft',
    categoryId: 'cat-identity',
    categoryColor: 'bg-purple-100 text-purple-700',
    readTime: '5 min',
    difficulty: 'Intermediate',
    difficultyColor: 'bg-amber-100 text-amber-700',
    tags: ['nric', 'pdpa', 'privacy-law', 'documents'],
    excerpt: 'Under PDPA, employers have strict rules about when they can collect your NRIC. Know your rights and what to do when an employer asks for it too early.',
    date: 'Mar 6, 2026',
    featured: false,
    views: 8910,
  },
  {
    id: 'guide-011',
    title: 'Fake Job Portal Red Flags: Spotting Scam Websites Before You Register',
    category: 'Resume Scams',
    categoryId: 'cat-resume',
    categoryColor: 'bg-orange-100 text-orange-700',
    readTime: '4 min',
    difficulty: 'Beginner',
    difficultyColor: 'bg-green-100 text-green-700',
    tags: ['fake-website', 'job-portal', 'phishing', 'ssl'],
    excerpt: 'SSL certificates, domain age, missing contact information, and copy-pasted content — the visual and technical signs that a job website is fraudulent.',
    date: 'Feb 28, 2026',
    featured: false,
    views: 7450,
  },
  {
    id: 'guide-012',
    title: 'What To Do If You\'ve Already Applied to a Fake Job (Recovery Steps)',
    category: 'Resume Scams',
    categoryId: 'cat-resume',
    categoryColor: 'bg-orange-100 text-orange-700',
    readTime: '8 min',
    difficulty: 'Advanced',
    difficultyColor: 'bg-red-100 text-red-700',
    tags: ['recovery', 'identity-fraud', 'police-report', 'bank-alert'],
    excerpt: 'If you\'ve already shared your ID, bank details, or paid a fee to a fake employer, here are the immediate steps to limit the damage and protect yourself.',
    date: 'Feb 20, 2026',
    featured: false,
    views: 22100,
  },
];

const popularTags = [
  'recruiters', 'payment', 'identity', 'resume', 'verification',
  'freshers', 'linkedin', 'whatsapp', 'offer-letter', 'documents',
  'red-flags', 'company-check', 'phishing', 'recovery',
];

export default function GuidesContent() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('cat-all');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return allGuides?.filter((g) => {
      const matchCat = activeCategory === 'cat-all' || g?.categoryId === activeCategory;
      const matchTag = !activeTag || g?.tags?.includes(activeTag);
      const matchSearch =
        !search?.trim() ||
        g?.title?.toLowerCase()?.includes(search?.toLowerCase()) ||
        g?.excerpt?.toLowerCase()?.includes(search?.toLowerCase()) ||
        g?.tags?.some((t) => t?.includes(search?.toLowerCase()));
      return matchCat && matchTag && matchSearch;
    });
  }, [search, activeCategory, activeTag]);

  const featured = allGuides?.find((g) => g?.featured);

  return (
    <section className="py-12">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        {/* Featured guide */}
        {featured && activeCategory === 'cat-all' && !search && !activeTag && (
          <div className="mb-10 bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl overflow-hidden">
            <div className="p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-amber-400 text-amber-900 text-xs font-bold rounded-full">FEATURED</span>
                  <span className="text-blue-200 text-xs">{featured?.category}</span>
                  <span className="text-blue-300 text-xs flex items-center gap-1"><Clock size={11} />{featured?.readTime} read</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-extrabold text-white mb-3 leading-tight">{featured?.title}</h2>
                <p className="text-blue-100 text-sm leading-relaxed mb-5">{featured?.excerpt}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {featured?.tags?.map((tag) => (
                    <span key={`feat-tag-${tag}`} className="px-2 py-1 bg-white/10 text-blue-200 text-xs rounded-full">{tag}</span>
                  ))}
                </div>
                <Link
                  href="/guides-tips"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-blue-800 font-bold text-sm rounded-xl hover:bg-blue-50 active:scale-95 transition-all"
                >
                  Read Full Guide <ArrowRight size={15} />
                </Link>
              </div>
              <div className="hidden lg:flex items-center justify-center">
                <div className="w-32 h-32 bg-white/10 rounded-3xl flex items-center justify-center">
                  <Briefcase size={56} className="text-blue-200" />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            {/* Search */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Search Guides</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e?.target?.value)}
                  placeholder="e.g. fake recruiter..."
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all bg-white"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Categories */}
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Categories</p>
              <div className="space-y-1">
                {categories?.map((cat) => (
                  <button
                    key={cat?.id}
                    onClick={() => { setActiveCategory(cat?.id); setActiveTag(null); }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                      activeCategory === cat?.id
                        ? 'bg-blue-50 text-blue-700' :'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <cat.icon size={15} />
                    <span className="flex-1">{cat?.label}</span>
                    <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-full ${
                      activeCategory === cat?.id ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {cat?.id === 'cat-all' ? allGuides?.length : allGuides?.filter(g => g?.categoryId === cat?.id)?.length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tag cloud */}
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Popular Tags</p>
              <div className="flex flex-wrap gap-2">
                {popularTags?.map((tag) => (
                  <button
                    key={`tag-chip-${tag}`}
                    onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                      activeTag === tag
                        ? 'bg-blue-600 text-white' :'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Tag size={9} />
                    {tag}
                  </button>
                ))}
              </div>
              {activeTag && (
                <button
                  onClick={() => setActiveTag(null)}
                  className="mt-2 flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium"
                >
                  <X size={12} /> Clear tag filter
                </button>
              )}
            </div>

            {/* Most read */}
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Most Read</p>
              <div className="space-y-3">
                {allGuides?.sort((a, b) => b?.views - a?.views)?.slice(0, 4)?.map((g, i) => (
                  <div key={`mr-${g?.id}`} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-slate-300 w-4 shrink-0 mt-0.5">{i + 1}</span>
                    <Link href="/guides-tips" className="text-xs text-slate-600 hover:text-blue-700 font-medium leading-snug line-clamp-2 transition-colors">
                      {g?.title}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Guide grid */}
          <div className="xl:col-span-3">
            {/* Results header */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-slate-500">
                Showing <span className="font-bold text-slate-700">{filtered?.length}</span> guide{filtered?.length !== 1 ? 's' : ''}
                {activeCategory !== 'cat-all' && (
                  <span> in <span className="font-semibold text-blue-700">{categories?.find(c => c?.id === activeCategory)?.label}</span></span>
                )}
                {activeTag && (
                  <span> tagged <span className="font-semibold text-blue-700">#{activeTag}</span></span>
                )}
                {search && (
                  <span> matching <span className="font-semibold text-blue-700">"{search}"</span></span>
                )}
              </p>
              {(activeCategory !== 'cat-all' || activeTag || search) && (
                <button
                  onClick={() => { setActiveCategory('cat-all'); setActiveTag(null); setSearch(''); }}
                  className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 font-medium"
                >
                  <X size={12} /> Clear all filters
                </button>
              )}
            </div>

            {filtered?.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                <BookOpen size={40} className="text-slate-300 mb-4" />
                <h3 className="font-bold text-slate-700 text-lg mb-2">No guides found</h3>
                <p className="text-sm text-slate-400 max-w-xs">
                  No guides match your current filters. Try a different category, tag, or search term.
                </p>
                <button
                  onClick={() => { setActiveCategory('cat-all'); setActiveTag(null); setSearch(''); }}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View All Guides
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered?.map((guide) => (
                  <Link
                    key={guide?.id}
                    href="/guides-tips"
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-200 flex flex-col"
                  >
                    <div className="h-1.5 bg-gradient-to-r from-blue-600 to-blue-400" />
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${guide?.categoryColor}`}>
                          <BookOpen size={10} />
                          {guide?.category}
                        </span>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${guide?.difficultyColor}`}>
                          {guide?.difficulty}
                        </span>
                      </div>

                      <h3 className="font-bold text-slate-800 text-sm leading-snug mb-2 group-hover:text-blue-700 transition-colors line-clamp-2 flex-1">
                        {guide?.title}
                      </h3>

                      <p className="text-xs text-slate-500 leading-relaxed mb-3 line-clamp-3">{guide?.excerpt}</p>

                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {guide?.tags?.slice(0, 3)?.map((tag) => (
                          <span key={`${guide?.id}-tag-${tag}`} className="flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-500 text-xs rounded-full">
                            <Tag size={8} />
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-100 mt-auto">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1"><Clock size={10} />{guide?.readTime} read</span>
                          <span>{guide?.views?.toLocaleString()} views</span>
                        </div>
                        <span className="flex items-center gap-1 text-blue-600 font-semibold group-hover:gap-2 transition-all">
                          Read <ArrowRight size={11} />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}