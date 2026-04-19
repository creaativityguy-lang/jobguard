import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import StatsBar from './components/StatsBar';
import HowItWorks from './components/HowItWorks';
import RealVsFake from './components/RealVsFake';
import GuidesPreview from './components/GuidesPreview';
import NewsletterSignup from './components/NewsletterSignup';
import RecentAlerts from './components/RecentAlerts';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <StatsBar />
        <HowItWorks />
        <RealVsFake />
        <RecentAlerts />
        <GuidesPreview />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
}