import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import GuidesHero from './components/GuidesHero';
import GuidesContent from './components/GuidesContent';

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-16">
        <GuidesHero />
        <GuidesContent />
      </main>
      <Footer />
    </div>
  );
}