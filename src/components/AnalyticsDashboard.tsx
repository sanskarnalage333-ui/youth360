import React, { useState } from 'react';
import {
  DEMOGRAPHIC_COHORTS,
  EMPLOYMENT_TRENDS,
  DIGITAL_USAGE_BREAKDOWN,
  MENTAL_HEALTH_FACTORS,
  STATE_INDICATORS,
} from '../data/analyticsData';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Filter, BarChart3, TrendingUp, Smartphone, HeartPulse, MapPin } from 'lucide-react';

export const AnalyticsDashboard: React.FC = () => {
  const [activeChart, setActiveChart] = useState<'demographics' | 'employment' | 'digital' | 'mental' | 'states'>('demographics');
  const [selectedZone, setSelectedZone] = useState<string>('All');

  const filteredStates = selectedZone === 'All'
    ? STATE_INDICATORS
    : STATE_INDICATORS.filter((s) => s.zone === selectedZone);

  const zones = ['All', 'South', 'West', 'North', 'Central', 'East', 'North-East'];

  return (
    <section id="analytics" className="py-16 lg:py-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Module Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 07</span>
            <span aria-hidden="true">·</span>
            <span>Empirical Data Visualisation</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Interactive Youth Analytics Dashboard
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Multidimensional data visualisations synthesised from MoSPI, PLFS, TRAI, NIMHANS, and AISHE. 
            All datasets follow strict tabular accounting with official source attribution.
          </p>
        </div>

        {/* Chart View Switcher */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-slate-900 border border-slate-800 rounded-xl mb-8 w-fit">
          <button
            onClick={() => setActiveChart('demographics')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeChart === 'demographics' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Demographic Cohorts</span>
          </button>
          <button
            onClick={() => setActiveChart('employment')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeChart === 'employment' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>LFPR & Unemployment (2017–24)</span>
          </button>
          <button
            onClick={() => setActiveChart('digital')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeChart === 'digital' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Daily Digital Screen Time</span>
          </button>
          <button
            onClick={() => setActiveChart('mental')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeChart === 'mental' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            <span>Mental Health Stressors</span>
          </button>
          <button
            onClick={() => setActiveChart('states')}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeChart === 'states' ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>State-wise Indicators</span>
          </button>
        </div>

        {/* Chart View 1: Demographic Cohorts */}
        {activeChart === 'demographics' && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white">India Age Cohort Distribution (Millions)</h3>
                <p className="text-xs text-slate-400">Rural vs. Urban Population Split (MoSPI Youth in India 2024 Projections)</p>
              </div>
              <span className="text-xs text-emerald-400 font-mono">Total Youth (15–29): 371.4 Million</span>
            </div>

            <div className="h-[360px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMOGRAPHIC_COHORTS} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="ageGroup" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} unit="M" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Bar dataKey="ruralMillions" name="Rural Population (M)" fill="#ea580c" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="urbanMillions" name="Urban Population (M)" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800 text-xs">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Peak Cohort Size</span>
                <span className="text-base font-bold text-white tabular-nums">20–24 Years: 131.4 M</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Adolescent Vanguard</span>
                <span className="text-base font-bold text-orange-400 tabular-nums">15–19 Years: 122.6 M</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-0.5">Rural Demographic Weight</span>
                <span className="text-base font-bold text-emerald-400 tabular-nums">67.2% Rural Residence</span>
              </div>
            </div>
          </div>
        )}

        {/* Chart View 2: Employment & LFPR Trends */}
        {activeChart === 'employment' && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white">Youth Employment & Labour Trajectory (2017–2024)</h3>
                <p className="text-xs text-slate-400">Labour Force Participation vs. Unemployment Rate (Periodic Labour Force Survey)</p>
              </div>
              <span className="text-xs text-orange-400 font-mono">Graduate Unemployment: 13.4%</span>
            </div>

            <div className="h-[360px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={EMPLOYMENT_TRENDS} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="year" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={11} unit="%" domain={[0, 50]} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                  <Line type="monotone" dataKey="lfprYouth" name="Youth LFPR (15–29) %" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="unemploymentYouth" name="Youth Unemployment %" stroke="#f97316" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="unemploymentGraduate" name="Graduate Youth Unemployment %" stroke="#f43f5e" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
              <strong className="text-white">Empirical Takeaway:</strong> While overall youth unemployment steadily contracted from 17.8% to 10.2%, 
              graduate unemployment remains sticky at 13.4%. This points directly to the skill-mismatch challenge—where tertiary degrees teach rote theory while modern industry demands applied cloud, electronics, design, and software skills.
            </div>
          </div>
        )}

        {/* Chart View 3: Daily Digital Screen Time */}
        {activeChart === 'digital' && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white">Daily Smartphone Time Allocation Among Indian Youth</h3>
                <p className="text-xs text-slate-400">Average Minutes Per Day by Activity (TRAI & Kantar ICUBE 2024)</p>
              </div>
              <span className="text-xs text-amber-400 font-mono">Average Total: 6.8 Hours/Day</span>
            </div>

            <div className="h-[360px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={DIGITAL_USAGE_BREAKDOWN} margin={{ top: 20, right: 30, left: 140, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} unit=" min" />
                  <YAxis type="category" dataKey="activity" stroke="#94a3b8" fontSize={11} width={130} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    formatter={(val: any) => [`${val} minutes / day`, 'Duration']}
                  />
                  <Bar dataKey="dailyMinutes" name="Daily Minutes" fill="#f97316" radius={[0, 4, 4, 0]}>
                    {DIGITAL_USAGE_BREAKDOWN.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#ea580c' : index === 4 ? '#10b981' : '#38bdf8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-orange-400 font-bold block mb-1">Attention Asymmetry:</span>
                <span className="text-slate-300">Short-form algorithmic video consumes 195 minutes daily (over 3.2 hours), compared to just 40 minutes for vocational skilling and educational courses.</span>
              </div>
              <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-emerald-400 font-bold block mb-1">Constructive Digital Dividend:</span>
                <span className="text-slate-300">43% of youth actively use online courses to learn programming, languages, and technical skills that were previously inaccessible in small towns.</span>
              </div>
            </div>
          </div>
        )}

        {/* Chart View 4: Mental Health Stressors */}
        {activeChart === 'mental' && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-base font-bold text-white">Prevalence of Psychological Stress Drivers</h3>
                <p className="text-xs text-slate-400">Survey of Secondary & Tertiary Indian Students (NIMHANS & TISS 2023)</p>
              </div>
              <span className="text-xs text-rose-400 font-mono">Tele-MANAS Support: Dial 14416</span>
            </div>

            <div className="h-[360px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={MENTAL_HEALTH_FACTORS} margin={{ top: 20, right: 30, left: 160, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} unit="%" domain={[0, 60]} />
                  <YAxis type="category" dataKey="factor" stroke="#94a3b8" fontSize={11} width={150} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }}
                    formatter={(val: any) => [`${val}% of respondents`, 'Prevalence']}
                  />
                  <Bar dataKey="prevalencePercentage" name="Reported Prevalence %" fill="#f43f5e" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="font-bold text-white">Key Diagnostic Observation:</div>
              <div>Academic test anxiety (46.2%) and career placement uncertainty (42.8%) significantly outpace social comparison alone. Structural reforms in examination quotas and realistic career options are critical mental health interventions.</div>
            </div>
          </div>
        )}

        {/* Chart View 5: State-Wise Indicators */}
        {activeChart === 'states' && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden space-y-4">
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white">Regional Youth Indicators by State</h3>
                <p className="text-xs text-slate-400">Literacy Rate, Higher Education GER, and Unemployment (AISHE & PLFS 2023–24)</p>
              </div>

              {/* Zone Filter */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-slate-400 mr-1">Zone:</span>
                {zones.map((z) => (
                  <button
                    key={z}
                    onClick={() => setSelectedZone(z)}
                    className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                      selectedZone === z ? 'bg-orange-500 text-white font-semibold' : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {z}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto p-4 sm:p-6 pt-0">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="p-3">State / UT</th>
                    <th className="p-3">Zone</th>
                    <th className="p-3">Youth Literacy Rate (%)</th>
                    <th className="p-3">Higher Ed GER (%)</th>
                    <th className="p-3">Youth Unemployment (%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 font-mono">
                  {filteredStates.map((st) => (
                    <tr key={st.state} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3 font-sans font-bold text-white">{st.state}</td>
                      <td className="p-3 font-sans text-slate-400">{st.zone}</td>
                      <td className="p-3 tabular-nums text-emerald-400">{st.youthLiteracyRate}%</td>
                      <td className="p-3 tabular-nums text-sky-400">{st.higherEducationGER}%</td>
                      <td className={`p-3 tabular-nums font-semibold ${st.unemploymentRate > 12 ? 'text-rose-400' : 'text-slate-300'}`}>
                        {st.unemploymentRate}%
                      </td>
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
