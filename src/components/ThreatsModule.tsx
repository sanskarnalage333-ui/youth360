import React, { useState } from 'react';
import {
  Users,
  Smartphone,
  Home,
  Flame,
  ShieldAlert,
  Compass,
  ArrowRight,
  ExternalLink,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { SIX_MAJOR_THREATS } from '../data/threatsData';
import { ThreatCategory } from '../types';
import { IMAGES } from '../data/assets';

export const ThreatsModule: React.FC = () => {
  const [selectedThreat, setSelectedThreat] = useState<ThreatCategory>(SIX_MAJOR_THREATS[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'mechanisms' | 'perspectives' | 'solutions'>('overview');

  const getThreatIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Home':
        return <Home className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      default:
        return <AlertCircle className="w-5 h-5" />;
    }
  };

  return (
    <section id="threats" className="py-16 lg:py-24 bg-[#080d19] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 02</span>
            <span aria-hidden="true">·</span>
            <span>Critical Socio-Psychological Threats</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            The Six Major Threats: Analyzing the Pressures
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            The objective is not to blame youth, parents, or society. The objective is to understand root causes, 
            analyze verified evidence, explore contrasting perspectives, and forge actionable structural solutions.
          </p>
        </div>

        {/* Threat Selection Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {SIX_MAJOR_THREATS.map((threat) => {
            const isSelected = selectedThreat.id === threat.id;
            return (
              <button
                key={threat.id}
                onClick={() => {
                  setSelectedThreat(threat);
                  setActiveTab('overview');
                }}
                className={`p-4 rounded-xl text-left transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 border-orange-500 shadow-md ring-1 ring-orange-500/50'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-orange-400' : 'text-slate-500'}`}>
                    THREAT {threat.number}
                  </span>
                  <div className={`${isSelected ? 'text-orange-400' : 'text-slate-400'}`}>
                    {getThreatIcon(threat.iconName)}
                  </div>
                </div>
                <h3 className="text-xs font-bold text-white line-clamp-2 mb-1">
                  {threat.title}
                </h3>
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-tight">
                  {threat.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Threat Deep Investigation Panel */}
        <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 lg:p-8 space-y-8 shadow-2xl">
          {/* Header of Inspector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">
                <span>Threat {selectedThreat.number} Investigation</span>
                <span aria-hidden="true">·</span>
                <span className="text-emerald-400">Verified Evidence & Solutions</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                {selectedThreat.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                {selectedThreat.tagline}
              </p>
            </div>

            {/* Inner Inspector Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-lg border border-slate-800 shrink-0">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === 'overview' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Overview & Evidence
              </button>
              <button
                onClick={() => setActiveTab('mechanisms')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === 'mechanisms' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Roots & Psychology
              </button>
              <button
                onClick={() => setActiveTab('perspectives')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === 'perspectives' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                3 Perspectives
              </button>
              <button
                onClick={() => setActiveTab('solutions')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === 'solutions' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Practical Solutions
              </button>
            </div>
          </div>

          {/* TAB 1: Overview & Evidence */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">1. Detailed Phenomenon Explanation</h4>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {selectedThreat.summary}
                    </p>
                  </div>

                  {/* Real World Case Study */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                    <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wide mb-2">
                      <BookOpen className="w-4 h-4" />
                      <span>Case Investigation: {selectedThreat.realWorldExample.title}</span>
                    </div>
                    <div className="space-y-2 text-xs text-slate-300">
                      <p><strong className="text-white">Context:</strong> {selectedThreat.realWorldExample.context}</p>
                      <p><strong className="text-white">Documented Impact:</strong> {selectedThreat.realWorldExample.impact}</p>
                    </div>
                  </div>

                  {/* Academic Studies */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Academic Research Citations</h4>
                    <div className="space-y-3">
                      {selectedThreat.academicResearch.map((res, i) => (
                        <div key={i} className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs">
                          <div className="font-semibold text-white mb-0.5">{res.institution}</div>
                          <div className="text-slate-400 italic mb-1.5">{res.citation}</div>
                          <div className="text-slate-200">{res.finding}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Verified Statistical Evidence & Consequences */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Verified Statistical Evidence</h4>
                    <div className="space-y-3">
                      {selectedThreat.verifiedEvidence.map((ev, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                          <div className="text-xs text-slate-400 mb-1">{ev.metric}</div>
                          <div className="text-xl font-bold text-orange-400 tabular-nums">{ev.value}</div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-800/80">
                            <span>{ev.source}</span>
                            <span className="font-mono">{ev.year}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Short and Long Term Consequences */}
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Consequences Continuum</h4>
                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="font-bold text-amber-400 block mb-1">Short-Term Impact (6–18 Months):</span>
                        <ul className="list-disc list-inside space-y-1 text-slate-300">
                          {selectedThreat.consequences.shortTerm.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-2 border-t border-slate-800/80">
                        <span className="font-bold text-red-400 block mb-1">Long-Term Impact (5–15 Years):</span>
                        <ul className="list-disc list-inside space-y-1 text-slate-300">
                          {selectedThreat.consequences.longTerm.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Roots & Psychology */}
          {activeTab === 'mechanisms' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in duration-200">
              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Systemic Root Causes
                </div>
                <div className="space-y-3">
                  {selectedThreat.rootCauses.map((cause, i) => (
                    <div key={i} className="flex gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="w-5 h-5 rounded-full bg-orange-500/10 text-orange-400 font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-slate-200 leading-relaxed">{cause}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Psychological & Cognitive Mechanisms
                </div>
                <div className="space-y-3">
                  {selectedThreat.psychologicalMechanisms.map((mech, i) => (
                    <div key={i} className="flex gap-3 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-slate-200 leading-relaxed">{mech}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 3 Perspectives */}
          {activeTab === 'perspectives' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <p className="text-xs text-slate-400">
                To solve deep social challenges, we must analyze the lived reality of every stakeholder without judgment.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-orange-400 uppercase tracking-wider">
                    <Users className="w-4 h-4" />
                    <span>The Youth Perspective</span>
                  </div>
                  <blockquote className="text-xs text-slate-200 italic leading-relaxed">
                    {selectedThreat.perspectives.youth}
                  </blockquote>
                  <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800/80">
                    Driven by search for agency, peer connection & social belonging.
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                    <Home className="w-4 h-4" />
                    <span>The Parental Perspective</span>
                  </div>
                  <blockquote className="text-xs text-slate-200 italic leading-relaxed">
                    {selectedThreat.perspectives.parent}
                  </blockquote>
                  <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800/80">
                    Rooted in protection, financial security anxiety & historic scarcity.
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <Compass className="w-4 h-4" />
                    <span>The Societal & Institutional View</span>
                  </div>
                  <blockquote className="text-xs text-slate-200 italic leading-relaxed">
                    {selectedThreat.perspectives.societal}
                  </blockquote>
                  <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-800/80">
                    Focuses on civic cohesion, national productivity & civilizational stability.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Practical Solutions */}
          {activeTab === 'solutions' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {selectedThreat.solutions.map((sol, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                    <div className="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider">
                      {sol.targetGroup}
                    </div>
                    <div className="text-xs font-bold text-white">{sol.title}</div>
                    <div className="text-xs text-slate-300 leading-relaxed">{sol.action}</div>
                  </div>
                ))}
              </div>

              {/* Direct references footer */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                <span className="text-slate-400">Direct Official References:</span>
                <div className="flex flex-wrap gap-4">
                  {selectedThreat.references.map((ref, i) => (
                    <a
                      key={i}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-orange-400 hover:text-orange-300 transition-colors"
                    >
                      <span>{ref.title}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
