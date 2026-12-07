import React, { useState } from 'react';
import { CAREER_PATHWAYS, JOB_LISTINGS } from '../data/careerData';
import { CareerPathway, JobListing } from '../types';
import {
  Compass,
  Briefcase,
  Search,
  Filter,
  MapPin,
  Clock,
  TrendingUp,
  Award,
  CheckCircle2,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Building,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Layers,
  ArrowRight,
} from 'lucide-react';

export const CareerGuidance: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pathways' | 'jobs'>('pathways');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedExpLevel, setSelectedExpLevel] = useState<string>('All');
  const [selectedLocationType, setSelectedLocationType] = useState<string>('All');
  const [selectedJobType, setSelectedJobType] = useState<string>('All');
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null);
  const [selectedPathway, setSelectedPathway] = useState<CareerPathway | null>(null);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);

  const categories = [
    'All Categories',
    'Chemical & Process Engineering',
    'Mechanical & Smart Manufacturing',
    'Civil & Sustainable Infrastructure',
    'Artificial Intelligence & Software',
    'Semiconductor & Electronics',
    'Aerospace & SpaceTech',
    'Clean Energy & EV',
    'FinTech & Public Infrastructure',
    'Biotechnology & Life Sciences',
    'Design, Product & Media',
    'Agritech & Rural Innovation',
  ];

  const experienceLevels = ['All', 'Entry-Level', 'Graduate Trainee', '1-3 Years', 'College Students'];
  const locationTypes = ['All', 'On-site', 'Hybrid', 'Remote'];
  const jobTypes = ['All', 'Full-time', 'Internship', 'Fellowship', 'Apprenticeship'];

  // Toggle bookmark
  const toggleSaveJob = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedJobIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filtered Job Listings
  const filteredJobs = JOB_LISTINGS.filter((job) => {
    const matchesCategory =
      selectedCategory === 'All Categories' || job.category === selectedCategory;

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.category.toLowerCase().includes(q) ||
      job.summary.toLowerCase().includes(q) ||
      job.eligibilityCriteria.toLowerCase().includes(q) ||
      job.skillsRequired.some((s) => s.toLowerCase().includes(q)) ||
      job.location.toLowerCase().includes(q);

    const matchesExp =
      selectedExpLevel === 'All' || job.experienceLevel === selectedExpLevel;

    const matchesLoc =
      selectedLocationType === 'All' || job.locationType === selectedLocationType;

    const matchesType =
      selectedJobType === 'All' || job.jobType === selectedJobType;

    return matchesCategory && matchesSearch && matchesExp && matchesLoc && matchesType;
  });

  // Filtered Career Pathways
  const filteredPathways = CAREER_PATHWAYS.filter((p) => {
    const matchesCat = selectedCategory === 'All Categories' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.coreSkills.some((s) => s.toLowerCase().includes(q)) ||
      p.emergingTools.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <section id="careers" className="py-16 lg:py-24 bg-[#070c17] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Module Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400 mb-2">
            <span>Career Engine</span>
            <span aria-hidden="true">·</span>
            <span>Pathways & Opportunity Portal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Career Guidance & Category Job Discovery
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Dismantling the narrow "Engineering vs. Medicine" stereotype. Explore evidence-based roadmaps for India's 
            high-growth frontier sectors and search verified opportunities matching your skills and interests.
          </p>
        </div>

        {/* Primary View Toggle: Career Roadmaps vs. Job Search */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2 p-1 bg-slate-900 border border-slate-800 rounded-xl">
            <button
              onClick={() => setActiveTab('pathways')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'pathways'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Career Guidance & Roadmaps</span>
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'jobs'
                  ? 'bg-orange-500 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Job & Fellowship Search ({JOB_LISTINGS.length})</span>
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Verified compensation benchmarks & direct application links</span>
          </div>
        </div>

        {/* Global Category Selector Strip */}
        <div className="space-y-2.5 mb-8">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Filter by Engineering, Science or Industry Field:
            </div>
            {selectedCategory !== 'All Categories' && (
              <button
                onClick={() => setSelectedCategory('All Categories')}
                className="text-xs text-orange-400 hover:text-orange-300 font-medium cursor-pointer"
              >
                Show All Fields
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const jobCount =
                cat === 'All Categories'
                  ? JOB_LISTINGS.length
                  : JOB_LISTINGS.filter((j) => j.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                      : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] font-mono tabular-nums ${
                      selectedCategory === cat ? 'text-emerald-100' : 'text-slate-500'
                    }`}
                  >
                    ({jobCount})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VIEW 1: CAREER GUIDANCE & ROADMAPS */}
        {activeTab === 'pathways' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPathways.map((pathway) => (
                <div
                  key={pathway.id}
                  onClick={() => setSelectedPathway(pathway)}
                  className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-orange-400 font-semibold font-mono">{pathway.category}</span>
                      <span className="text-emerald-400 font-medium bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {pathway.demandLevel}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-orange-300 transition-colors line-clamp-2">
                      {pathway.title}
                    </h3>

                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                      {pathway.description}
                    </p>

                    {/* Realistic Compensation Strip */}
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1 text-xs">
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Realistic Entry CTC:</span>
                        <span className="font-bold text-white tabular-nums">{pathway.medianEntrySalaryLPA}</span>
                      </div>
                      <div className="flex items-center justify-between text-slate-400">
                        <span>Mid-Career Range:</span>
                        <span className="font-bold text-emerald-400 tabular-nums">{pathway.medianMidCareerLPA}</span>
                      </div>
                    </div>

                    {/* Core Skills Preview */}
                    <div className="space-y-1 pt-1">
                      <span className="text-[11px] text-slate-500 font-medium">Core Capabilities:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {pathway.coreSkills.slice(0, 3).map((skill, i) => (
                          <span
                            key={i}
                            className="text-[11px] text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-orange-400 font-medium">
                    <span>View Roadmap & Training →</span>
                    <span className="text-[11px] text-slate-400">{pathway.growthOutlook}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 2: JOB & FELLOWSHIP SEARCH */}
        {activeTab === 'jobs' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Search and Secondary Filter Controls */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search jobs by field, title, company, or skill (e.g. Chemical Engineering, Aspen HYSYS, PyTorch, VLSI, CAD)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-800/80 text-xs">
                {/* Experience Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400 font-medium">Experience:</span>
                  {experienceLevels.map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setSelectedExpLevel(lvl)}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selectedExpLevel === lvl
                          ? 'bg-orange-500 text-white font-semibold'
                          : 'bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>

                {/* Job Type Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400 font-medium">Role Type:</span>
                  {jobTypes.map((jt) => (
                    <button
                      key={jt}
                      onClick={() => setSelectedJobType(jt)}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selectedJobType === jt
                          ? 'bg-orange-500 text-white font-semibold'
                          : 'bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {jt}
                    </button>
                  ))}
                </div>

                {/* Location Type Filter */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-slate-400 font-medium">Location:</span>
                  {locationTypes.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => setSelectedLocationType(loc)}
                      className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        selectedLocationType === loc
                          ? 'bg-emerald-600 text-white font-semibold'
                          : 'bg-slate-950 text-slate-400 hover:text-white'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <span>Showing {filteredJobs.length} opportunities matching your criteria</span>
              <span className="text-slate-400 font-mono">
                {savedJobIds.length > 0 && `${savedJobIds.length} bookmarked`}
              </span>
            </div>

            {/* Job Listings Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredJobs.map((job) => {
                const isSaved = savedJobIds.includes(job.id);
                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="p-5 rounded-2xl bg-slate-900/85 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer flex flex-col justify-between group space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium mb-1">
                            <Building className="w-3.5 h-3.5" />
                            <span>{job.company}</span>
                            {job.verifiedEmployer && (
                              <span title="Verified Organization">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-bold text-white group-hover:text-orange-300 transition-colors">
                            {job.title}
                          </h3>
                        </div>

                        <button
                          onClick={(e) => toggleSaveJob(e, job.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-950 hover:bg-slate-800 transition-colors shrink-0"
                          title={isSaved ? 'Remove bookmark' : 'Bookmark job'}
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-4 h-4 text-orange-400" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      {/* Location & Type Metadata */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {job.location} ({job.locationType})
                        </span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="text-slate-300 font-mono">{job.experienceLevel}</span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="text-orange-400 font-bold tabular-nums">{job.stipendOrSalary}</span>
                      </div>

                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {job.summary}
                      </p>

                      {/* Required Skills Tag Strip */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {job.skillsRequired.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-[11px] text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="text-slate-500 text-[11px]">Posted {job.postedDate}</span>
                      <button
                        onClick={() => setSelectedJob(job)}
                        className="text-orange-400 hover:text-orange-300 font-semibold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform cursor-pointer"
                      >
                        <span>View Details & Apply</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredJobs.length === 0 && (
              <div className="p-12 text-center rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <Briefcase className="w-8 h-8 text-slate-500 mx-auto" />
                <h3 className="text-sm font-bold text-white">No job openings found matching these filters</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Try clearing your search query or selecting "All Categories" to view active opportunities across India.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All Categories');
                    setSearchQuery('');
                    setSelectedExpLevel('All');
                    setSelectedLocationType('All');
                    setSelectedJobType('All');
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* MODAL 1: Job Details & Application Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-200">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-1">
                    <Building className="w-4 h-4" />
                    <span>{selectedJob.company}</span>
                    {selectedJob.verifiedEmployer && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-white">{selectedJob.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {/* Compensation & Metadata Bar */}
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 text-xs mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                <div>
                  <span className="text-slate-500 block text-[10px]">COMPENSATION</span>
                  <span className="font-bold text-orange-400 text-sm">{selectedJob.stipendOrSalary}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">LOCATION</span>
                  <span className="text-white">{selectedJob.location}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">ARRANGEMENT</span>
                  <span className="text-white">{selectedJob.locationType}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">JOB TYPE</span>
                  <span className="text-white">{selectedJob.jobType}</span>
                </div>
              </div>

              {/* Responsibilities & Criteria */}
              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-2">Role Overview:</h4>
                  <p className="text-slate-300 leading-relaxed">{selectedJob.summary}</p>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-2">Key Responsibilities:</h4>
                  <ul className="list-disc list-inside space-y-1.5 text-slate-300">
                    {selectedJob.keyResponsibilities.map((resp, i) => (
                      <li key={i} className="leading-relaxed">{resp}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-1">Eligibility & Qualification Criteria:</h4>
                  <p className="text-slate-300 leading-relaxed">{selectedJob.eligibilityCriteria}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-orange-950/20 border border-orange-800/40 space-y-1">
                  <span className="font-bold text-orange-400 uppercase tracking-wider block text-[10px]">
                    Youth360 Interview & Preparation Insight:
                  </span>
                  <span className="text-slate-300 leading-relaxed block text-[11px]">
                    Highlight hands-on project artifacts, GitHub repositories, or practical laboratory coursework rather than reciting textbook definitions. Indian deep-tech recruiters prioritize verifiable problem-solving initiative.
                  </span>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={selectedJob.applicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 text-xs font-semibold text-slate-950 bg-gradient-to-r from-orange-400 to-amber-400 hover:from-orange-300 hover:to-amber-300 rounded-lg shadow-sm transition-all inline-flex items-center gap-2"
                >
                  <span>Apply via Official Company Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => setSelectedJob(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL 2: Career Pathway Roadmap Inspection */}
        {selectedPathway && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl text-slate-200">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-1 font-mono">
                    {selectedPathway.category}
                  </div>
                  <h3 className="text-xl font-bold text-white">{selectedPathway.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedPathway(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              {/* Compensation Baseline Card */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Realistic Starting CTC (0-2 Yrs)</span>
                  <span className="text-xl font-extrabold text-white tabular-nums">{selectedPathway.medianEntrySalaryLPA}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Verified Indian Industry Baseline</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block mb-0.5">Mid-Career Potential (5-8 Yrs)</span>
                  <span className="text-xl font-extrabold text-emerald-400 tabular-nums">{selectedPathway.medianMidCareerLPA}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">Senior Specialist / Tech Lead</span>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-1">Career Overview:</h4>
                  <p className="text-slate-300 leading-relaxed">{selectedPathway.description}</p>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-2">Step-by-Step Educational Roadmap:</h4>
                  <ul className="space-y-2">
                    {selectedPathway.educationalRoadmap.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-300">
                        <span className="w-4 h-4 rounded-full bg-orange-500/20 text-orange-400 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-2">Emerging Tools & Industry Stacks:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedPathway.emergingTools.map((tool, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-emerald-300 font-mono text-[11px]">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="font-bold text-emerald-400 uppercase tracking-wider block text-[10px]">
                    National Mission & Government Support:
                  </span>
                  <span className="text-slate-300 text-[11px] block">{selectedPathway.governmentSupportScheme}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    setSelectedCategory(selectedPathway.category);
                    setActiveTab('jobs');
                    setSelectedPathway(null);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-950 bg-orange-400 hover:bg-orange-300 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>Search Jobs in this Category</span>
                </button>

                <button
                  onClick={() => setSelectedPathway(null)}
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                >
                  Close Roadmap
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
