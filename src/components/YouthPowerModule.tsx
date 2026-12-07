import React, { useState } from 'react';
import {
  TrendingUp,
  Globe2,
  Rocket,
  Cpu,
  Zap,
  Award,
  Users2,
  Building,
  Atom,
  Briefcase,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { IMAGES } from '../data/assets';
import { DEMOGRAPHIC_DIVIDEND_TIMELINE } from '../data/analyticsData';

export const YouthPowerModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'demographics' | 'economic' | 'global' | 'frontiers'>('demographics');

  return (
    <section id="power" className="py-16 lg:py-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 01</span>
            <span aria-hidden="true">·</span>
            <span>National Demographic Engine</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            India’s Youth Power: The Demographic Advantage
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            With 371 million people aged 15–29, India commands the largest young workforce in the world. 
            Understanding the structural mechanics of our demographic dividend, economic expansion, and frontier leadership.
          </p>
        </div>

        {/* Interactive Segmented Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl mb-10 w-fit">
          <button
            onClick={() => setActiveTab('demographics')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'demographics'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            A. Demographic Dividend
          </button>
          <button
            onClick={() => setActiveTab('economic')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'economic'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            B. Economic & Startups
          </button>
          <button
            onClick={() => setActiveTab('global')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'global'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            C. Global Impact & STEM
          </button>
          <button
            onClick={() => setActiveTab('frontiers')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
              activeTab === 'frontiers'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            D. Frontier Opportunities
          </button>
        </div>

        {/* Content Tab 1: Demographic Advantage */}
        {activeTab === 'demographics' && (
          <div className="space-y-10 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
                    <span className="font-semibold text-white">Cohort Breakdown (MoSPI 2024 / UNFPA)</span>
                    <span className="text-emerald-400 font-mono">Peaking 2030–2036</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div>
                      <div className="text-xs text-slate-400">Aged 15–24 Cohort</div>
                      <div className="text-xl font-bold text-white tabular-nums">254.2 M</div>
                      <div className="text-[11px] text-slate-500">World's largest adolescent group</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Aged 15–29 Youth</div>
                      <div className="text-xl font-bold text-orange-400 tabular-nums">371.4 M</div>
                      <div className="text-[11px] text-slate-500">27.2% of total population</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Working-Age (15–64)</div>
                      <div className="text-xl font-bold text-emerald-400 tabular-nums">68.4%</div>
                      <div className="text-[11px] text-slate-500">&gt;950 Million productive base</div>
                    </div>
                  </div>
                </div>

                <div className="text-sm text-slate-300 leading-relaxed space-y-3">
                  <p>
                    A <strong className="text-white">Demographic Dividend</strong> occurs when a nation's dependency ratio (ratio of children and elderly to working-age adults) drops significantly. 
                    In India, the dependency ratio dropped from 65.1% in 2001 to under 47% today, and will hit its historic lowest point (~46.2%) around <strong className="text-orange-400">2031</strong>.
                  </p>
                  <p>
                    Unlike Western and East Asian economies aging rapidly (Japan median age 48.6, Germany 45.7, China 39.0), India’s median age is <strong className="text-white">28.7 years</strong>. 
                    This creates an unparalleled surplus of savings, innovation velocity, and economic mobility that will last until approximately 2045–2050.
                  </p>
                </div>

                {/* Country Comparison Table */}
                <div className="overflow-x-auto rounded-lg border border-slate-800">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900 text-slate-400 uppercase text-[10px] tracking-wider">
                      <tr>
                        <th className="p-3">Country</th>
                        <th className="p-3">Median Age</th>
                        <th className="p-3">Youth (15–24) Share</th>
                        <th className="p-3">Demographic Window Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 font-mono">
                      <tr className="bg-orange-500/10 text-white font-medium">
                        <td className="p-3 font-sans">🇮🇳 India</td>
                        <td className="p-3 tabular-nums text-orange-400">28.7 Years</td>
                        <td className="p-3 tabular-nums">18.1% (254M)</td>
                        <td className="p-3 font-sans text-emerald-400">Open & Peaking (2030–36)</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-sans">🇨🇳 China</td>
                        <td className="p-3 tabular-nums">39.0 Years</td>
                        <td className="p-3 tabular-nums">11.4% (161M)</td>
                        <td className="p-3 font-sans text-slate-400">Closed (Rapidly Aging)</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-sans">🇺🇸 United States</td>
                        <td className="p-3 tabular-nums">38.5 Years</td>
                        <td className="p-3 tabular-nums">12.9% (43M)</td>
                        <td className="p-3 font-sans text-slate-400">Mature / Immigrant Supported</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-sans">🇯🇵 Japan</td>
                        <td className="p-3 tabular-nums">48.6 Years</td>
                        <td className="p-3 tabular-nums">9.1% (11M)</td>
                        <td className="p-3 font-sans text-amber-400">Hyper-Aged (Severe Contraction)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Graphic Timeline representation */}
              <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Dividend Window Projections</span>
                  <span className="text-[11px] text-slate-400 font-mono">Census / SRS Models</span>
                </div>
                <div className="space-y-3">
                  {DEMOGRAPHIC_DIVIDEND_TIMELINE.map((item) => (
                    <div key={item.year} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className={`font-mono ${item.year === 2031 ? 'text-orange-400 font-bold' : 'text-slate-300'}`}>
                          Year {item.year} {item.year === 2031 && '(Peak Window)'}
                        </span>
                        <span className="text-slate-400 font-mono tabular-nums">
                          Dependency: {item.dependencyRatio}% · Working: {item.workingAgeShare}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.year === 2031 ? 'bg-gradient-to-r from-orange-500 to-amber-400' : 'bg-slate-600'
                          }`}
                          style={{ width: `${(item.workingAgeShare / 70) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-400 leading-normal">
                  <strong className="text-amber-400">Crucial Historical Lesson:</strong> East Asian "Tigers" (South Korea, Taiwan, Singapore) achieved high-income status precisely by skilling and employing their youth during their 30-year dividend window.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Tab 2: Economic Contribution & Startups */}
        {activeTab === 'economic' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400 mb-3">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">Labour Force Expansion</h3>
                <div className="text-2xl font-extrabold text-orange-400 mb-2 tabular-nums">45.4% LFPR</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Periodic Labour Force Survey (PLFS 2023-24) records an increase from 38.2% in 2017–18. Female rural youth participation grew by 9.4 percentage points.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500">
                  Source: MoSPI PLFS Annual Report 2024
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-3">
                  <Rocket className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">Startup Ecosystem Scale</h3>
                <div className="text-2xl font-extrabold text-emerald-400 mb-2 tabular-nums">142,000+ Startups</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  India is the 3rd largest startup ecosystem globally with 110+ unicorns. Over 48% of recognized startups emerge from Tier-2 and Tier-3 cities founded by youth.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500">
                  Source: DPIIT / Startup India 2024
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 mb-3">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-1">Unemployment Trajectory</h3>
                <div className="text-2xl font-extrabold text-amber-400 mb-2 tabular-nums">10.2% Overall</div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Overall youth unemployment declined from 17.8% (2017) to 10.2% (2024). However, graduate youth unemployment stands at 13.4%, demanding skill realignment.
                </p>
                <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-500">
                  Source: PLFS 2024 Analysis
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Key Economic Drivers Powered by Youth</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                  <div className="font-semibold text-white mb-1">Digital Public Infrastructure</div>
                  <div className="text-slate-400">UPI handles &gt;15 Billion transactions/month, engineered and maintained largely by engineers in their 20s and early 30s.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                  <div className="font-semibold text-white mb-1">Global Capability Centers (GCCs)</div>
                  <div className="text-slate-400">India hosts 1,600+ GCCs employing 1.9M young professionals driving advanced AI, cloud, and core R&D for global Fortune 500s.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                  <div className="font-semibold text-white mb-1">Agritech & Rural Digitization</div>
                  <div className="text-slate-400">Over 3,000 agritech startups founded by young engineers are introducing drone mapping, precision irrigation, and direct market access.</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800/80">
                  <div className="font-semibold text-white mb-1">Manufacturing & Electronics</div>
                  <div className="text-slate-400">India's electronics production quadrupled from $29B in 2014 to $115B+ in 2024, staffed by skilled vocational youth cohorts.</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Tab 3: Global Impact & STEM */}
        {activeTab === 'global' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
                <img
                  src={IMAGES.stemSpace}
                  alt="Young Indian aerospace engineer in cleanroom laboratory"
                  className="w-full h-[320px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-xs text-slate-300">
                  <div className="font-bold text-white">Frontier Space Tech Incubator</div>
                  <div className="text-slate-400">Over 54% of Chandrayaan-3 and Aditya-L1 subsystem teams were under 35 years old.</div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-xl font-bold text-white">Indian Youth on the World Stage</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  From deep space exploration to international athletics, science, and technology leadership, 
                  young Indians are fundamentally reshaping global paradigms.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center gap-2 font-bold text-white mb-1">
                      <Atom className="w-4 h-4 text-orange-400" />
                      <span>ISRO & Space Innovation</span>
                    </div>
                    <div className="text-slate-400">
                      Young scientists led critical telemetry, propulsion, and autonomous landing sensors for the historic lunar south pole touchdown.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center gap-2 font-bold text-white mb-1">
                      <Cpu className="w-4 h-4 text-emerald-400" />
                      <span>Deep Tech & AI Research</span>
                    </div>
                    <div className="text-slate-400">
                      Indian graduates form over 15% of top global AI research author citations across NeurIPS, ICML, and CVPR conferences.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center gap-2 font-bold text-white mb-1">
                      <Award className="w-4 h-4 text-amber-400" />
                      <span>Athletics & Intellectual Sports</span>
                    </div>
                    <div className="text-slate-400">
                      Neeraj Chopra's Olympic javelin golds, alongside teenager D. Gukesh becoming the youngest World Chess Championship challenger in history at age 17.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center gap-2 font-bold text-white mb-1">
                      <Globe2 className="w-4 h-4 text-blue-400" />
                      <span>Global Education Footprint</span>
                    </div>
                    <div className="text-slate-400">
                      Over 1.33 million Indian students were enrolled in higher education institutions abroad in 2023–24, establishing vital international R&D bridges.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Tab 4: Frontier Opportunities */}
        {activeTab === 'frontiers' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-400">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Artificial Intelligence & IndiaAI</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Government allocation of ₹10,372 Crore ($1.25B) for the IndiaAI Mission aims to establish 10,000+ indigenous GPU clusters and subsidize foundational AI research for student innovators.
                </p>
                <div className="text-[11px] text-emerald-400 font-medium">Target: Indigenous multilingual LLMs & healthcare models</div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <Rocket className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Private SpaceTech & Robotics</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Over 150 private space startups (Skyroot, Agnikul Cosmos, Pixxel) founded by engineers in their 20s have achieved successful orbital rocket launches and hyperspectral satellite imaging.
                </p>
                <div className="text-[11px] text-emerald-400 font-medium">Enabled by IN-SPACe deregulation & ISRO launchpad access</div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Renewable Energy & Green Hydrogen</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  India’s ambitious target of 500 GW non-fossil fuel capacity by 2030 and National Green Hydrogen Mission require thousands of young chemical, electrical, and grid engineers.
                </p>
                <div className="text-[11px] text-emerald-400 font-medium">Estimated 600,000+ new high-skilled clean energy jobs by 2030</div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                  <Atom className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Semiconductors & Electronics Fab</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  With ₹76,000 Crore PLI incentives and 5 semiconductor fabrication/packaging plants under construction in Gujarat and Assam, India is training 85,000 VLSI engineers.
                </p>
                <div className="text-[11px] text-emerald-400 font-medium">Chips-to-Startup (C2S) program across 100+ colleges</div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400">
                  <Building className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Biotechnology & Genomics</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  BioE3 policy (Biotechnology for Economy, Environment & Employment) aims to transform India's bio-economy from $130B to $300B by 2030, driven by biomanufacturing and CRISPR research.
                </p>
                <div className="text-[11px] text-emerald-400 font-medium">Supported by BIRAC biotechnology incubators</div>
              </div>

              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="w-8 h-8 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400">
                  <Globe2 className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Open Network for Digital Commerce (ONDC)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Democratizing e-commerce for millions of small merchants and youth creators, eliminating monopolistic platform fees through open protocol interoperability.
                </p>
                <div className="text-[11px] text-emerald-400 font-medium">Processing millions of decentralized retail orders monthly</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
