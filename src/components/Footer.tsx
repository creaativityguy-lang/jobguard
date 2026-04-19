import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Shield, Mail, BookOpen, AlertTriangle, Search } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <AppLogo size={36} />
              <span className="font-extrabold text-xl text-white tracking-tight">
                Job<span className="text-amber-400">Guard</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Protecting students and fresh graduates from fraudulent job listings since 2023.
            </p>
            <p className="text-xs text-slate-500">
              Free to use. Community-powered. Always improving.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Tools</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Job Checker', href: '/job-checker', icon: Search },
                { label: 'Guides & Tips', href: '/guides-tips', icon: BookOpen },
                { label: 'Report a Scam', href: '/home-landing#report', icon: AlertTriangle },
              ]?.map((item) => (
                <li key={`footer-tool-${item?.href}`}>
                  <Link
                    href={item?.href}
                    className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <item.icon size={14} />
                    {item?.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {['Resume Scam Guide', 'Fake Recruiter Red Flags', 'Payment Trap Warnings', 'Interview Scam Signs']?.map((item) => (
                <li key={`footer-res-${item}`}>
                  <Link href="/guides-tips" className="hover:text-white transition-colors">{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Stay Safe</h4>
            <p className="text-sm text-slate-400 mb-3">Get weekly scam alerts in your inbox.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                <Mail size={16} />
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-2">No spam. Unsubscribe anytime.</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500">© 2026 JobGuard. All rights reserved. For educational purposes.</p>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Shield size={12} className="text-blue-400" />
            Protecting job seekers since 2023
          </div>
        </div>
      </div>
    </footer>
  );
}