import React, { useState } from 'react';
import { RESEARCH_LIBRARY_ITEMS } from '../data/researchLibraryData';
import { ResearchLibraryItem } from '../types';
import { Search, ExternalLink, ShieldCheck, Filter, FileText, CheckCircle2, AlertCircle } from 'lucide-react';

export const ResearchLibrary: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrgType, setSelectedOrgType] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<ResearchLibraryItem | null>(null);

  const categories = ['All', 'Demographics', 'Labour & Economy', 'Mental Health', 'Digital & Media', 'Education & Skills'];
  const orgTypes = ['All', 'Indian Government', 'International Agency', 'Academic Journal'];

  const filteredItems = RESEARCH_LIBRARY_ITEMS.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.publishingOrg.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.majorFindings.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesOrg = selectedOrgType === 'All' || item.organisationType === selectedOrgType;
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesOrg && matchesCat;
  });

  return (
    <section id="library" className="py-16 lg:py-24 bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Module Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Module 05</span>
            <span aria-hidden="true">·</span>
            <span>Verified Knowledge Repository</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Official Data & Research Library
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Zero speculation policy. Access primary government reports, peer-reviewed clinical studies, 
            and international demographic surveys with full methodological transparency and limitations.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 mb-8">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by publication, authority, findings, or keywords (e.g., MoSPI, PLFS, NEET, Screen Time)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800/80 text-xs">
            {/* Category Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400 font-medium">Domain:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-orange-500 text-white font-semibold'
                      : 'text-slate-400 hover:text-white bg-slate-950'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Org Type Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-400 font-medium">Source Type:</span>
              {orgTypes.map((org) => (
                <button
                  key={org}
                  onClick={() => setSelectedOrgType(org)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    selectedOrgType === org
                      ? 'bg-emerald-600 text-white font-semibold'
                      : 'text-slate-400 hover:text-white bg-slate-950'
                  }`}
                >
                  {org}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-slate-400 mb-6 px-1">
          <span>Showing {filteredItems.length} verified research documents</span>
          <span className="text-emerald-400 flex items-center gap-1 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            Original primary publications verified
          </span>
        </div>

        {/* Research Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="p-5 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-orange-400 font-medium font-mono">{item.category}</span>
                  <span className="text-slate-500 font-mono">Pub: {item.publicationYear}</span>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-orange-300 transition-colors line-clamp-2">
                  {item.title}
                </h3>

                <div className="text-xs text-slate-400 font-medium line-clamp-1">
                  {item.publishingOrg}
                </div>

                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                  {item.majorFindings[0]}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-medium flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3 h-3" />
                  {item.organisationType}
                </span>
                <span className="text-slate-400 group-hover:text-white transition-colors text-[11px]">
                  Inspect Methodology →
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Document Inspection Modal */}
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-200">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1">
                    <span>{activeItem.organisationType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeItem.category}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">{activeItem.title}</h3>
                </div>
                <button
                  onClick={() => setActiveItem(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs mb-6 space-y-1">
                <div><strong className="text-slate-400">Publishing Authority:</strong> <span className="text-white font-medium">{activeItem.publishingOrg}</span></div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-slate-400">
                  <span>Publication Year: <strong className="text-white">{activeItem.publicationYear}</strong></span>
                  <span>Data Collection: <strong className="text-white">{activeItem.dataCollectionYear}</strong></span>
                </div>
                <div className="pt-1 text-slate-400">Target Cohort: <strong className="text-white">{activeItem.populationAgeGroup}</strong></div>
                <div className="pt-1 text-slate-400">Sample Universe: <strong className="text-white font-mono">{activeItem.sampleSize}</strong></div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-2">Major Empirical Findings:</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-slate-300">
                    {activeItem.majorFindings.map((finding, idx) => (
                      <li key={idx} className="leading-relaxed">{finding}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-800">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-1">Research Methodology:</h4>
                  <p className="text-slate-300 leading-relaxed">{activeItem.methodology}</p>
                </div>

                <div className="pt-3 border-t border-slate-800">
                  <h4 className="font-bold text-amber-400 uppercase tracking-wider text-[11px] mb-1">Methodological Limitations:</h4>
                  <p className="text-slate-400 leading-relaxed italic">{activeItem.limitations}</p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={activeItem.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-orange-400 hover:text-orange-300 font-semibold"
                >
                  <span>Open Primary Document at Source</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => setActiveItem(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors"
                >
                  Close Document
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
