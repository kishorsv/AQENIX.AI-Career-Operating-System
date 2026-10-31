import React, { useState, useMemo } from 'react';
import { Job } from '../types';
import {
  Search,
  Filter,
  MapPin,
  DollarSign,
  Briefcase,
  Sparkles,
  Zap,
  Building2,
  SlidersHorizontal,
  Bookmark,
  ChevronRight,
  X,
  Scale,
  CheckCircle2,
  Brain
} from 'lucide-react';

interface JobBoardProps {
  jobs: Job[];
  onSelectJob: (job: Job) => void;
  onApplyEasy: (job: Job) => void;
  externalSearchQuery?: string;
}

export const JobBoard: React.FC<JobBoardProps> = ({ jobs, onSelectJob, onApplyEasy, externalSearchQuery = '' }) => {
  const [searchTerm, setSearchTerm] = useState(externalSearchQuery);
  const [selectedRemote, setSelectedRemote] = useState<string>('All');
  const [minSalary, setMinSalary] = useState<number>(100000);
  const [selectedExp, setSelectedExp] = useState<string>('All');
  const [easyApplyOnly, setEasyApplyOnly] = useState<boolean>(false);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [compareJobIds, setCompareJobIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState<boolean>(false);

  React.useEffect(() => {
    if (externalSearchQuery) {
      setSearchTerm(externalSearchQuery);
    }
  }, [externalSearchQuery]);

  const toggleSaveJob = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedJobIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const toggleCompareJob = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompareJobIds((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const term = searchTerm.toLowerCase();
      const matchesText =
        !term ||
        job.title.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term) ||
        job.description.toLowerCase().includes(term) ||
        job.techStack.some((t) => t.toLowerCase().includes(term));

      const matchesRemote = selectedRemote === 'All' || job.remoteType === selectedRemote;
      const matchesSalary = job.salaryMax >= minSalary;
      const matchesExp = selectedExp === 'All' || job.experienceLevel === selectedExp;
      const matchesEasy = !easyApplyOnly || job.easyApply;
      const matchesTech = selectedTech === 'All' || job.techStack.includes(selectedTech);

      return matchesText && matchesRemote && matchesSalary && matchesExp && matchesEasy && matchesTech;
    });
  }, [jobs, searchTerm, selectedRemote, minSalary, selectedExp, easyApplyOnly, selectedTech]);

  const allTechStacks = Array.from(new Set(jobs.flatMap((j) => j.techStack)));
  const jobsToCompare = jobs.filter((j) => compareJobIds.includes(j.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-[#050505]">
      {/* Header Bar with Search & Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#111111] p-4 rounded-2xl border border-red-900/30 shadow-2xl glass-panel-red">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by role, stack, or natural prompt (e.g. 'React, PyTorch $180k+')..."
            className="w-full pl-11 pr-10 py-2.5 rounded-xl bg-black text-white placeholder-neutral-500 text-sm border border-neutral-800 focus:outline-none focus:border-red-500 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          {['All', 'Remote', 'Hybrid', 'Onsite'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedRemote(type)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedRemote === type
                  ? 'bg-red-950/80 text-red-400 border border-red-600/60 shadow-md shadow-red-900/30'
                  : 'bg-black text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              {type}
            </button>
          ))}

          {/* Easy Apply Toggle */}
          <button
            onClick={() => setEasyApplyOnly(!easyApplyOnly)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              easyApplyOnly
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 border border-red-500'
                : 'bg-black text-neutral-400 hover:text-white border border-neutral-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-red-400" />
            <span>1-Click Easy Apply</span>
          </button>

          {/* Comparison Trigger Pill */}
          {compareJobIds.length > 0 && (
            <button
              onClick={() => setShowCompareModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-red-600 to-rose-700 text-white border border-red-500 shadow-lg shadow-red-600/30 animate-bounce"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Compare ({compareJobIds.length}/2)</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1 space-y-5 bg-[#111111] p-5 rounded-2xl border border-red-900/30 h-fit glass-panel-red">
          <div className="flex items-center justify-between pb-3 border-b border-red-900/30">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <SlidersHorizontal className="w-4 h-4 text-red-500" />
              <span>AI Vector Filters</span>
            </div>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedRemote('All');
                setMinSalary(100000);
                setSelectedExp('All');
                setEasyApplyOnly(false);
                setSelectedTech('All');
              }}
              className="text-[11px] text-red-400 hover:underline font-mono"
            >
              Reset
            </button>
          </div>

          {/* Min Salary Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-neutral-400 font-mono">Min Target Salary</span>
              <span className="font-extrabold text-red-400 font-mono">${minSalary.toLocaleString()}/yr</span>
            </div>
            <input
              type="range"
              min={100000}
              max={250000}
              step={10000}
              value={minSalary}
              onChange={(e) => setMinSalary(Number(e.target.value))}
              className="w-full accent-red-500 cursor-pointer"
            />
          </div>

          {/* Experience Level */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-neutral-300 block">Seniority & Level</label>
            <div className="space-y-1.5">
              {['All', 'Entry Level', 'Mid Level', 'Senior Level', 'Lead / Executive'].map((exp) => (
                <label key={exp} className="flex items-center gap-2 text-xs text-neutral-400 cursor-pointer hover:text-white">
                  <input
                    type="radio"
                    name="experience"
                    checked={selectedExp === exp}
                    onChange={() => setSelectedExp(exp)}
                    className="accent-red-500"
                  />
                  <span>{exp}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Tech Stack Filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-neutral-300 block">Technology Stack</label>
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500"
            >
              <option value="All">All Tech Stacks</option>
              {allTechStacks.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Job Feed Grid */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between text-xs text-neutral-400 pb-2">
            <span>
              Showing <strong className="text-white">{filteredJobs.length}</strong> vector-matched roles
            </span>
            <span className="flex items-center gap-1.5 text-red-400 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
              Gemini Embedding Ranking Active
            </span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-[#111111] border border-red-900/30">
              <Briefcase className="w-10 h-10 text-neutral-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">No jobs match your current vector filters</h3>
              <p className="text-xs text-neutral-400 mt-1">Try resetting salary threshold or tech stack filters.</p>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              const isComparing = compareJobIds.includes(job.id);

              return (
                <div
                  key={job.id}
                  onClick={() => onSelectJob(job)}
                  className="group relative p-5 rounded-2xl bg-[#111111] hover:bg-black border border-red-900/30 hover:border-red-500/60 shadow-xl hover:shadow-red-900/20 transition-all cursor-pointer glass-panel-red"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    {/* Company Logo & Title */}
                    <div className="flex items-start gap-4">
                      <img
                        src={job.companyLogo}
                        alt={job.company}
                        className="w-12 h-12 rounded-xl object-cover border border-neutral-800 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold text-white group-hover:text-red-400 transition-colors">
                            {job.title}
                          </h3>
                          {job.easyApply && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-950 text-red-400 text-[10px] font-bold border border-red-800/50">
                              <Zap className="w-3 h-3 text-red-500" /> Easy Apply
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400 mt-1 font-sans">
                          <span className="font-bold text-neutral-200">{job.company}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                            {job.location} ({job.remoteType})
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1 text-emerald-400 font-bold font-mono">
                            <DollarSign className="w-3.5 h-3.5" />
                            ${(job.salaryMin ?? 120000).toLocaleString()} - ${(job.salaryMax ?? 180000).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* AI Vector Match Radial Badge & Actions */}
                    <div className="flex items-center gap-2 self-start">
                      {job.matchScore && (
                        <div className="px-3 py-1.5 rounded-xl bg-red-950/80 border border-red-600/50 text-red-400 text-xs font-extrabold flex items-center gap-1.5 shadow-md font-mono">
                          <Brain className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                          <span>{job.matchScore}% Match</span>
                        </div>
                      )}

                      <button
                        onClick={(e) => toggleCompareJob(job.id, e)}
                        className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                          isComparing
                            ? 'bg-red-600 border-red-500 text-white shadow-md'
                            : 'bg-black border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                        title="Compare against another job"
                      >
                        <Scale className="w-4 h-4" />
                      </button>

                      <button
                        onClick={(e) => toggleSaveJob(job.id, e)}
                        className={`p-2 rounded-xl border transition-colors ${
                          isSaved
                            ? 'bg-red-950 border-red-600 text-red-400'
                            : 'bg-black border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                        title="Bookmark job"
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>
                    </div>
                  </div>

                  {/* Description Snippet */}
                  <p className="mt-3 text-xs text-neutral-300 line-clamp-2 leading-relaxed">
                    {job.description}
                  </p>

                  {/* Tech Stack Chips & Quick Actions */}
                  <div className="mt-4 pt-3 border-t border-neutral-900 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {job.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-md bg-black text-neutral-300 text-[11px] font-semibold border border-neutral-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onApplyEasy(job);
                        }}
                        className="px-3 py-1 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-md shadow-red-600/30 transition-all"
                      >
                        Instant Apply
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectJob(job);
                        }}
                        className="flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-300 group-hover:translate-x-1 transition-transform"
                      >
                        <span>Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Side-by-Side Comparison Modal */}
      {showCompareModal && jobsToCompare.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
          <div className="w-full max-w-4xl bg-[#111111] border border-red-900/40 rounded-2xl shadow-2xl p-6 glass-panel-red max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-red-900/30">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-red-500" />
                <h2 className="text-base font-extrabold text-white">AI Position Comparison Matrix</h2>
              </div>
              <button onClick={() => setShowCompareModal(false)} className="text-neutral-400 hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {jobsToCompare.map((j) => (
                <div key={j.id} className="p-5 rounded-2xl bg-black border border-red-900/30 space-y-4">
                  <div className="flex items-center gap-3">
                    <img src={j.companyLogo} alt={j.company} className="w-10 h-10 rounded-xl border border-neutral-800" />
                    <div>
                      <h3 className="text-sm font-extrabold text-white">{j.title}</h3>
                      <p className="text-xs text-neutral-400">{j.company} • {j.location}</p>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 font-mono text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Match Score:</span>
                      <span className="font-bold text-red-400">{j.matchScore}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Salary Range:</span>
                      <span className="font-bold text-emerald-400">${(j.salaryMin ?? 120000).toLocaleString()} - ${(j.salaryMax ?? 180000).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Remote Type:</span>
                      <span className="text-white">{j.remoteType}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-neutral-300 mb-2">Tech Stack</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {j.techStack.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-neutral-900 text-[10px] text-neutral-300 border border-neutral-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setShowCompareModal(false);
                      onSelectJob(j);
                    }}
                    className="w-full py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs"
                  >
                    View Full Job Details
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
