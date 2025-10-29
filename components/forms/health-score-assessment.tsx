'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Download, Linkedin, Loader2, Mail, Share2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { industries } from '@/data/health-score';
import { getIndustryIcon } from '@/lib/icons';
import { currencySymbols, formatCurrency } from '@/lib/utils';
import jsPDF from 'jspdf';

const STORAGE_KEY = 'ramply-health-progress';
const STORAGE_TTL = 1000 * 60 * 60 * 24 * 7;
const currencies = Object.keys(currencySymbols);

type ProgressState = {
  businessName: string;
  email: string;
  currency: string;
  industryId: string;
  answers: Record<string, number>;
  updatedAt: number;
  step: number;
  notes?: string;
};

const scoreLabels = [
  { range: [80, 200], label: 'Excellent', description: 'You are scaling with discipline. Double down on experimentation and expansion.' },
  { range: [60, 79], label: 'Good', description: 'Strong foundations with room to optimize automations and retention loops.' },
  { range: [40, 59], label: 'Needs Improvement', description: 'Tighten processes, dashboards, and engagement plays to unlock growth.' },
  { range: [0, 39], label: 'Critical', description: 'Start with core operations, data visibility, and quick-win automations.' }
];

function getStoredProgress(): ProgressState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ProgressState;
    if (!parsed.updatedAt || Date.now() - parsed.updatedAt > STORAGE_TTL) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch (error) {
    return null;
  }
}

function persistProgress(progress: ProgressState) {
  if (typeof window === 'undefined') return;
  const payload = { ...progress, updatedAt: Date.now() };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function clearProgress() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
}

function categorizeScore(score: number) {
  const match = scoreLabels.find(({ range }) => score >= range[0] && score <= range[1]);
  return match ?? scoreLabels[scoreLabels.length - 1];
}

