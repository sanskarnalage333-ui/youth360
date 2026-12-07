import React, { useState } from 'react';
import { ROOT_CAUSE_FACTORS } from '../data/rootCauseData';
import { SIX_MAJOR_THREATS } from '../data/threatsData';
import { RootCauseFactor, ThreatCategory } from '../types';
import { Network, AlertCircle, CheckCircle2, HelpCircle, ArrowRight, GitMerge, Info } from 'lucide-react';

export const RootCauseEngine: React.FC = () => {
  const [selectedFactorId, setSelectedFactorId] = useState<string>(ROOT_CAUSE_FACTORS[0].id);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const selectedFactor = ROOT_CAUSE_FACTORS.find((f) => f.id === selectedFactorId) || ROOT_CAUSE_FACTORS[0];

  const filteredFactors = filterCategory === 'all'
    ? ROOT_CAUSE_FACTORS
    : ROOT_CAUSE_FACTORS.filter((f) => f.category === filterCategory);

  const getThreatTitle = (threatId: string) => {
    const t = SIX_MAJOR_THREATS.find((item) => item.id === threatId);
    return t ? t.title : threatId;
  };

  const getEvidenceBadge = (strength: string) => {
    switch (strength) {
      case 'Established Evidence':
        return (
          <span className="text-[11px] font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 border border-emerald-500/20">
            <CheckCircle2 className="w-3 h-3" />
            Established Evidence
          </span>
        );
      case 'Emerging Research':
        return (
          <span className="text-[11px] font-medium text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 border border-amber-500/20">
            <Info className="w-3 h-3" />
            Emerging Research
          </span>
        );
      default:
        return (
          <span className="text-[11px] font-medium text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 border border-purple-500/20">
            <HelpCircle className="w-3 h-3" />
            Active Hypothesis
          </span>
        );
    }
  };

  return (
    <section id="root-causes" className="py-16 lg:py-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Module Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 03</span>
            <span aria-hidden="true">·</span>
            <span>Causal Network Modeling</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            The Root Cause Analysis Engine
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Uncovering the interconnected systemic engines behind youth struggles. 
            Interactive causal mapping distinguishing verified causation from correlation.
          </p>
        </div>

        {/* Methodology Guardrail Notice */}
        <div className="mb-8 p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3 text-xs text-slate-300">
          <AlertCircle className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-white block">Epistemological & Methodological Guardrail:</span>
            <span>
              In behavioral and social sciences, correlation does not equate to direct causation. 
              Each node in this engine classifies evidence strength based on longitudinal peer-reviewed empirical studies (NIMHANS, ICMR, Lancet, CSDS) versus associative hypotheses.
            </span>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs text-slate-400 font-medium mr-2">Filter Factors:</span>
          {['all', 'family', 'education', 'economy', 'digital', 'culture', 'psychology'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors capitalize cursor-pointer ${
                filterCategory === cat
                  ? 'bg-orange-500 text-white font-semibold shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat === 'all' ? 'All Factors' : cat}
            </button>
          ))}
        </div>

        {/* Interactive Engine Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Root Cause Nodes */}
          <div className="lg:col-span-5 space-y-2.5 max-h-[580px] overflow-y-auto pr-2">
            {filteredFactors.map((factor) => {
              const isSelected = factor.id === selectedFactor.id;
              return (
                <div
                  key={factor.id}
                  onClick={() => setSelectedFactorId(factor.id)}
                  className={`p-4 rounded-xl text-left transition-all border cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 border-orange-500 shadow-md ring-1 ring-orange-500/40'
                      : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-white line-clamp-1">{factor.name}</span>
                    <span className="text-[10px] uppercase font-mono text-slate-400 shrink-0">{factor.category}</span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {factor.description}
                  </p>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-800/70">
                    <span>{factor.evidenceStrength}</span>
                    <span className="text-orange-400 font-medium">{factor.threatLinks.length} Threats Linked</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Node Connection Detail & Causation Analysis */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <div className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1">
                  Root Cause Node Inspector
                </div>
                <h3 className="text-xl font-bold text-white">{selectedFactor.name}</h3>
              </div>
              <div>{getEvidenceBadge(selectedFactor.evidenceStrength)}</div>
            </div>

            <div className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800/80">
              {selectedFactor.description}
            </div>

            {/* Correlation vs Causation Analysis Box */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wide">
                <GitMerge className="w-4 h-4" />
                <span>Correlation vs. Causation Analysis</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {selectedFactor.correlationVsCausationNote}
              </p>
            </div>

            {/* Linked Threats Map */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Directly Compounded Threat Vectors
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedFactor.threatLinks.map((threatId) => (
                  <div key={threatId} className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center gap-2 text-xs">
                    <ArrowRight className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                    <span className="font-semibold text-white">{getThreatTitle(threatId)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Systemic Intervention Pathway */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wide">
                <CheckCircle2 className="w-4 h-4" />
                <span>Targeted Systemic Intervention</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {selectedFactor.systemicIntervention}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
