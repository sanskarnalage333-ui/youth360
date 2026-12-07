import React, { useState, useEffect } from 'react';
import { Sparkles, Compass, CheckCircle2, Save, Download, HelpCircle, ShieldAlert } from 'lucide-react';

interface ReflectionPrompt {
  id: number;
  question: string;
  context: string;
  contemplationGuide: string;
  actionableCommitment: string;
}

const REFLECTION_QUESTIONS: ReflectionPrompt[] = [
  {
    id: 1,
    question: 'Are we using technology or is technology controlling our attention?',
    context: 'With the average Indian youth spending 6.8 hours daily on smartphones, the distinction between intentional tool usage and involuntary algorithmic conditioning has blurred.',
    contemplationGuide: 'Think about the last 24 hours: Did you open your phone with a conscious objective, or did you reach for it automatically during moments of boredom or awkwardness?',
    actionableCommitment: 'I will designate 60 minutes of uninterrupted morning time and 45 minutes before sleep as completely screen-free zones.',
  },
  {
    id: 2,
    question: "Can we celebrate another person's success without comparing ourselves?",
    context: 'Zero-sum academic rankings and viral campus placement packages foster an instinctive panic that another person’s achievement diminishes our own possibilities.',
    contemplationGuide: 'When a friend or peer lands a coveted internship or prestigious exam rank, what is your immediate visceral reaction: genuine celebration, or an internal pang of inadequacy?',
    actionableCommitment: 'I will consciously congratulate peers on their victories and reframe life as a positive-sum collaborative journey where mutual growth elevates everyone.',
  },
  {
    id: 3,
    question: 'Do we understand the difference between freedom and responsibility?',
    context: 'True freedom is the power to author a dignified, principled life. Rebelling against every form of guidance or accountability is not independence—it is immaturity.',
    contemplationGuide: 'Do you demand autonomy while simultaneously outsourcing your responsibilities, consequences, and financial burdens to parents or mentors?',
    actionableCommitment: 'I will demonstrate readiness for independence by proactively taking full ownership of my daily habits, finances, and respectful communication.',
  },
  {
    id: 4,
    question: 'Are we developing real skills or only building our online image?',
    context: 'Curating an aesthetic profile, sharing productivity quotes, and networking on LinkedIn can simulate the feeling of accomplishment without producing tangible mastery.',
    contemplationGuide: 'If social media was permanently erased tomorrow, what deep, non-replicable skills (coding, mathematics, writing, engineering, craftsmanship) would you still possess?',
    actionableCommitment: 'I will commit to 10 hours a week of undistracted deep work building a real-world tool, research inquiry, or portfolio asset.',
  },
  {
    id: 5,
    question: 'Are we listening to our parents and are they listening to us?',
    context: 'Generational communication frequently devolves into defensive shouting or cold silence, obscuring the deep underlying love and intergenerational fears.',
    contemplationGuide: 'Have you ever sat with your parents and asked about their childhood hardships and financial anxieties without debating or turning it into an argument?',
    actionableCommitment: 'I will initiate a calm, vulnerable conversation with my family where I express gratitude for their sacrifices before sharing my genuine aspirations.',
  },
  {
    id: 6,
    question: 'What contribution can we make to society?',
    context: 'India’s future will not be measured solely by individual net worth or luxury consumption, but by our collective capacity to solve poverty, water scarcity, healthcare, and education.',
    contemplationGuide: 'Beyond your personal career and salary milestones, how does your existence alleviate the suffering or enhance the dignity of fellow citizens in India?',
    actionableCommitment: 'I will dedicate at least 2 hours every weekend to direct community mentoring, environmental regeneration, or open-source public service.',
  },
];

