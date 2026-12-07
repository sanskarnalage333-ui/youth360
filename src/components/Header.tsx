import React, { useState } from 'react';
import { Menu, X, Sparkles, Database, BarChart3, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'dashboard', label: 'Overview' },
    { id: 'power', label: 'Youth Power' },
    { id: 'threats', label: 'The 6 Threats' },
    { id: 'careers', label: 'Careers & Jobs' },
    { id: 'root-causes', label: 'Root Causes' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'library', label: 'Data Library' },
    { id: 'assistant', label: 'AI Intelligence' },
    { id: 'reflection', label: 'Reflection' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-md"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 via-slate-800 to-emerald-600 p-[1.5px] shrink-0">
                <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center font-bold text-xs tracking-wider text-white">
                  360
                </div>
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white group-hover:text-orange-400 transition-colors whitespace-nowrap">
                YOUTH<span className="text-orange-500">360</span>
              </span>
            </button>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
            {navLinks.slice(0, 8).map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`whitespace-nowrap transition-colors hover:text-white py-1 relative ${
                  activeSection === link.id ? 'text-orange-400 font-semibold' : 'text-slate-400'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-orange-500 to-emerald-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary Action & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleNavClick('assistant')}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-slate-950 bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-300 hover:to-amber-300 rounded-lg shadow-sm hover:shadow-orange-500/20 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI Intelligence</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 px-4 pt-3 pb-5 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeSection === link.id
                  ? 'bg-slate-800 text-orange-400 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2">
            <button
              onClick={() => handleNavClick('assistant')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-950 bg-orange-400 rounded-md"
            >
              <Sparkles className="w-4 h-4" />
              Open AI Research Assistant
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
