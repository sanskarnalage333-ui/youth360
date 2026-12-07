import React from 'react';
import { ShieldCheck, Heart, ExternalLink, PhoneCall } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-slate-900 text-slate-400 text-xs">
      {/* Tricolor Subtle Accent Bar */}
      <div className="h-[2px] w-full bg-gradient-to-r from-orange-500 via-white to-emerald-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-orange-500 to-emerald-600 flex items-center justify-center font-bold text-[10px] text-white">
                360
              </div>
              <span className="text-base font-extrabold text-white tracking-tight">
                YOUTH<span className="text-orange-500">360</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Understanding the generation. Building the future. Evidence-based national research platform on India's youth demographic dividend and systemic challenges.
            </p>
            <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Independent Evidence-Based Research</span>
            </div>
          </div>

          {/* Research Sources */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Primary Authorities</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>Ministry of Statistics & PI (MoSPI)</li>
              <li>Periodic Labour Force Survey (PLFS)</li>
              <li>National Family Health Survey (NFHS-5)</li>
              <li>Telecom Regulatory Authority (TRAI)</li>
              <li>National Crime Records Bureau (NCRB)</li>
              <li>NITI Aayog & Economic Survey</li>
            </ul>
          </div>

          {/* International Agenceis */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Global & Academic Citations</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>UN Population Fund (UNFPA)</li>
              <li>World Health Organization (WHO)</li>
              <li>UNICEF Regional Office for South Asia</li>
              <li>International Labour Organization (ILO)</li>
              <li>NIMHANS SHUT Clinic Research</li>
              <li>CSDS-Lokniti Youth Studies</li>
            </ul>
          </div>

          {/* Crisis & Support Helplines */}
          <div className="space-y-3 p-4 rounded-xl bg-slate-950 border border-slate-900">
            <div className="flex items-center gap-2 font-bold text-white text-xs">
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>National Youth Helplines</span>
            </div>
            <div className="space-y-2 text-[11px]">
              <div>
                <span className="text-slate-300 font-semibold block">Tele-MANAS (Mental Health)</span>
                <span className="text-emerald-400 font-mono font-bold">14416 / 1800-891-4416</span>
                <span className="text-slate-500 block text-[10px]">Toll-Free, 24/7, Multilingual</span>
              </div>
              <div className="pt-2 border-t border-slate-900">
                <span className="text-slate-300 font-semibold block">KIRAN Helpline</span>
                <span className="text-emerald-400 font-mono font-bold">1800-599-0019</span>
                <span className="text-slate-500 block text-[10px]">Ministry of Social Justice</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} YOUTH360. All research citations grounded in verified public domain data.
          </div>
          <div className="flex items-center gap-2">
            <span>Built for India's Future with</span>
            <Heart className="w-3.5 h-3.5 text-orange-500 fill-orange-500 inline" />
            <span>and Scientific Rigour</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
