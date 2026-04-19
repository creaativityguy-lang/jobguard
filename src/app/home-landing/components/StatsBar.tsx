'use client';
import React, { useEffect, useRef, useState } from 'react';
import { Shield, AlertTriangle, FileWarning, Database, Users } from 'lucide-react';

const stats = [
  { id: 'stat-listings', icon: Shield, value: 148620, label: 'Listings Analyzed', suffix: '+', color: 'text-blue-700' },
  { id: 'stat-scams', icon: AlertTriangle, value: 42180, label: 'Scams Detected', suffix: '+', color: 'text-red-600' },
  { id: 'stat-reports', icon: FileWarning, value: 8940, label: 'Scam Reports Filed', suffix: '+', color: 'text-amber-600' },
  { id: 'stat-flags', icon: Database, value: 320, label: 'Red Flag Patterns', suffix: '', color: 'text-purple-600' },
  { id: 'stat-students', icon: Users, value: 12400, label: 'Students Protected', suffix: '+', color: 'text-green-600' },
];

function useCountUp(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({ stat, animate }: { stat: typeof stats[0]; animate: boolean }) {
  const count = useCountUp(stat.value, 1800, animate);
  return (
    <div className="flex flex-col items-center gap-2 py-6 px-4">
      <div className={`p-2.5 rounded-xl bg-slate-100 ${stat.color}`}>
        <stat.icon size={22} />
      </div>
      <div className={`font-mono text-3xl font-bold ${stat.color} tabular-nums`}>
        {count.toLocaleString()}{stat.suffix}
      </div>
      <p className="text-sm text-slate-500 font-medium text-center">{stat.label}</p>
    </div>
  );
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-x divide-y md:divide-y-0 divide-slate-100">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} animate={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}