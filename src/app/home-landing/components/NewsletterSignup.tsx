'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Mail, Shield, CheckCircle, Loader2 } from 'lucide-react';

interface FormData {
  email: string;
  name: string;
  frequency: string;
}

export default function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    // Backend integration point: POST /api/newsletter/subscribe
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    toast.success(`Subscribed! Watch your inbox at ${data.email} for scam alerts.`);
  };

  return (
    <section className="py-20 bg-white border-t border-slate-100" id="newsletter">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-100 rounded-2xl mb-6">
            <Mail size={26} className="text-blue-700" />
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">
            Get Weekly Scam Alerts
          </h2>
          <p className="text-slate-500 mb-8">
            New fake job tactics emerge every week. Stay ahead with JobGuard's free scam alert digest — delivered every Monday morning.
          </p>

          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-8">
              <CheckCircle size={48} className="text-green-500" />
              <p className="text-lg font-bold text-slate-800">You're on the list!</p>
              <p className="text-sm text-slate-500">Your first alert arrives this Monday. Check your spam folder if you don't see it.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="text-left">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Your Name</label>
                  <input
                    type="text"
                    placeholder="Wei Ling"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div className="text-left">
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="you@email.com"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
                    })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="text-left">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Alert Frequency</label>
                <select
                  {...register('frequency')}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 bg-white transition-all"
                >
                  <option value="weekly">Weekly digest (recommended)</option>
                  <option value="immediate">Immediate — as scams are confirmed</option>
                  <option value="monthly">Monthly summary</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-bold rounded-xl transition-all duration-150 active:scale-95"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  <>
                    <Shield size={17} />
                    Subscribe to Scam Alerts
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                <Shield size={12} className="text-green-500" />
                No spam. Unsubscribe anytime. Your email is never shared.
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}