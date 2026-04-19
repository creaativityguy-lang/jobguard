import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JobCheckerHero from './components/JobCheckerHero';
import CheckerForm from './components/CheckerForm';
import HowCheckerWorks from './components/HowCheckerWorks';
import RecentChecks from './components/RecentChecks';

export default function JobCheckerPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-16">
        <JobCheckerHero />
        <CheckerForm />
        <HowCheckerWorks />
        <RecentChecks />
      </main>
      <Footer />
    </div>
  );
}