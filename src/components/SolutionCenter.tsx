import React, { useState } from 'react';
import { STAKEHOLDER_SOLUTIONS, PROBLEM_SOLUTION_MAPPINGS } from '../data/solutionsData';
import { Sparkles, HeartHandshake, GraduationCap, Building2, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export const SolutionCenter: React.FC = () => {
  const [activeStakeholder, setActiveStakeholder] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'framework' | 'comparison'>('framework');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-orange-400" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-amber-400" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-emerald-400" />;
      case 'Building2':
        return <Building2 className="w-5 h-5 text-blue-400" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-slate-400" />;
    }
  };

  const currentStakeholder = STAKEHOLDER_SOLUTIONS[activeStakeholder];

  return (
    <section id="solutions" className="py-16 lg:py-24 bg-[#070c18] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Module Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 04</span>
            <span aria-hidden="true">·</span>
            <span>Multi-Stakeholder Blueprint</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            The Solution Centre: Practical Roadmaps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Diagnosing problems is only half the duty. Transforming India’s demographic potential demands 
            actionable frameworks for youth, parents, educators, and national institutions.
          </p>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2 mb-10">
          <button
            onClick={() => setViewMode('framework')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'framework'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Stakeholder Action Frameworks
          </button>
          <button
            onClick={() => setViewMode('comparison')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'comparison'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            Problem-to-Solution Matrix
          </button>
        </div>

        {viewMode === 'framework' ? (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Stakeholder Tabs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {STAKEHOLDER_SOLUTIONS.map((stk, index) => {
                const isSelected = activeStakeholder === index;
                return (
                  <button
                    key={stk.stakeholder}
                    onClick={() => setActiveStakeholder(index)}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 border-orange-500 shadow-md ring-1 ring-orange-500/40'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="mb-2">{getIcon(stk.icon)}</div>
                    <div className="text-xs font-bold text-white mb-0.5">{stk.stakeholder}</div>
                    <div className="text-[11px] text-slate-400 truncate">{stk.impactMetric}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Framework Detail Card */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <div className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">
                    Direct Action Framework · {currentStakeholder.stakeholder}
                  </div>
                  <h3 className="text-xl font-bold text-white">{currentStakeholder.tagline}</h3>
                </div>
                <div className="text-xs text-emerald-400 font-semibold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 w-fit">
                  {currentStakeholder.impactMetric}
                </div>
              </div>

              {/* Pillars Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentStakeholder.corePillars.map((pillar, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-white">{pillar.title}</h4>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">{pillar.description}</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800/80 text-[11px] text-emerald-300 leading-normal">
                      <strong className="text-white block mb-0.5">Concrete Action Protocol:</strong>
                      {pillar.practicalAction}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Problem-to-Solution Comparison Matrix */
          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden animate-in fade-in duration-200">
            <div className="p-4 sm:p-6 bg-slate-950 border-b border-slate-800">
              <h3 className="text-base font-bold text-white mb-1">
                Comparative Intervention Matrix: Dysfunctional vs. Structural Approaches
              </h3>
              <p className="text-xs text-slate-400">
                Contrasting conventional knee-jerk parental/institutional responses with evidence-based structural reforms.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-4">Threat Vector</th>
                    <th className="p-4 text-red-400">Conventional Dysfunctional Response</th>
                    <th className="p-4 text-emerald-400">Evidence-Based Structural Solution</th>
                    <th className="p-4">Expected Sustainable Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {PROBLEM_SOLUTION_MAPPINGS.map((row) => (
                    <tr key={row.threatId} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-bold text-white whitespace-nowrap">{row.threatTitle}</td>
                      <td className="p-4 text-rose-300/90 max-w-xs">{row.conventionalDysfunctionalResponse}</td>
                      <td className="p-4 text-emerald-300/90 max-w-sm">{row.evidenceBasedStructuralSolution}</td>
                      <td className="p-4 text-slate-300 max-w-xs">{row.expectedOutcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
