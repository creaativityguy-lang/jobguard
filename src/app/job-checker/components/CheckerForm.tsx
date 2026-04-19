'use client';
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  Search, Link2, ClipboardPaste, Loader2, AlertTriangle, CheckCircle,
  XCircle, ChevronDown, ChevronUp, Flag, Share2, RotateCcw, Info
} from 'lucide-react';
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';

interface FormData {
  jobText: string;
  jobUrl: string;
  inputType: 'text' | 'url';
}

interface RedFlag {
  id: string;
  flag: string;
  severity: 'high' | 'medium' | 'low';
  explanation: string;
  category: string;
}

interface AnalysisResult {
  verdict: 'HIGH RISK' | 'MEDIUM RISK' | 'LOW RISK';
  score: number;
  company: string;
  title: string;
  redFlags: RedFlag[];
  greenFlags: string[];
  recommendation: string;
  summary: string;
}

// Mock analysis engine — Backend integration: POST /api/analyze-job
function analyzeJobListing(text: string): AnalysisResult {
  const lower = text.toLowerCase();
  const hasPayment = lower.includes('fee') || lower.includes('payment') || lower.includes('deposit') || lower.includes('purchase');
  const hasUrgency = lower.includes('act fast') || lower.includes('limited') || lower.includes('immediately') || lower.includes('urgent');
  const hasHighSalary = lower.includes('5000') || lower.includes('6000') || lower.includes('8000') || lower.includes('no experience');
  const hasWhatsApp = lower.includes('whatsapp') || lower.includes('telegram') || lower.includes('message us');
  const hasVague = lower.includes('easy money') || lower.includes('work from home') || lower.includes('flexible hours');
  const hasLegitimate = lower.includes('interview') || lower.includes('cv') || lower.includes('resume') || lower.includes('qualification');

  const redFlags: RedFlag[] = [];
  let score = 10;

  if (hasPayment) {
    score += 35;
    redFlags.push({
      id: 'rf-payment',
      flag: 'Upfront payment or fee request detected',
      severity: 'high',
      explanation: 'Legitimate employers never require payment before employment. This is the #1 indicator of a job scam.',
      category: 'Payment Trap',
    });
  }
  if (hasHighSalary) {
    score += 20;
    redFlags.push({
      id: 'rf-salary',
      flag: 'Unrealistic salary for stated role/experience level',
      severity: 'high',
      explanation: 'Salaries dramatically above market rate are used to attract desperate or inexperienced applicants.',
      category: 'Too Good To Be True',
    });
  }
  if (hasWhatsApp) {
    score += 18;
    redFlags.push({
      id: 'rf-contact',
      flag: 'Application via WhatsApp/Telegram only (no official portal)',
      severity: 'high',
      explanation: 'Legitimate companies use official email addresses and career portals — not personal messaging apps.',
      category: 'Fake Recruiter',
    });
  }
  if (hasUrgency) {
    score += 12;
    redFlags.push({
      id: 'rf-urgency',
      flag: 'Artificial urgency language detected',
      severity: 'medium',
      explanation: '"Act fast", "limited slots", "start immediately" are pressure tactics designed to prevent you from doing proper research.',
      category: 'Manipulation Tactic',
    });
  }
  if (hasVague) {
    score += 10;
    redFlags.push({
      id: 'rf-vague',
      flag: 'Vague or non-specific job responsibilities',
      severity: 'medium',
      explanation: 'Real job listings describe specific duties and required qualifications. Vague descriptions hide the true nature of the role.',
      category: 'Suspicious Description',
    });
  }
  if (!hasLegitimate) {
    score += 8;
    redFlags.push({
      id: 'rf-no-process',
      flag: 'No formal interview or application process mentioned',
      severity: 'medium',
      explanation: 'Genuine employers describe how to apply and what the hiring process involves.',
      category: 'Process Concern',
    });
  }

  score = Math.min(score, 99);

  const greenFlags: string[] = [];
  if (hasLegitimate) greenFlags.push('Mentions formal application or interview process');
  if (!hasPayment) greenFlags.push('No payment or fee requirements detected');
  if (!hasWhatsApp) greenFlags.push('No WhatsApp-only contact method found');
  if (lower.includes('company') || lower.includes('team')) greenFlags.push('References company or team structure');

  let verdict: AnalysisResult['verdict'];
  let recommendation: string;
  let summary: string;

  if (score >= 60) {
    verdict = 'HIGH RISK';
    recommendation = 'Do not apply or share any personal information. Report this listing using the button below and warn others in your network.';
    summary = 'This listing contains multiple serious red flags consistent with known job scam patterns. The combination of indicators suggests a high probability of fraudulent intent.';
  } else if (score >= 30) {
    verdict = 'MEDIUM RISK';
    recommendation = 'Proceed with caution. Independently verify the company before applying. Do not share sensitive documents until after a verified interview.';
    summary = 'This listing shows some concerning signals but is not definitively fraudulent. Additional verification is strongly recommended before proceeding.';
  } else {
    verdict = 'LOW RISK';
    recommendation = 'This listing appears legitimate based on our analysis. Standard job application precautions still apply — never pay fees, verify the company independently.';
    summary = 'No major red flags detected. This listing aligns with patterns typical of legitimate job postings.';
  }

  return {
    verdict,
    score,
    company: 'Analyzed Company',
    title: 'Analyzed Job Listing',
    redFlags,
    greenFlags,
    recommendation,
    summary,
  };
}