export function HealthScoreAssessment() {
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [industryId, setIndustryId] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [search, setSearch] = useState('');
  const [showMore, setShowMore] = useState(false);
  const [loadingCurrency, setLoadingCurrency] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [notes, setNotes] = useState('');

  const industry = industries.find((item) => item.id === industryId);
  const questions = industry?.questions ?? [];

  useEffect(() => {
    const stored = getStoredProgress();
    if (stored) {
      setBusinessName(stored.businessName);
      setEmail(stored.email);
      setCurrency(stored.currency);
      setIndustryId(stored.industryId);
      setAnswers(stored.answers ?? {});
      setNotes(stored.notes ?? '');
      setStep(Math.min(stored.step || 1, 2 + (Object.keys(stored.answers ?? {}).length ?? 0)));
    }
  }, []);

  useEffect(() => {
    setLoadingCurrency(true);
    fetch('https://ipapi.co/json/')
      .then((res) => res.json())
      .then((data) => {
        const currencyCode = data?.currency;
        if (currencyCode && currencies.includes(currencyCode)) {
          setCurrency(currencyCode);
        }
      })
      .catch(() => {})
      .finally(() => setLoadingCurrency(false));
  }, []);

  useEffect(() => {
    const progress: ProgressState = {
      businessName,
      email,
      currency,
      industryId,
      answers,
      notes,
      updatedAt: Date.now(),
      step
    };
    if (businessName || email || industryId) {
      persistProgress(progress);
    }
  }, [businessName, email, currency, industryId, answers, step, notes]);

  const currentQuestionIndex = step - 3;
  const currentQuestion = questions[currentQuestionIndex];
  const totalPossiblePoints = questions.length * 20;
  const totalScore = Object.values(answers).reduce((sum, value) => sum + value, 0);
  const scorePercentage = totalPossiblePoints ? Math.round((totalScore / totalPossiblePoints) * 100) : 0;
  const category = categorizeScore(scorePercentage);

  useEffect(() => {
    if (step === 3 && questions.length === 0) {
      setStep(2);
    }
  }, [step, questions.length]);

  const filteredIndustries = useMemo(() => {
    const term = search.toLowerCase().trim();
    return industries.filter((item) => item.name.toLowerCase().includes(term));
  }, [search]);

  const handleNext = () => {
    if (step === 1) {
      if (!businessName || !email) return;
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!industryId) return;
      setStep(3);
      return;
    }
    if (step >= 3) {
      if (currentQuestionIndex < questions.length - 1) {
        setStep((prev) => prev + 1);
      } else {
        clearProgress();
        setStep(questions.length + 3);
      }
    }
  };

  const handleBack = () => {
    if (step <= 1) return;
    if (step === 3) {
      setStep(2);
    } else {
      setStep((prev) => prev - 1);
    }
  };

  const handleAnswer = (questionId: string, points: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: points }));
  };

  const shareMessage = `Ramply Health Score: ${scorePercentage}% (${category.label}). See recommendations from Ramply Work.`;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://www.ramplywork.com/health-score';

  const handleDownloadPdf = () => {
    if (!industry) return;
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('Ramply Health Score Report', 14, 20);
    doc.setFontSize(12);
    doc.text(`Business: ${businessName}`, 14, 32);
    doc.text(`Email: ${email}`, 14, 40);
    doc.text(`Industry: ${industry.name}`, 14, 48);
    doc.text(`Score: ${scorePercentage}% (${category.label})`, 14, 56);
    doc.text('Recommendations:', 14, 66);

    let y = 74;
    industry.questions.forEach((question) => {
      const answerPoints = answers[question.id];
      doc.text(`${question.prompt} - ${answerPoints ?? 0} pts`, 14, y);
      y += 6;
      const lines = doc.splitTextToSize(question.recommendation, 180);
      doc.text(lines, 18, y);
      y += lines.length * 6 + 2;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    if (notes) {
      const lines = doc.splitTextToSize(`Notes: ${notes}`, 180);
      doc.text(lines, 14, y);
    }

    doc.save(`Ramply-Health-Score-${businessName || 'report'}.pdf`);
  };

  const handleSendEmail = async () => {
    if (!industry) return;
    setSendingEmail(true);
    try {
      await fetch('/api/health-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName,
          email,
          industry: industry.name,
          score: scorePercentage,
          category: category.label,
          notes,
          recommendations: industry.questions.map((question) => ({
            question: question.prompt,
            recommendation: question.recommendation,
            answer: answers[question.id] ?? 0
          }))
        })
      });
      alert('Report sent! Check your inbox for the summary.');
    } catch (error) {
      alert('Unable to send email. Please try again later.');
    } finally {
      setSendingEmail(false);
    }
  };

  const completed = step > questions.length + 2;

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm md:p-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-primary">Ramply Health Score</p>
          <h1 className="mt-2 text-3xl font-semibold">Industry-tailored assessment</h1>
          <p className="mt-2 text-sm text-foreground/70">
            Step through business inputs, select your industry, and answer benchmarked questions. Progress is saved for 7 days so
            you can resume anytime.
          </p>
        </div>
        <div className="hidden text-sm text-foreground/60 md:block">
          Step {Math.min(step, questions.length + 2)} of {questions.length + 2}
        </div>
      </div>

      {!completed && (
        <div className="mt-8 flex flex-col gap-6">
          {step === 1 && (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Business name</label>
                <Input value={businessName} onChange={(event) => setBusinessName(event.target.value)} placeholder="Acme Co." />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Work email</label>
                <Input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="you@company.com" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Preferred currency</label>
                <div className="flex items-center gap-2">
                  <select
                    className="h-11 w-full rounded-lg border border-emerald-100 bg-white px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60"
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value)}
                  >
                    {currencies.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                  {loadingCurrency && <Loader2 className="h-5 w-5 animate-spin text-primary" />}
                </div>
                <p className="text-xs text-foreground/60">Auto-detected from your location. Adjust anytime.</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Notes (optional)</label>
                <Textarea rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Share context or priorities." />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold">Choose your industry</p>
                  <p className="text-sm text-foreground/70">Start with the most common industries. Use search or show more to find yours.</p>
                </div>
                <Input
                  className="md:w-64"
                  placeholder="Search industries"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {filteredIndustries
                  .filter((item) => item.popular || showMore || search.length > 0)
                  .map((item) => {
                    const Icon = getIndustryIcon(item.icon);
                    const isActive = industryId === item.id;
                    return (
                      <button
                        key={item.id}
                        className={`flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition ${
                          isActive ? 'border-primary bg-primary/10 text-primary' : 'border-emerald-100 bg-white hover:border-primary/60'
                        }`}
                        onClick={() => setIndustryId(item.id)}
                      >
                        <Icon className="h-6 w-6" />
                        <span className="text-sm font-semibold">{item.name}</span>
                      </button>
                    );
                  })}
              </div>
              {!showMore && search.length === 0 && (
                <Button variant="outline" onClick={() => setShowMore(true)}>
                  Show more industries
                </Button>
              )}
            </div>
          )}

          {step >= 3 && step <= questions.length + 2 && currentQuestion && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-primary">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </p>
                <p className="text-sm text-foreground/60">{industry?.name}</p>
              </div>
              <h2 className="text-2xl font-semibold">{currentQuestion.prompt}</h2>
              <div className="grid gap-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = answers[currentQuestion.id] === option.points;
                  return (
                    <button
                      key={option.label}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition ${
                        isSelected ? 'border-primary bg-primary/10 text-primary' : 'border-emerald-100 bg-white hover:border-primary/60'
                      }`}
                      onClick={() => handleAnswer(currentQuestion.id, option.points)}
                    >
                      <span>{option.label}</span>
                      {isSelected && <Check className="h-4 w-4" />}
                    </button>
                  );
                })}
              </div>
              <div className="h-2 w-full rounded-full bg-emerald-100">
                <div className="h-2 rounded-full bg-primary" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }} />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="outline" onClick={handleBack} disabled={step === 1}>
              <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={
                (step === 1 && (!businessName || !email)) ||
                (step === 2 && !industryId) ||
                (step >= 3 && step <= questions.length + 2 && !answers[currentQuestion?.id ?? ''])
              }
            >
              {step >= 3 && currentQuestionIndex === questions.length - 1 ? 'See results' : 'Next'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {completed && industry && (
        <div className="mt-8 space-y-6">
          <div className="flex flex-col gap-3 rounded-3xl bg-primary/10 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-primary">Your health score</p>
              <h2 className="text-4xl font-semibold">{scorePercentage}% · {category.label}</h2>
              <p className="mt-2 text-sm text-foreground/70">{category.description}</p>
            </div>
            <div className="rounded-3xl border border-primary/30 bg-white px-6 py-4 text-sm text-foreground/70">
              <p className="font-semibold text-foreground">Financial context</p>
              <p>Typical lifetime value target: {formatCurrency(1200, currency)}</p>
              <p>Automation ROI goal: {formatCurrency(45000, currency)} annualized</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Recommended actions</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {industry.questions.map((question) => (
                <div key={question.id} className="rounded-2xl border border-emerald-100 bg-white p-4">
                  <p className="text-sm font-semibold text-foreground/80">{question.prompt}</p>
                  <p className="mt-2 text-xs uppercase tracking-wide text-foreground/50">Score: {answers[question.id] ?? 0} / 20</p>
                  <p className="mt-3 text-sm text-foreground/70">{question.recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Share & export</h3>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={handleDownloadPdf}>
                <Download className="mr-2 h-4 w-4" /> Download PDF
              </Button>
              <Button variant="outline" asChild>
                <a href={`https://wa.me/?text=${encodeURIComponent(shareMessage + ' ' + shareUrl)}`} target="_blank" rel="noreferrer">
                  <Share2 className="mr-2 h-4 w-4" /> Share via WhatsApp
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a
                  href={`mailto:?subject=${encodeURIComponent('Ramply Health Score Results')}&body=${encodeURIComponent(
                    shareMessage + '\n\n' + shareUrl
                  )}`}
                >
                  <Mail className="mr-2 h-4 w-4" /> Share via Email
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer">
                  <Linkedin className="mr-2 h-4 w-4" /> Share on LinkedIn
                </a>
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(shareUrl);
                  alert('Link copied to clipboard');
                }}
              >
                <Wand2 className="mr-2 h-4 w-4" /> Copy link
              </Button>
              <Button onClick={handleSendEmail} disabled={sendingEmail}>
                {sendingEmail ? 'Sending…' : 'Email my results'}
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-emerald-100 bg-white p-6 text-sm text-foreground/70">
            <h3 className="text-lg font-semibold text-foreground">Next steps with Ramply Work</h3>
            <p className="mt-2">
              Share your assessment with our team and we will prepare a tailored automation roadmap. We focus on the first 90 days
              of execution—integrations, automations, and engagement plays that generate measurable results.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
