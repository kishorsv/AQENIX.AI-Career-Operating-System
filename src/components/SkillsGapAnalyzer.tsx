import React, { useState, useEffect } from 'react';
import { UserProfile, Job } from '../types';
import { INITIAL_JOBS } from '../data/mockData';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Plus,
  Check,
  TrendingUp,
  Briefcase,
  Zap,
  Target,
  ArrowRight,
  Clock,
  BookOpen,
  Filter,
  Layers,
  ChevronRight,
  ShieldCheck,
  Award
} from 'lucide-react';

interface SkillsGapAnalyzerProps {
  candidate: UserProfile;
  jobs?: Job[];
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onNavigateTab?: (tab: string) => void;
}

interface MissingSkillItem {
  skill: string;
  priority: 'Critical' | 'High' | 'Recommended';
  category: string;
  requiredByJobs: string[];
  whyItMatters: string;
  quickLearningPath: string;
  estimatedTimeToAcquire: string;
}

interface MatchingSkillItem {
  skill: string;
  relevance: 'High' | 'Medium' | 'Foundational';
  matchedJobs: string[];
}

interface JobBreakdownItem {
  jobTitle: string;
  company: string;
  matchPercentage: number;
  topMatchedSkills: string[];
  criticalGaps: string[];
}

interface GapAnalysisData {
  overallMatchScore: number;
  summary: string;
  matchingSkills: MatchingSkillItem[];
  missingSkills: MissingSkillItem[];
  jobBreakdowns: JobBreakdownItem[];
  strategicAdvice: string[];
}

