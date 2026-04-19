import React from 'react';
import { AlertTriangle, Clock, MapPin, ExternalLink } from 'lucide-react';
import Link from 'next/link';

const alerts = [
  {
    id: 'alert-001',
    title: 'Fake "Amazon Warehouse Associate" Listings Circulating on Telegram',
    category: 'Impersonation Scam',
    location: 'Nationwide',
    time: '2 hours ago',
    severity: 'high',
    excerpt: 'Scammers are impersonating Amazon HR, asking applicants to pay SGD 150 for a "background check kit" before interviews.',
  },
  {
    id: 'alert-002',
    title: 'LinkedIn "Brand Ambassador" Roles Requiring Upfront Kit Purchase',
    category: 'Payment Trap',
    location: 'Malaysia & Singapore',
    time: '5 hours ago',
    severity: 'high',
    excerpt: 'Multiple reports of fake brand ambassador postings requiring purchase of a "starter kit" for USD 80–200. No legitimate job requires payment.',
  },
  {
    id: 'alert-003',
    title: 'Phishing Emails Disguised as JobStreet Interview Invitations',
    category: 'Phishing',
    location: 'Southeast Asia',
    time: '1 day ago',
    severity: 'medium',
    excerpt: 'Fraudulent emails mimicking JobStreet branding are directing applicants to fake login pages to harvest credentials.',
  },
  {
    id: 'alert-004',
    title: 'Remote "Data Analyst" Roles Offering USD 6,000/month for Freshers',
    category: 'Too Good To Be True',
    location: 'Global (Remote)',
    time: '2 days ago',
    severity: 'medium',
    excerpt: 'Listings targeting fresh graduates with unrealistic salaries, then requesting personal identification documents before any interview.',
  },
];

const severityStyles: Record<string, string> = {
  high: 'bg-red-50 border-red-200 text-red-700',
  medium: 'bg-amber-50 border-amber-200 text-amber-700',
};

export default function RecentAlerts() {
  return (
    <section className="py-20 bg-slate-900">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-widest">Live Threat Feed</span>
            <h2 className="text-3xl font-extrabold text-white mt-1">Recent Scam Alerts</h2>
            <p className="text-slate-400 text-sm mt-1">Updated based on community reports and verified cases.</p>
          </div>
          <Link
            href="/guides-tips"
            className="flex items-center gap-2 px-4 py-2 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white text-sm font-semibold rounded-lg transition-all"
          >
            View All Guides
            <ExternalLink size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-xl p-5 transition-all duration-200 group"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${severityStyles[alert.severity]}`}>
                  <AlertTriangle size={11} />
                  {alert.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock size={11} />
                  {alert.time}
                </span>
              </div>

              <h3 className="font-bold text-white text-sm leading-snug mb-2 group-hover:text-amber-300 transition-colors">
                {alert.title}
              </h3>

              <p className="text-xs text-slate-400 leading-relaxed mb-3">{alert.excerpt}</p>

              <div className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin size={11} />
                {alert.location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}