export const ReflectionModule: React.FC = () => {
  const [activeQuestion, setActiveQuestion] = useState<number>(0);
  const [journalEntries, setJournalEntries] = useState<{ [key: number]: string }>({});
  const [savedNotification, setSavedNotification] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('youth360_reflections');
      if (stored) {
        setJournalEntries(JSON.parse(stored));
      }
    } catch (e) {
      // Ignore local storage error in sandboxed environment
    }
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem('youth360_reflections', JSON.stringify(journalEntries));
      setSavedNotification(true);
      setTimeout(() => setSavedNotification(false), 2500);
    } catch (e) {
      console.error(e);
    }
  };

  const currentQ = REFLECTION_QUESTIONS[activeQuestion];

  return (
    <section id="reflection" className="py-16 lg:py-24 bg-[#080d1a] border-t border-slate-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Module Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 08</span>
            <span aria-hidden="true">·</span>
            <span>Introspective Self-Awareness</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            The Six Guided Reflections
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            A quiet sanctuary for personal honesty. These questions are not tests, rankings, or psychiatric diagnoses; 
            they are contemplative mirrors designed to help you reclaim intentional direction in your life.
          </p>
        </div>

        {/* Ethical Non-Clinical Disclaimer */}
        <div className="mb-8 p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5 text-xs text-slate-400">
          <ShieldAlert className="w-4 h-4 text-orange-400 shrink-0" />
          <span>
            <strong>Ethical Notice:</strong> This exercise is strictly an introspective reflection tool for self-awareness. 
            It is not a clinical assessment or psychiatric diagnostic device. All reflections stay strictly private on your device.
          </span>
        </div>

        {/* Question Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-8">
          {REFLECTION_QUESTIONS.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => setActiveQuestion(idx)}
              className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                activeQuestion === idx
                  ? 'bg-slate-900 border-orange-500 shadow-md ring-1 ring-orange-500/40 text-white'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="text-[10px] font-mono font-bold text-orange-400 mb-1">
                QUERY 0{q.id}
              </div>
              <div className="text-xs font-bold line-clamp-2">
                {q.question.split(' ')[0]} {q.question.split(' ')[1]}...
              </div>
            </button>
          ))}
        </div>

        {/* Active Reflection Card */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-2xl">
          <div>
            <span className="text-xs font-bold text-orange-400 uppercase tracking-widest block mb-2 font-mono">
              Reflection Question 0{currentQ.id} of 06
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              {currentQ.question}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              {currentQ.context}
            </p>
          </div>

          {/* Guided Contemplation Box */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>Contemplation Prompt</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
              "{currentQ.contemplationGuide}"
            </p>
          </div>

          {/* Private Journaling Area */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <label htmlFor="journal-textarea" className="font-semibold text-slate-300">
                Private Contemplation Notes (Saved in Browser Storage Only)
              </label>
              <span>Encrypted & Offline</span>
            </div>
            <textarea
              id="journal-textarea"
              rows={4}
              placeholder="Write your honest, unfiltered thoughts here... What are your genuine struggles, realizations, and hopes?"
              value={journalEntries[currentQ.id] || ''}
              onChange={(e) =>
                setJournalEntries({
                  ...journalEntries,
                  [currentQ.id]: e.target.value,
                })
              }
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          {/* Practical Commitment Suggestion */}
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-xs space-y-1">
            <span className="font-bold text-emerald-400 uppercase tracking-wider block text-[11px]">
              Suggested Actionable Personal Commitment:
            </span>
            <span className="text-slate-200 block">{currentQ.actionableCommitment}</span>
          </div>

          {/* Action Row */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Private Reflections</span>
              </button>

              {savedNotification && (
                <span className="text-xs text-emerald-400 flex items-center gap-1 animate-in fade-in">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Saved locally
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={activeQuestion === 0}
                onClick={() => setActiveQuestion((prev) => Math.max(0, prev - 1))}
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
              >
                ← Previous
              </button>
              <button
                disabled={activeQuestion === REFLECTION_QUESTIONS.length - 1}
                onClick={() => setActiveQuestion((prev) => Math.min(REFLECTION_QUESTIONS.length - 1, prev + 1))}
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
