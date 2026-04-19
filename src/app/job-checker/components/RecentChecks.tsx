import React from 'react';
import { AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


const recentChecks = [
  { id: 'rc-001', title: 'Remote Admin Assistant — Flexible Hours', verdict: 'HIGH RISK', score: 84, time: '3 min ago', flags: 4 },
  { id: 'rc-002', title: 'Junior Software Engineer at Fintech Startup', verdict: 'LOW RISK', score: 14, time: '11 min ago', flags: 0 },
  { id: 'rc-003', title: 'Brand Ambassador — Earn from Home', verdict: 'HIGH RISK', score: 91, time: '18 min ago', flags: 5 },
  { id: 'rc-004', title: 'Customer Service Executive — Insurance Firm', verdict: 'LOW RISK', score: 22, time: '25 min ago', flags: 1 },
  { id: 'rc-005', title: 'Data Entry Work — No Experience Needed', verdict: 'HIGH RISK', score: 88, time: '31 min ago', flags: 5 },
  { id: 'rc-006', title: 'Marketing Intern — Digital Agency', verdict: 'MEDIUM RISK', score: 41, time: '44 min ago', flags: 2 },
  { id: 'rc-007', title: 'Online Tutor for Secondary Students', verdict: 'LOW RISK', score: 18, time: '52 min ago', flags: 0 },
  { id: 'rc-008', title: 'Investment Advisor — Earn Passive Income', verdict: 'HIGH RISK', score: 79, time: '1 hr ago', flags: 4 },
];

const verdictIcon = {
  'HIGH RISK': AlertTriangle,
  'MEDIUM RISK': AlertTriangle,
  'LOW RISK': CheckCircle,
};

const verdictBadge = {
  'HIGH RISK': 'risk-badge-high',
  'MEDIUM RISK': 'risk-badge-medium',
  'LOW RISK': 'risk-badge-low',
};

const scoreColor = {
  'HIGH RISK': 'text-red-600',
  'MEDIUM RISK': 'text-amber-600',
  'LOW RISK': 'text-green-600',
};

export default function RecentChecks() {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-semibold text-blue-600 uppercase tracking-widest">Community Activity</span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Recent Listings Analyzed</h2>
            <p className="text-sm text-slate-500 mt-1">Anonymous results from the last hour of public checks.</p>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full text-green-700 text-xs font-semibold">
            <TrendingUp size={13} />
            148,620 total checks
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentChecks.map((check) => {
            const Icon = verdictIcon[check.verdict as keyof typeof verdictIcon];
            return (
              <div key={check.id} className="bg-slate-50 rounded-xl border border-slate-200 p-4 hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span className={verdictBadge[check.verdict as keyof typeof verdictBadge]}>
                    <Icon size={11} />
                    {check.verdict}
                  </span>
                  <span className={`font-mono text-lg font-bold ${scoreColor[check.verdict as keyof typeof scoreColor]}`}>
                    {check.score}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-700 leading-snug mb-2 line-clamp-2">{check.title}</p>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Clock size={10} />{check.time}</span>
                  {check.flags > 0 && (
                    <span className="text-red-500">{check.flags} flag{check.flags !== 1 ? 's' : ''}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}