export const SkillsGapAnalyzer: React.FC<SkillsGapAnalyzerProps> = ({
  candidate,
  jobs = INITIAL_JOBS,
  onUpdateProfile,
  onNavigateTab,
}) => {
  // Select top 3 target jobs (from saved or highest match)
  const topTargetJobs = (jobs && jobs.length >= 3 ? jobs.slice(0, 3) : INITIAL_JOBS.slice(0, 3));

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [analysisData, setAnalysisData] = useState<GapAnalysisData | null>(null);
  const [priorityFilter, setPriorityFilter] = useState<'All' | 'Critical' | 'High' | 'Recommended'>('All');
  const [checkedSkills, setCheckedSkills] = useState<Record<string, boolean>>({});
  const [addedSkillsSuccess, setAddedSkillsSuccess] = useState<Record<string, boolean>>({});
  const [bulkAddSuccess, setBulkAddSuccess] = useState<boolean>(false);

  const runAnalysis = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/ai/skills-gap-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateSkills: candidate.skills || [],
          candidateResume: candidate.resumeText || '',
          targetRole: candidate.title || 'Senior Full Stack AI Engineer',
          targetJobs: topTargetJobs.map((j) => ({
            id: j.id,
            title: j.title,
            company: j.company,
            requirements: j.requirements || [],
            techStack: j.techStack || [],
            matchScore: j.matchScore,
          })),
        }),
      });

      if (res.ok) {
        const json = await res.json();
        if (json.data) {
          setAnalysisData(json.data);
        }
      }
    } catch (err) {
      console.error('Error running skills gap analysis:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis();
  }, [candidate.skills, candidate.title]);

  const handleToggleCheck = (skillName: string) => {
    setCheckedSkills((prev) => ({
      ...prev,
      [skillName]: !prev[skillName],
    }));
  };

  const handleAddSkillToProfile = (skillName: string) => {
    const current = candidate.skills || [];
    if (!current.includes(skillName)) {
      const updated = [...current, skillName];
      onUpdateProfile({ skills: updated });
      setAddedSkillsSuccess((prev) => ({ ...prev, [skillName]: true }));
      setTimeout(() => {
        setAddedSkillsSuccess((prev) => ({ ...prev, [skillName]: false }));
      }, 3000);
    }
  };

  const handleAddAllMissingSkills = () => {
    if (!analysisData) return;
    const current = candidate.skills || [];
    const missingToAdd = analysisData.missingSkills
      .map((m) => m.skill)
      .filter((s) => !current.includes(s));

    if (missingToAdd.length > 0) {
      const updated = [...current, ...missingToAdd];
      onUpdateProfile({ skills: updated, atsScore: Math.min((candidate.atsScore || 92) + 4, 98) });
      setBulkAddSuccess(true);
      setTimeout(() => setBulkAddSuccess(false), 3500);
    }
  };

  const filteredMissingSkills = analysisData?.missingSkills.filter((item) => {
    if (priorityFilter === 'All') return true;
    return item.priority === priorityFilter;
  }) || [];

  return (
    <div className="space-y-6">
      {/* Header Cockpit Banner */}
      <div className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-950/40">
              <Target className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  Gemini 3.8 Skills Gap Analyzer
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800/50 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  Neural Semantic Match
                </span>
              </div>
              <p className="text-xs text-neutral-300 mt-1 font-mono">
                Real-time gap detection comparing candidate profile against top 3 target job requirements.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={runAnalysis}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#050819] hover:bg-blue-950/70 text-cyan-300 border border-blue-800/60 font-mono text-xs font-semibold shadow-inner transition-all hover:scale-105 active:scale-95 disabled:opacity-60 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'Running Gemini Audit...' : 'Re-run Gap Analysis'}</span>
          </button>

          {analysisData && analysisData.missingSkills.length > 0 && (
            <button
              onClick={handleAddAllMissingSkills}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] hover:opacity-95 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add All Gaps to Profile</span>
            </button>
          )}
        </div>
      </div>

      {/* Bulk Add Success Banner */}
      {bulkAddSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 shadow-xl backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-xs font-mono text-emerald-200">
              <strong>All missing skills added to your profile!</strong> Candidate profile vectors updated and ATS compatibility increased.
            </div>
          </div>
        </div>
      )}

      {/* Top 3 Target Saved Jobs Cards */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 font-mono flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>Target Benchmark Roles (Top 3 Jobs)</span>
          </span>
          <span className="text-[11px] text-neutral-400 font-mono">
            Evaluated against candidate skill vectors
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topTargetJobs.map((job, idx) => (
            <div
              key={job.id || idx}
              className="p-4 rounded-2xl bg-[#090e26]/85 border border-blue-900/40 shadow-lg backdrop-blur-md space-y-2.5 transition-all hover:border-cyan-500/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-mono text-cyan-400 font-bold block truncate">
                    {job.company}
                  </span>
                  <h4 className="text-sm font-bold text-white truncate" title={job.title}>
                    {job.title}
                  </h4>
                </div>
                <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800/50 shrink-0">
                  {job.matchScore || 94}% Match
                </span>
              </div>

              <div className="text-[11px] text-neutral-400 font-mono">
                {job.location} • {job.remoteType}
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {(job.techStack || []).slice(0, 4).map((sk) => (
                  <span
                    key={sk}
                    className="px-2 py-0.5 rounded-md bg-[#050819] text-neutral-300 text-[10px] border border-blue-900/50 font-mono"
                  >
                    {sk}
                  </span>
                ))}
                {(job.techStack || []).length > 4 && (
                  <span className="px-1.5 py-0.5 text-[10px] text-neutral-500 font-mono">
                    +{job.techStack.length - 4} more
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Metrics Cockpit */}
      {analysisData && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
          <div className="p-5 rounded-2xl bg-[#090e26]/90 border border-blue-900/40 shadow-lg">
            <span className="text-xs text-neutral-400 block">Overall Target Match</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-cyan-400">
                {analysisData.overallMatchScore}%
              </span>
              <span className="text-[10px] text-emerald-400 font-sans">High Alignment</span>
            </div>
            <div className="w-full bg-[#050819] h-1.5 rounded-full mt-2 overflow-hidden border border-blue-900/40">
              <div
                className="h-full bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] rounded-full transition-all duration-1000"
                style={{ width: `${analysisData.overallMatchScore}%` }}
              />
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#090e26]/90 border border-blue-900/40 shadow-lg">
            <span className="text-xs text-neutral-400 block">Matching Tech Stack</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-emerald-400">
                {analysisData.matchingSkills.length}
              </span>
              <span className="text-xs text-neutral-400">Skills Verified</span>
            </div>
            <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-2 font-sans">
              <CheckCircle2 className="w-3 h-3" /> Core requirements verified
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#090e26]/90 border border-blue-900/40 shadow-lg">
            <span className="text-xs text-neutral-400 block">Identified Missing Skills</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-amber-400">
                {analysisData.missingSkills.length}
              </span>
              <span className="text-xs text-neutral-400">Skill Gaps</span>
            </div>
            <span className="text-[11px] text-amber-300/90 flex items-center gap-1 mt-2 font-sans">
              <AlertCircle className="w-3 h-3 text-amber-400" /> Focus areas for interview callbacks
            </span>
          </div>

          <div className="p-5 rounded-2xl bg-[#090e26]/90 border border-blue-900/40 shadow-lg">
            <span className="text-xs text-neutral-400 block">Critical Priority Gaps</span>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-extrabold text-rose-400">
                {analysisData.missingSkills.filter((m) => m.priority === 'Critical').length}
              </span>
              <span className="text-xs text-neutral-400">Must-Have</span>
            </div>
            <span className="text-[11px] text-neutral-400 flex items-center gap-1 mt-2 font-sans">
              <Zap className="w-3 h-3 text-cyan-400" /> 1-Click add to ATS profile
            </span>
          </div>
        </div>
      )}

      {/* Summary Narrative */}
      {analysisData?.summary && (
        <div className="p-5 rounded-2xl bg-[#050819] border border-blue-900/60 shadow-inner flex items-start gap-3.5">
          <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-300 font-mono">
              Gemini Executive Career Synthesis
            </h4>
            <p className="text-xs text-neutral-200 leading-relaxed font-sans">
              {analysisData.summary}
            </p>
          </div>
        </div>
      )}

      {/* MAIN CHECKLIST SECTION: Missing Skills */}
      <div className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-blue-900/40 pb-4">
          <div>
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-400" />
              <span>Missing Skills Checklist</span>
            </h3>
            <p className="text-xs text-neutral-400 font-mono mt-0.5">
              Check off skills as you learn them, or click '+ Add to Profile' to update your live candidate vector state.
            </p>
          </div>

          {/* Priority Filter Tabs */}
          <div className="flex items-center gap-1 bg-[#050819] p-1 rounded-xl border border-blue-900/50 font-mono text-xs">
            {(['All', 'Critical', 'High', 'Recommended'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setPriorityFilter(filter)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  priorityFilter === filter
                    ? 'bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white shadow-md'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {filter}
                {analysisData && (
                  <span className="ml-1 text-[10px] opacity-80">
                    (
                    {filter === 'All'
                      ? analysisData.missingSkills.length
                      : analysisData.missingSkills.filter((m) => m.priority === filter).length}
                    )
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Missing Skills Checklist Items */}
        <div className="space-y-3">
          {filteredMissingSkills.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h4 className="text-sm font-bold text-white font-mono">No Missing Skills in this Category</h4>
              <p className="text-xs text-neutral-400 font-sans">
                Your profile covers all requirements under this filter selection.
              </p>
            </div>
          ) : (
            filteredMissingSkills.map((item, index) => {
              const isChecked = !!checkedSkills[item.skill];
              const isAdded = !!addedSkillsSuccess[item.skill] || (candidate.skills || []).includes(item.skill);

              return (
                <div
                  key={item.skill || index}
                  className={`p-4 rounded-2xl border transition-all ${
                    isChecked || isAdded
                      ? 'bg-blue-950/20 border-cyan-500/40 shadow-md'
                      : 'bg-[#050819]/90 border-blue-900/50 hover:border-blue-800'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      {/* Checkbox */}
                      <button
                        onClick={() => handleToggleCheck(item.skill)}
                        className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 cursor-pointer transition-all ${
                          isChecked || isAdded
                            ? 'bg-cyan-500 border-cyan-400 text-black'
                            : 'bg-black/50 border-neutral-700 hover:border-cyan-400 text-transparent'
                        }`}
                        title={isChecked ? 'Mark as pending' : 'Mark as learned/checked'}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </button>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-bold font-mono ${
                              isChecked || isAdded ? 'text-cyan-300 line-through opacity-80' : 'text-white'
                            }`}
                          >
                            {item.skill}
                          </span>

                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#090e26] text-neutral-300 border border-blue-900/50">
                            {item.category}
                          </span>

                          {/* Priority Pill */}
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              item.priority === 'Critical'
                                ? 'bg-amber-950/80 text-amber-300 border border-amber-800/60'
                                : item.priority === 'High'
                                ? 'bg-cyan-950 text-cyan-300 border border-cyan-800/50'
                                : 'bg-purple-950 text-purple-300 border border-purple-800/50'
                            }`}
                          >
                            {item.priority} Priority
                          </span>

                          {isAdded && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-800/50 flex items-center gap-1">
                              <Check className="w-2.5 h-2.5" /> Added to Profile
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                          {item.whyItMatters}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-neutral-400 font-mono">
                          <span className="flex items-center gap-1 text-cyan-400">
                            <Briefcase className="w-3 h-3 text-cyan-400" />
                            <span>Required by: {item.requiredByJobs.join(', ')}</span>
                          </span>

                          <span className="flex items-center gap-1 text-neutral-300">
                            <BookOpen className="w-3 h-3 text-cyan-400" />
                            <span>Roadmap: {item.quickLearningPath}</span>
                          </span>

                          <span className="flex items-center gap-1 text-neutral-400">
                            <Clock className="w-3 h-3 text-neutral-400" />
                            <span>~{item.estimatedTimeToAcquire}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Button: Add to Profile Skills */}
                    <div className="sm:self-center shrink-0">
                      {isAdded ? (
                        <div className="px-3 py-1.5 rounded-xl bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 text-xs font-mono font-bold flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>In Profile</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleAddSkillToProfile(item.skill)}
                          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] hover:opacity-95 text-white font-mono text-xs font-bold shadow-md shadow-blue-600/25 transition-all hover:scale-105 active:scale-95 cursor-pointer flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to My Skills</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Verified Matching Skills Section */}
      {analysisData && analysisData.matchingSkills.length > 0 && (
        <div className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-4">
          <div className="flex items-center justify-between border-b border-blue-900/40 pb-3">
            <h3 className="text-base font-extrabold text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <span>Verified Matching Skills ({analysisData.matchingSkills.length})</span>
            </h3>
            <span className="text-[11px] text-cyan-400 font-mono">
              Already optimized on your resume
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {analysisData.matchingSkills.map((m, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-[#050819] border border-blue-900/50 flex items-center gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs font-bold text-white block truncate font-mono">
                    {m.skill}
                  </span>
                  <span className="text-[10px] text-neutral-400 font-mono truncate block">
                    {m.relevance} Relevance • {m.matchedJobs.length} roles
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Job-by-Job Requirement Breakdown Cards */}
      {analysisData?.jobBreakdowns && analysisData.jobBreakdowns.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300 font-mono flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <span>Target Role Deep-Dive Comparison</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {analysisData.jobBreakdowns.map((jb, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#090e26]/90 border border-blue-900/40 shadow-lg space-y-3"
              >
                <div className="flex items-start justify-between gap-2 border-b border-blue-900/40 pb-2.5">
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block">
                      {jb.company}
                    </span>
                    <h4 className="text-xs font-bold text-white truncate" title={jb.jobTitle}>
                      {jb.jobTitle}
                    </h4>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800/40 font-bold shrink-0">
                    {jb.matchPercentage}%
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold block">
                    Top Matched Skills
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {jb.topMatchedSkills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2 py-0.5 rounded bg-emerald-950/40 text-emerald-300 text-[10px] border border-emerald-800/40 font-mono"
                      >
                        ✓ {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {jb.criticalGaps.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-mono uppercase text-amber-400 font-bold block">
                      Key Missing Skills
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {jb.criticalGaps.map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded bg-amber-950/40 text-amber-300 text-[10px] border border-amber-800/40 font-mono"
                        >
                          ✕ {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strategic Advice from Gemini */}
      {analysisData?.strategicAdvice && analysisData.strategicAdvice.length > 0 && (
        <div className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-extrabold text-white font-mono uppercase tracking-wider">
              Gemini AI Strategic Gap Closure Roadmap
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {analysisData.strategicAdvice.map((advice, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[#050819] border border-blue-900/50 space-y-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-950 text-cyan-300 text-[11px] font-mono font-bold flex items-center justify-center border border-cyan-800/50 shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-white font-mono">Action Step {idx + 1}</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-sans">{advice}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
