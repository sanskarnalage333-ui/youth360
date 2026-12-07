import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, ExternalLink, Info, CheckCircle2, AlertTriangle, Sparkles, TrendingUp, Users } from 'lucide-react';
import { VERIFIED_STATISTICS } from '../data/verifiedStats';
import { IMAGES } from '../data/assets';
import { VerifiedStatistic } from '../types';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [selectedStat, setSelectedStat] = useState<VerifiedStatistic | null>(null);

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-slate-950 via-[#0a101f] to-slate-950">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Kicker - Anti-slop zero pill metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 mb-4">
          <span className="text-orange-400 font-semibold uppercase tracking-wider">National Youth Research Initiative</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span>Verified Data Edition 2024–2026</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-emerald-400">MoSPI, PLFS, NFHS-5 & UNFPA Verified</span>
        </div>

        {/* Hero Title & Subtitle Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]" style={{ textWrap: 'balance' }}>
              INDIA’S YOUTH: <br />
              <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                THE POWER, THE PRESSURE,
              </span>{' '}
              THE FUTURE.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Exploring the opportunities, systemic challenges and civilizational responsibilities of India’s next generation. 
              Grounded in verified statistical evidence, root-cause socio-psychological modeling, and multi-stakeholder solutions.
            </p>

            {/* Central Philosophy Quote Banner */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-200">
              <div className="text-xs uppercase tracking-widest text-orange-400 font-semibold mb-1">
                Central Philosophy
              </div>
              <blockquote className="text-sm sm:text-base font-medium italic text-slate-100">
                "A young population is India's advantage. A responsible young generation will be India's achievement."
              </blockquote>
            </div>

            {/* Interactive CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('threats')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-all shadow-md hover:shadow-orange-500/25 flex items-center gap-2 cursor-pointer"
              >
                <span>Investigate The 6 Threats</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('careers')}
                className="px-5 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-amber-400 to-emerald-400 hover:from-amber-300 hover:to-emerald-300 rounded-lg transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Careers & Job Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('power')}
                className="px-4 py-2.5 text-sm font-medium text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
              >
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span>Demographics</span>
              </button>
            </div>
          </div>

          {/* Hero Visual: Authentic High-Resolution Photograph of Indian Youth */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-900">
              <img
                src={IMAGES.heroYouth}
                alt="Diverse Indian youth innovating in modern robotics laboratory"
                className="w-full h-[340px] sm:h-[400px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-300">
                <div className="font-semibold text-white text-sm mb-0.5">Demographic Vanguard</div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span>371.4M Youth (15–29)</span>
                  <span>·</span>
                  <span>Peaking 2030–2036</span>
                  <span>·</span>
                  <span className="text-emerald-400">Largest in Human History</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Key Statistics Grid */}
        <div className="mt-14 pt-8 border-t border-slate-800/80">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Verified Demographic & Economic Baselines</h2>
              <p className="text-xs text-slate-400">All data points strictly attributed to official national surveys. Click any card to inspect full methodology.</p>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Attributed Sources</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_STATISTICS.slice(0, 4).map((stat) => (
              <div
                key={stat.id}
                onClick={() => setSelectedStat(stat)}
                className="p-4 rounded-xl bg-slate-900/70 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors line-clamp-1">{stat.label}</span>
                  <Info className="w-3.5 h-3.5 text-slate-500 group-hover:text-orange-400 shrink-0 transition-colors" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-extrabold text-white tracking-tight tabular-nums">{stat.value}</span>
                  {stat.unit && <span className="text-xs font-medium text-slate-400">{stat.unit}</span>}
                </div>
                <div className="text-xs text-emerald-400 font-medium line-clamp-1 mb-3">
                  {stat.change}
                </div>
                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="truncate">{stat.sourceOrg.split('(')[0]}</span>
                  <span className="shrink-0">{stat.referenceYear}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Secondary 4 Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {VERIFIED_STATISTICS.slice(4, 8).map((stat) => (
              <div
                key={stat.id}
                onClick={() => setSelectedStat(stat)}
                className="p-4 rounded-xl bg-slate-900/70 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors line-clamp-1">{stat.label}</span>
                  <Info className="w-3.5 h-3.5 text-slate-500 group-hover:text-orange-400 shrink-0 transition-colors" />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-extrabold text-white tracking-tight tabular-nums">{stat.value}</span>
                  {stat.unit && <span className="text-xs font-medium text-slate-400">{stat.unit}</span>}
                </div>
                <div className={`text-xs font-medium line-clamp-1 mb-3 ${stat.changePositive ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {stat.change}
                </div>
                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="truncate">{stat.sourceOrg.split('(')[0]}</span>
                  <span className="shrink-0">{stat.referenceYear}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Verification Modal for Selected Statistic */}
      {selectedStat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl text-slate-200">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <div className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1">
                  Verified Data Citation
                </div>
                <h3 className="text-lg font-bold text-white">{selectedStat.label}</h3>
              </div>
              <button
                onClick={() => setSelectedStat(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 mb-5">
              <div className="text-3xl font-extrabold text-white mb-1 tabular-nums">
                {selectedStat.value} <span className="text-sm font-normal text-slate-400">{selectedStat.unit}</span>
              </div>
              <div className="text-xs text-slate-300">{selectedStat.description}</div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Publishing Authority</span>
                <span className="col-span-2 text-slate-200 font-medium">{selectedStat.sourceOrg}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Reference Year</span>
                <span className="col-span-2 text-slate-200 font-mono">{selectedStat.referenceYear}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Data Collection Window</span>
                <span className="col-span-2 text-slate-200 font-mono">{selectedStat.dataCollectionYear}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Population Definition</span>
                <span className="col-span-2 text-slate-200">{selectedStat.populationDefinition}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Audit & Verification Date</span>
                <span className="col-span-2 text-emerald-400 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {selectedStat.lastVerificationDate}
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 pt-3">
              <a
                href={selectedStat.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-orange-400 hover:text-orange-300 font-medium"
              >
                <span>Access Primary Government Publication</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => setSelectedStat(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors"
              >
                Close Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