const verdictConfig = {
  'HIGH RISK': { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', badge: 'risk-badge-high', icon: XCircle, barColor: '#DC2626' },
  'MEDIUM RISK': { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'risk-badge-medium', icon: AlertTriangle, barColor: '#F59E0B' },
  'LOW RISK': { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', badge: 'risk-badge-low', icon: CheckCircle, barColor: '#16A34A' },
};

function RiskGauge({ score, verdict }: { score: number; verdict: AnalysisResult['verdict'] }) {
  const config = verdictConfig[verdict];
  const data = [{ value: score, fill: config.barColor }];

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-40 h-40">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%" cy="50%"
            innerRadius="70%" outerRadius="100%"
            barSize={14}
            data={data}
            startAngle={180}
            endAngle={0}
          >
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar background dataKey="value" cornerRadius={8} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center mt-6">
          <span className={`font-mono text-3xl font-bold ${config.text}`}>{score}</span>
          <span className="text-xs text-slate-500 font-medium">Risk Score</span>
        </div>
      </div>
      <span className={`${config.badge} mt-2`}>
        <config.icon size={12} />
        {verdict}
      </span>
    </div>
  );
}

function RedFlagItem({ flag }: { flag: RedFlag }) {
  const [open, setOpen] = useState(false);
  const severityStyles = {
    high: 'text-red-600 bg-red-50 border-red-200',
    medium: 'text-amber-600 bg-amber-50 border-amber-200',
    low: 'text-blue-600 bg-blue-50 border-blue-200',
  };

  return (
    <div className={`border rounded-xl overflow-hidden ${severityStyles[flag.severity]}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 text-left hover:opacity-90 transition-opacity"
      >
        <XCircle size={16} className="shrink-0" />
        <div className="flex-1 min-w-0">
          <span className="text-sm font-semibold">{flag.flag}</span>
          <span className="ml-2 text-xs opacity-70 font-medium">{flag.category}</span>
        </div>
        <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full border ${severityStyles[flag.severity]}`}>
          {flag.severity}
        </span>
        {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>
      {open && (
        <div className="px-4 pb-4 pt-0">
          <div className="flex items-start gap-2 bg-white/60 rounded-lg p-3">
            <Info size={14} className="shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed">{flag.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}

const exampleListings = [
  {
    id: 'example-001',
    label: 'High Risk Example',
    text: 'Earn $6000/month working from home! No experience needed. Data entry specialist role. Act fast — limited slots available. Message us on WhatsApp immediately. Purchase your starter kit for $150 to begin.',
  },
  {
    id: 'example-002',
    label: 'Medium Risk Example',
    text: 'Remote customer service role. Flexible hours. Good pay for the right candidate. Contact us on Telegram for more details. We are looking for motivated individuals to join our growing team.',
  },
  {
    id: 'example-003',
    label: 'Low Risk Example',
    text: 'Junior Marketing Executive at Sunrise Digital Pte Ltd. 1–2 years experience preferred. Degree in Marketing or related field. Submit your resume to careers@sunrisedigital.com. Shortlisted candidates will be invited for a formal interview within 2 weeks.',
  },
];

export default function CheckerForm() {
  const [inputType, setInputType] = useState<'text' | 'url'>('text');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const { register, handleSubmit, setValue, watch, formState: { errors }, reset } = useForm<FormData>({
    defaultValues: { inputType: 'text', jobText: '', jobUrl: '' },
  });

  const jobTextValue = watch('jobText');

  useEffect(() => {
    setCharCount(jobTextValue?.length || 0);
  }, [jobTextValue]);

  const onSubmit = async (data: FormData) => {
    const textToAnalyze = inputType === 'text' ? data.jobText : data.jobUrl;
    if (!textToAnalyze?.trim()) return;

    setAnalyzing(true);
    setResult(null);

    // Backend integration: POST /api/analyze-job { text: textToAnalyze }
    await new Promise((r) => setTimeout(r, 2200));

    const analysis = analyzeJobListing(textToAnalyze);
    setResult(analysis);
    setAnalyzing(false);

    if (analysis.verdict === 'HIGH RISK') {
      toast.error('High risk listing detected! Do not apply or share personal info.');
    } else if (analysis.verdict === 'MEDIUM RISK') {
      toast.warning('Medium risk detected. Proceed with caution and verify independently.');
    } else {
      toast.success('Analysis complete. This listing appears relatively safe.');
    }
  };

  const handleReset = () => {
    reset();
    setResult(null);
    setCharCount(0);
  };

  const loadExample = (text: string) => {
    setValue('jobText', text);
    setInputType('text');
  };

  return (
    <section className="py-12">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          {/* Form panel */}
          <div className="xl:col-span-3">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {/* Input type tabs */}
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setInputType('text')}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-colors ${
                    inputType === 'text' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <ClipboardPaste size={16} />
                  Paste Job Text
                </button>
                <button
                  onClick={() => setInputType('url')}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 text-sm font-semibold transition-colors ${
                    inputType === 'url' ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <Link2 size={16} />
                  Paste Job URL
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-6">
                {inputType === 'text' ? (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Job Listing Text
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <p className="text-xs text-slate-400 mb-2">
                      Paste the full job description, recruiter message, or any job-related text you want to verify.
                    </p>
                    <textarea
                      {...register('jobText', {
                        validate: (v) => inputType !== 'text' || (v && v.trim().length >= 30) || 'Please paste at least 30 characters of job listing text',
                      })}
                      placeholder="e.g. We are looking for a Data Entry Specialist to work from home. Earn $5,000/month with no experience required. Contact us on WhatsApp to start immediately..."
                      rows={10}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none leading-relaxed"
                    />
                    <div className="flex items-center justify-between mt-1">
                      {errors.jobText ? (
                        <p className="text-red-500 text-xs">{errors.jobText.message}</p>
                      ) : (
                        <p className="text-xs text-slate-400">Minimum 30 characters for accurate analysis</p>
                      )}
                      <span className={`text-xs font-mono ${charCount < 30 ? 'text-red-400' : 'text-slate-400'}`}>
                        {charCount} chars
                      </span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                      Job Listing URL
                      <span className="ml-1 text-red-500">*</span>
                    </label>
                    <p className="text-xs text-slate-400 mb-2">
                      Paste the direct URL to the job posting from any job board, company website, or social media.
                    </p>
                    <div className="relative">
                      <Link2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="url"
                        {...register('jobUrl', {
                          validate: (v) => inputType !== 'url' || (v && v.trim().length > 0) || 'Please enter a valid job URL',
                        })}
                        placeholder="https://www.jobstreet.com.sg/job/12345678"
                        className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                    </div>
                    {errors.jobUrl && <p className="text-red-500 text-xs mt-1">{errors.jobUrl.message}</p>}
                    <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                      <Info size={11} />
                      Supported: LinkedIn, JobStreet, Indeed, MyCareersFuture, Jobstore, company websites
                    </p>
                  </div>
                )}

                {/* Example loaders */}
                <div className="mt-4">
                  <p className="text-xs text-slate-500 font-medium mb-2">Try an example:</p>
                  <div className="flex flex-wrap gap-2">
                    {exampleListings.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => loadExample(ex.text)}
                        className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-medium rounded-lg transition-colors"
                      >
                        {ex.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button
                    type="submit"
                    disabled={analyzing}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 active:scale-95 text-white font-bold rounded-xl transition-all duration-150"
                  >
                    {analyzing ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        Analyzing listing...
                      </>
                    ) : (
                      <>
                        <Search size={18} />
                        Analyze This Listing
                      </>
                    )}
                  </button>
                  {result && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-4 py-3.5 border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold rounded-xl transition-all"
                    >
                      <RotateCcw size={17} />
                    </button>
                  )}
                </div>
              </form>

              {/* Analyzing state */}
              {analyzing && (
                <div className="px-6 pb-6">
                  <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Loader2 size={16} className="animate-spin text-blue-600" />
                      <span className="text-sm font-semibold text-blue-700">Running analysis...</span>
                    </div>
                    <div className="space-y-2">
                      {[
                        'Checking payment request patterns...',
                        'Verifying salary range against market data...',
                        'Scanning contact method legitimacy...',
                        'Matching against 320+ known scam signatures...',
                      ].map((step, i) => (
                        <div key={`scan-step-${i}`} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                          <span className="text-xs text-blue-600">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results panel */}
          <div className="xl:col-span-2">
            {!result && !analyzing && (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 flex flex-col items-center justify-center text-center h-full min-h-[320px]">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                  <Search size={28} className="text-slate-400" />
                </div>
                <h3 className="font-bold text-slate-700 text-lg mb-2">Results Appear Here</h3>
                <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
                  Paste a job listing or URL on the left and click "Analyze This Listing" to see your risk verdict.
                </p>
              </div>
            )}

            {result && !analyzing && (
              <div className="space-y-5 fade-in-up">
                {/* Verdict card */}
                <div className={`rounded-2xl border-2 p-6 ${verdictConfig[result.verdict].bg} ${verdictConfig[result.verdict].border}`}>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Analysis Complete</p>
                      <h3 className="font-bold text-slate-800 text-base">Job Listing Verdict</h3>
                    </div>
                    <RiskGauge score={result.score} verdict={result.verdict} />
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{result.summary}</p>

                  <div className={`p-3 rounded-xl border ${verdictConfig[result.verdict].border} bg-white/60`}>
                    <p className="text-xs font-bold text-slate-700 mb-1">Recommendation:</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{result.recommendation}</p>
                  </div>
                </div>

                {/* Red flags */}
                {result.redFlags.length > 0 && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                      <AlertTriangle size={15} className="text-red-500" />
                      Red Flags Detected ({result.redFlags.length})
                    </h4>
                    <div className="space-y-2.5">
                      {result.redFlags.map((flag) => (
                        <RedFlagItem key={flag.id} flag={flag} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Green flags */}
                {result.greenFlags.length > 0 && (
                  <div className="bg-white rounded-2xl border border-slate-200 p-5">
                    <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                      <CheckCircle size={15} className="text-green-500" />
                      Positive Indicators ({result.greenFlags.length})
                    </h4>
                    <div className="space-y-2">
                      {result.greenFlags.map((flag, i) => (
                        <div key={`gf-${i}`} className="flex items-center gap-2">
                          <CheckCircle size={13} className="text-green-500 shrink-0" />
                          <span className="text-xs text-slate-600">{flag}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-3">
                  <button
                    onClick={() => toast.info('Report form opened. Thank you for helping protect others!')}
                    className="flex-1 flex items-center justify-center gap-2 py-3 border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-sm font-semibold rounded-xl transition-all active:scale-95"
                  >
                    <Flag size={15} />
                    Report This Listing
                  </button>
                  <button
                    onClick={() => {
                      // Backend integration: generate shareable result link
                      toast.success('Result link copied to clipboard!');
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 border border-slate-200 hover:bg-slate-50 text-slate-600 text-sm font-semibold rounded-xl transition-all active:scale-95"
                  >
                    <Share2 size={15} />
                    Share Result
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}