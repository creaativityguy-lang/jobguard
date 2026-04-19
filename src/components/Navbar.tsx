'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { Menu, X, Shield, AlertTriangle, BookOpen, Search } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '/home-landing', icon: Shield },
  { label: 'Job Checker', href: '/job-checker', icon: Search },
  { label: 'Guides & Tips', href: '/guides-tips', icon: BookOpen },
  { label: 'Report a Scam', href: '/home-landing#report', icon: AlertTriangle },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200' : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/home-landing" className="flex items-center gap-2.5 group">
          <AppLogo size={36} />
          <span className="font-extrabold text-xl text-blue-800 tracking-tight group-hover:text-blue-700 transition-colors">
            Job<span className="text-amber-500">Guard</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks?.map((link) => {
            const active = pathname === link?.href;
            return (
              <Link
                key={`nav-${link?.href}`}
                href={link?.href}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-blue-50 text-blue-700' :'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <link.icon size={15} />
                {link?.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/job-checker"
            className="flex items-center gap-2 px-4 py-2 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white text-sm font-semibold rounded-lg transition-all duration-150 shadow-sm"
          >
            <Search size={15} />
            Check a Job
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {/* Mobile drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 flex flex-col gap-1 shadow-lg">
          {navLinks?.map((link) => {
            const active = pathname === link?.href;
            return (
              <Link
                key={`mobile-nav-${link?.href}`}
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                  active ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <link.icon size={16} />
                {link?.label}
              </Link>
            );
          })}
          <Link
            href="/job-checker"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-blue-700 text-white text-sm font-semibold rounded-lg"
          >
            <Search size={15} />
            Check a Job Now
          </Link>
        </div>
      )}
    </header>
  );
}