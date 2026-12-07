import React from 'react';
import { IMAGES } from '../data/assets';
import { Cpu, Atom, Rocket, HeartHandshake, Leaf, Globe2, Sparkles } from 'lucide-react';

export const FutureVision: React.FC = () => {
  const pillars = [
    {
      title: 'AI & Technological Sovereignty',
      desc: 'Building indigenous foundation models, vernacular AI applications, and sovereign cloud infrastructure for 1.4 billion citizens.',
      icon: Cpu,
      color: 'text-orange-400',
    },
    {
      title: 'Scientific & Space Exploration',
      desc: 'Venturing beyond the Moon to Mars, deep-ocean exploration, and pioneering quantum computing research at national laboratories.',
      icon: Rocket,
      color: 'text-sky-400',
    },
    {
      title: 'Grassroot Entrepreneurship',
      desc: 'Creating millions of localized high-value enterprises across Tier-2 and Tier-3 towns, reversing distress migration to mega-cities.',
      icon: Sparkles,
      color: 'text-amber-400',
    },
    {
      title: 'Ecological Regeneration & Clean Tech',
      desc: 'Leading the global renewable transition with 500 GW green energy, sustainable agriculture, and river rejuvenation initiatives.',
      icon: Leaf,
      color: 'text-emerald-400',
    },
    {
      title: 'Empathetic Social Responsibility',
      desc: 'Bridging economic divides through community literacy, healthcare volunteering, and eradicating caste and gender disparities.',
      icon: HeartHandshake,
      color: 'text-rose-400',
    },
    {
      title: 'Civilizational Global Contribution',
      desc: 'Sharing India’s rich philosophy of Vasudhaiva Kutumbakam (the world is one family) combined with cutting-edge scientific temper.',
      icon: Globe2,
      color: 'text-purple-400',
    },
  ];

  return (
    <section id="future" className="py-20 lg:py-28 bg-gradient-to-b from-slate-950 via-[#070c17] to-black border-t border-slate-800 relative overflow-hidden">
      {/* Background Indian Tricolor Soft Ambient Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Module Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-orange-400">
            <span>Module 09</span>
            <span aria-hidden="true">·</span>
            <span>The Horizon of Possibility</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            India’s Future: From Demographic Capacity to Civilizational Achievement
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            The next two decades represent India's decisive window. Our trajectory will be determined not by passive statistics, 
            but by the moral discipline, technical depth, and civic responsibility of our youth.
          </p>
        </div>

        {/* Feature Hero Image: Indian Youth Future Builders */}
        <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl max-w-5xl mx-auto">
          <img
            src={IMAGES.futureBuilding}
            alt="Young Indian leaders and innovators on campus terrace overlooking city sunrise"
            className="w-full h-[360px] sm:h-[480px] object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-400 block mb-1">
              Generation of Transformation
            </span>
            <div className="text-xl sm:text-2xl font-bold text-white">
              Architects of Viksit Bharat 2047
            </div>
          </div>
        </div>

        {/* The 6 Pillars of Youth Transformation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                  <Icon className={`w-5 h-5 ${p.color}`} />
                </div>
                <h3 className="text-base font-bold text-white">{p.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* The Closing National Declaration Card */}
        <div className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 shadow-2xl text-center space-y-6">
          <div className="w-12 h-1 bg-gradient-to-r from-orange-500 via-white to-emerald-500 mx-auto rounded-full" />

          <div className="space-y-4 text-base sm:text-lg lg:text-xl font-medium text-slate-200 leading-relaxed max-w-2xl mx-auto">
            <p className="text-slate-100 font-semibold">
              "India has the numbers. India has the talent. India has the opportunity.
            </p>
            <p className="text-slate-300">
              But the future will not be decided by the size of its youth population.
            </p>
            <p className="text-slate-100 font-semibold">
              It will be decided by the quality of its youth generation.
            </p>
            <p className="text-orange-400 font-bold text-lg sm:text-xl pt-2">
              A young population is India's advantage. A responsible young generation will be India's achievement.
            </p>
          </div>

          <div className="pt-4">
            <div className="text-2xl sm:text-3xl font-extrabold tracking-widest text-white uppercase drop-shadow-md">
              JAI HIND!
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
