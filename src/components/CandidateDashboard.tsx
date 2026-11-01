import React, { useState, useEffect } from 'react';
import { UserProfile, Application, Job, SkillCourse, AISalaryPrediction } from '../types';
import { CareerSalaryAnalytics } from './CareerSalaryAnalytics';
import { InterviewScheduler } from './InterviewScheduler';
import { InterviewCalendarView } from './InterviewCalendarView';
import { DailyInterviewTipWidget } from './DailyInterviewTipWidget';
import { RecordedInterviewArchive } from './RecordedInterviewArchive';
import { GlobalCandidateLeaderboard } from './GlobalCandidateLeaderboard';
import { ProfessionalNetworkingFeed } from './ProfessionalNetworkingFeed';
import {
  Briefcase,
  Sparkles,
  TrendingUp,
  DollarSign,
  BookOpen,
  Clock,
  CheckCircle2,
  ExternalLink,
  Brain,
  Zap,
  Star,
  Calendar,
  Trophy,
  Users,
  LayoutGrid,
  Maximize2,
  SlidersHorizontal,
  Compass,
  FileText,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CandidateDashboardProps {
  candidate: UserProfile;
  applications: Application[];
  jobs: Job[];
  courses: SkillCourse[];
  onSelectJob: (job: Job) => void;
  onNavigateTab: (tab: string) => void;
}

export const CandidateDashboard: React.FC<CandidateDashboardProps> = ({
  candidate,
  applications,
  jobs,
  courses,
  onSelectJob,
  onNavigateTab,
}) => {
  const [salaryData, setSalaryData] = useState<AISalaryPrediction | null>(null);
  const [isLoadingSalary, setIsLoadingSalary] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'interviews' | 'salary' | 'leaderboard' | 'courses' | 'all'>('overview');
  const [layoutDensity, setLayoutDensity] = useState<'spacious' | 'compact'>('spacious');
  const [showChecklist, setShowChecklist] = useState(false);

  // Profile completion calculation based on filled profile fields
  const profileFieldsList = [
    { key: 'name', label: 'Full Name', completed: Boolean(candidate.name?.trim()), hint: 'Add full name' },
    { key: 'title', label: 'Job Headline', completed: Boolean(candidate.title?.trim()), hint: 'Add target role title' },
    { key: 'email', label: 'Email Address', completed: Boolean(candidate.email?.trim()), hint: 'Add contact email' },
    { key: 'phone', label: 'Phone Number', completed: Boolean(candidate.phone?.trim()), hint: 'Add contact phone' },
    { key: 'location', label: 'Location', completed: Boolean(candidate.location?.trim()), hint: 'Set location' },
    { key: 'avatar', label: 'Profile Photo', completed: Boolean(candidate.avatar?.trim()), hint: 'Upload headshot' },
    { key: 'bio', label: 'Professional Bio', completed: Boolean(candidate.bio && candidate.bio.trim().length >= 20), hint: 'Add executive bio' },
    { key: 'skills', label: 'Core Skills (3+)', completed: Boolean(candidate.skills && candidate.skills.length >= 3), hint: 'List at least 3 skills' },
    { key: 'experience', label: 'Work History', completed: Boolean((candidate.experiences && candidate.experiences.length > 0) || candidate.experienceYears > 0), hint: 'Add work experiences' },
    { key: 'education', label: 'Education', completed: Boolean(candidate.education && candidate.education.length > 0), hint: 'Add university/degree' },
    { key: 'links', label: 'Portfolio / GitHub', completed: Boolean(candidate.githubUrl || candidate.linkedinUrl || candidate.portfolioUrl), hint: 'Add social or portfolio link' },
    { key: 'resumeFile', label: 'Uploaded PDF Resume', completed: Boolean(candidate.resumeFileName), hint: 'Attach resume file' },
    { key: 'resumeText', label: 'ATS Resume Text', completed: Boolean(candidate.resumeText && candidate.resumeText.trim().length >= 50), hint: 'Provide ATS resume text for deep parsing' },
    { key: 'compensation', label: 'Target Salary', completed: Boolean(candidate.expectedSalary && candidate.expectedSalary > 0), hint: 'Set target compensation' },
    { key: 'workAuth', label: 'Work Authorization', completed: Boolean(candidate.workAuthorization?.trim()), hint: 'Specify visa / authorization' },
  ];

  const completedFieldCount = profileFieldsList.filter((f) => f.completed).length;
  const totalFieldCount = profileFieldsList.length;
  const profileCompletionPercentage = Math.round((completedFieldCount / totalFieldCount) * 100);
  const incompleteFields = profileFieldsList.filter((f) => !f.completed);

  // SVG circular ring metrics
  const ringRadius = 34;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const strokeDashoffset = ringCircumference - (ringCircumference * profileCompletionPercentage) / 100;

  useEffect(() => {
    const fetchSalaryPrediction = async () => {
      setIsLoadingSalary(true);
      try {
        const res = await fetch('/api/ai/salary-predictor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            role: candidate.title,
            location: candidate.location,
            experienceYears: candidate.experienceYears,
            skills: candidate.skills,
          }),
        });
        const data = await res.json();
        setSalaryData(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoadingSalary(false);
      }
    };

    fetchSalaryPrediction();
  }, [candidate]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Candidate Hero HUD Banner */}
      <div className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-2xl backdrop-blur-xl flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        {/* Left: Avatar & Candidate Identity */}
        <div className="flex items-center gap-5">
          <img
            src={candidate.avatar}
            alt={candidate.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-500/50 shadow-lg shadow-cyan-950/40"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white">{candidate.name}</h1>
              <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/50 font-mono">
                Candidate OS Active
              </span>
            </div>
            <p className="text-xs font-semibold text-neutral-300 mt-1">{candidate.title} • {candidate.location}</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {candidate.skills.slice(0, 5).map((sk) => (
                <span key={sk} className="px-2 py-0.5 rounded-md bg-[#050819] text-cyan-300 text-[10px] border border-blue-900/50 font-mono">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Profile Completion Progress Ring & Career Health Score */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          {/* Profile Completion Progress Ring Component */}
          <div className="flex items-center gap-4 bg-[#050819]/90 p-4 rounded-2xl border border-blue-900/50 relative shadow-inner">
            {/* Circular Progress Ring */}
            <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
              <svg className="w-20 h-20 -rotate-90 transform" viewBox="0 0 84 84">
                <defs>
                  <linearGradient id="profileRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F7CFF" />
                    <stop offset="50%" stopColor="#8257FF" />
                    <stop offset="100%" stopColor="#36D9FF" />
                  </linearGradient>
                </defs>
                {/* Background Ring Track */}
                <circle
                  cx="42"
                  cy="42"
                  r={ringRadius}
                  className="stroke-blue-950/80"
                  strokeWidth="6"
                  fill="transparent"
                />
                {/* Foreground Animated Value Ring */}
                <circle
                  cx="42"
                  cy="42"
                  r={ringRadius}
                  stroke="url(#profileRingGradient)"
                  strokeWidth="6"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              {/* Value in Center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-sm font-black text-white font-mono leading-none tracking-tight">
                  {profileCompletionPercentage}%
                </span>
                <span className="text-[8px] font-bold text-cyan-400 uppercase tracking-wider font-mono mt-0.5">
                  Complete
                </span>
              </div>
            </div>

            {/* Profile Info and CTA Button */}
            <div className="space-y-1 min-w-[190px]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 font-mono">
                  Profile Completion
                </span>
                <span className="text-[10px] text-cyan-400 font-mono font-semibold">
                  {completedFieldCount}/{totalFieldCount}
                </span>
              </div>

              {profileCompletionPercentage < 100 ? (
                <>
                  <div className="flex items-center gap-1.5 text-[10px] text-amber-300/90 font-mono">
                    <AlertCircle className="w-3 h-3 text-amber-400 flex-shrink-0" />
                    <span className="truncate max-w-[170px]" title={incompleteFields[0]?.label}>
                      Missing: {incompleteFields[0]?.label}
                    </span>
                  </div>

                  {/* CTA button to navigate to the resume editor when below 100% */}
                  <button
                    onClick={() => onNavigateTab('resume')}
                    className="mt-1.5 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] hover:opacity-95 text-white font-bold text-xs shadow-md shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Complete in Resume Editor</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>100% Profile Optimized</span>
                  </div>

                  <button
                    onClick={() => onNavigateTab('resume')}
                    className="mt-1.5 w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-950/80 hover:bg-blue-900/70 text-cyan-300 border border-blue-800/50 text-xs font-semibold transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Edit Resume & Profile</span>
                  </button>
                </>
              )}

              {/* Toggle to inspect all checklist fields */}
              <button
                onClick={() => setShowChecklist(!showChecklist)}
                className="text-[10px] text-cyan-400/80 hover:text-cyan-300 font-mono flex items-center gap-0.5 pt-0.5 transition-colors cursor-pointer"
              >
                {showChecklist ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                <span>{showChecklist ? 'Hide profile checklist' : 'View checklist details'}</span>
              </button>
            </div>
          </div>

          {/* AI Career Health Score Dial */}
          <div className="flex items-center gap-4 bg-[#050819]/90 p-4 rounded-2xl border border-blue-900/50">
            <div className="text-right font-mono">
              <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">AI Career Health Score</span>
              <span className="text-2xl font-extrabold text-cyan-400">
                94 / 100
              </span>
              <span className="text-[10px] text-emerald-400 block mt-0.5">Top 3% Vector Match</span>
            </div>
            <button
              onClick={() => onNavigateTab('resume')}
              className="px-3.5 py-2.5 rounded-xl bg-blue-950/80 hover:bg-blue-900/70 text-cyan-300 border border-blue-800/50 font-bold text-xs shadow transition-all hover:scale-105 cursor-pointer"
            >
              ATS Score
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Profile Completion Checklist Panel */}
      <AnimatePresence>
        {showChecklist && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-5 rounded-2xl bg-[#090e26]/95 border border-cyan-500/30 shadow-xl backdrop-blur-xl space-y-4">
              <div className="flex items-center justify-between border-b border-blue-900/40 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white font-mono">Profile Completion Breakdown</h3>
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-cyan-950 text-cyan-300 border border-cyan-800/40">
                    {profileCompletionPercentage}% Complete ({completedFieldCount} of {totalFieldCount})
                  </span>
                </div>
                {profileCompletionPercentage < 100 && (
                  <button
                    onClick={() => onNavigateTab('resume')}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow transition-all hover:scale-105 cursor-pointer"
                  >
                    <span>Fix in Resume Editor</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {profileFieldsList.map((item) => (
                  <div
                    key={item.key}
                    className={`p-2.5 rounded-xl border flex items-start gap-2 transition-all ${
                      item.completed
                        ? 'bg-blue-950/20 border-blue-900/40 text-neutral-200'
                        : 'bg-amber-950/15 border-amber-900/40 text-neutral-300'
                    }`}
                  >
                    {item.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="text-[11px] leading-tight min-w-0">
                      <div className="font-semibold text-white truncate">{item.label}</div>
                      <div className="text-[10px] text-neutral-400 truncate mt-0.5 font-mono">
                        {item.completed ? 'Completed' : item.hint}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        <div className="p-4 rounded-2xl bg-[#090e26]/80 border border-blue-900/40 backdrop-blur-md">
          <span className="text-xs text-neutral-400 block">Active Applications</span>
          <span className="text-2xl font-extrabold text-white mt-1 block">{applications.length}</span>
          <span className="text-[11px] text-cyan-400 flex items-center gap-1 mt-1 font-sans">
            <Clock className="w-3 h-3 text-cyan-400" /> 2 in Interview Stage
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#090e26]/80 border border-blue-900/40 backdrop-blur-md">
          <span className="text-xs text-neutral-400 block">ATS Resume Rating</span>
          <span className="text-2xl font-extrabold text-cyan-400 mt-1 block">{candidate.atsScore}/100</span>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-sans">
            <CheckCircle2 className="w-3 h-3" /> Keyword Density Optimized
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#090e26]/80 border border-blue-900/40 backdrop-blur-md">
          <span className="text-xs text-neutral-400 block">Estimated Market Target</span>
          <span className="text-2xl font-extrabold text-emerald-400 mt-1 block">
            ${salaryData?.median ? salaryData.median.toLocaleString() : '195,000'}
          </span>
          <span className="text-[11px] text-neutral-400 flex items-center gap-1 mt-1 font-sans">
            <TrendingUp className="w-3 h-3 text-emerald-400" /> High Value Skill Stack
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#090e26]/80 border border-blue-900/40 backdrop-blur-md">
          <span className="text-xs text-neutral-400 block">Interview AI Readiness</span>
          <span className="text-2xl font-extrabold text-violet-400 mt-1 block">92%</span>
          <button onClick={() => onNavigateTab('interview')} className="text-[11px] text-cyan-400 hover:underline flex items-center gap-1 mt-1 font-sans font-bold">
            <Zap className="w-3 h-3 text-cyan-400" /> Practice Mock AI
          </button>
        </div>
      </div>

      {/* Dashboard Section Switcher & De-Congestion Controls */}
      <div className="bg-[#090e26]/90 border border-blue-900/40 p-2.5 rounded-2xl backdrop-blur-xl flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Module Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 text-xs font-sans no-scrollbar">
          {[
            { id: 'overview', label: 'Command Center', icon: Compass },
            { id: 'interviews', label: 'Interviews & Calendar', icon: Calendar, badge: '2 Upcoming' },
            { id: 'salary', label: 'Salary & Negotiation', icon: DollarSign },
            { id: 'leaderboard', label: 'Leaderboard & Community', icon: Trophy, badge: '#5 Rank' },
            { id: 'courses', label: 'Upskilling Courses', icon: BookOpen },
            { id: 'all', label: 'Full View (All)', icon: LayoutGrid }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold transition-all shrink-0 border ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-cyan-400 shadow-lg shadow-cyan-950/60'
                    : 'bg-[#050819] text-neutral-400 border-blue-950 hover:text-white hover:border-blue-800'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-extrabold ${
                    isActive ? 'bg-black/40 text-white' : 'bg-blue-950 text-cyan-300 border border-blue-800'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Layout Density Switcher */}
        <div className="flex items-center gap-2 self-end md:self-auto shrink-0 border-t md:border-t-0 border-neutral-800 pt-2 md:pt-0">
          <span className="text-[10px] text-neutral-400 uppercase font-mono hidden sm:inline">Density:</span>
          <div className="flex items-center gap-1 bg-black p-1 rounded-xl border border-neutral-800 text-[11px] font-sans">
            <button
              onClick={() => setLayoutDensity('spacious')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                layoutDensity === 'spacious'
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              <Maximize2 className="w-3 h-3" />
              <span>Spacious</span>
            </button>
            <button
              onClick={() => setLayoutDensity('compact')}
              className={`px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-all ${
                layoutDensity === 'compact'
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>Compact</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Content Views based on activeTab & layoutDensity */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className={layoutDensity === 'spacious' ? 'space-y-8' : 'grid grid-cols-1 gap-6'}
        >
          {/* --- TAB 1: OVERVIEW / COMMAND CENTER --- */}
          {(activeTab === 'overview' || activeTab === 'all') && (
            <div className="space-y-6">
              {/* Daily Tip Banner */}
              <DailyInterviewTipWidget
                candidate={candidate}
                applications={applications}
                onNavigateTab={onNavigateTab}
              />

              {/* Main Grid: Application Funnel & AI Salary Benchmark */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Active Applications Funnel */}
                <div className="lg:col-span-7 space-y-4 bg-[#090e26]/90 p-6 rounded-2xl border border-blue-900/40 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 border-b border-blue-900/40">
                    <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-cyan-400" />
                      <span>Application Pipeline Funnel</span>
                    </h2>
                    <span className="text-xs text-neutral-400 font-mono">{applications.length} Active Positions</span>
                  </div>

                  <div className="space-y-3">
                    {applications.map((app) => (
                      <div key={app.id} className="p-4 rounded-xl bg-[#050819] border border-blue-900/30 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <img src={app.companyLogo} alt={app.company} className="w-10 h-10 rounded-xl object-cover border border-blue-900/40" />
                            <div>
                              <h3 className="text-xs font-bold text-white">{app.jobTitle}</h3>
                              <p className="text-[11px] text-neutral-400">{app.company} • Applied {app.appliedAt}</p>
                            </div>
                          </div>

                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold border font-mono ${
                              app.status === 'Offer'
                                ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                                : app.status === 'Interview'
                                ? 'bg-cyan-950 text-cyan-400 border-cyan-800'
                                : 'bg-[#090e26] text-neutral-300 border-blue-900/50'
                            }`}
                          >
                            {app.status}
                          </span>
                        </div>

                        {/* Funnel Progress Tracker */}
                        <div className="grid grid-cols-4 gap-1 pt-1 font-mono">
                          {['Applied', 'Screening', 'Interview', 'Offer'].map((st, idx) => {
                            const statuses = ['Applied', 'Screening', 'Interview', 'Offer'];
                            const currentIdx = statuses.indexOf(app.status);
                            const isPassed = idx <= currentIdx;
                            return (
                              <div key={st} className="text-center space-y-1">
                                <div className={`h-1.5 rounded-full ${isPassed ? 'bg-cyan-400 shadow-sm shadow-cyan-400' : 'bg-neutral-800'}`} />
                                <span className={`text-[9px] block ${isPassed ? 'text-cyan-400 font-bold' : 'text-neutral-500'}`}>{st}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Salary Predictor & Market Benchmarks */}
                <div className="lg:col-span-5 space-y-4 bg-[#090e26]/90 p-6 rounded-2xl border border-blue-900/40 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 border-b border-blue-900/40">
                    <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-emerald-400" />
                      <span>AI Salary Benchmark</span>
                    </h2>
                    <span className="text-xs text-cyan-400 font-mono font-bold">Gemini 3.6 Flash</span>
                  </div>

                  {isLoadingSalary ? (
                    <div className="p-8 text-center text-xs text-neutral-400 font-mono">Loading live market benchmarks...</div>
                  ) : salaryData ? (
                    <div className="space-y-4 text-xs font-mono">
                      <div className="p-4 rounded-xl bg-[#050819] border border-blue-900/40 text-center">
                        <span className="text-neutral-400 block text-[11px]">Median Market Value</span>
                        <span className="text-3xl font-extrabold text-emerald-400 mt-1 block">
                          ${(salaryData?.median ?? 195000).toLocaleString()}/yr
                        </span>
                        <span className="text-[10px] text-neutral-400 mt-1 block">
                          Target Range: ${(salaryData?.estimatedMin ?? 160000).toLocaleString()} - ${(salaryData?.estimatedMax ?? 240000).toLocaleString()}
                        </span>
                      </div>

                      <div>
                        <span className="font-bold text-neutral-300 block mb-1.5">High-Value Skill Multipliers</span>
                        <div className="flex flex-wrap gap-1.5">
                          {salaryData.highValueSkills?.map((sk) => (
                            <span key={sk} className="px-2.5 py-1 rounded-lg bg-[#050819] text-cyan-300 text-[11px] border border-blue-900/50">
                              +{sk}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-bold text-neutral-300 block mb-1.5">Market Drivers</span>
                        <ul className="space-y-1 text-neutral-400 text-[11px] list-disc list-inside">
                          {salaryData.keyDrivers?.map((drv, idx) => (
                            <li key={idx}>{drv}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          )}

          {/* --- TAB 2: INTERVIEWS & CALENDAR --- */}
          {(activeTab === 'interviews' || activeTab === 'all') && (
            <div className="space-y-8">
              {/* Interview Calendar Grid */}
              <InterviewCalendarView candidate={candidate} applications={applications} onNavigateTab={onNavigateTab} />

              {/* Self-Service Interview Scheduler Section */}
              <InterviewScheduler candidate={candidate} applications={applications} onNavigateTab={onNavigateTab} />

              {/* Recorded Video Archive */}
              <RecordedInterviewArchive candidate={candidate} />
            </div>
          )}

          {/* --- TAB 3: SALARY & NEGOTIATION --- */}
          {(activeTab === 'salary' || activeTab === 'all') && (
            <div className="space-y-8">
              {/* Comprehensive Career Salary Analytics & Advisor */}
              <CareerSalaryAnalytics candidate={candidate} />
            </div>
          )}

          {/* --- TAB 4: LEADERBOARD & COMMUNITY --- */}
          {(activeTab === 'leaderboard' || activeTab === 'all') && (
            <div className="space-y-8">
              {/* Global Candidate Leaderboard */}
              <GlobalCandidateLeaderboard candidate={candidate} />

              {/* Professional Networking & Industry Feed */}
              <ProfessionalNetworkingFeed candidate={candidate} />
            </div>
          )}

          {/* --- TAB 5: UPSKILLING COURSES & ATS --- */}
          {(activeTab === 'courses' || activeTab === 'all') && (
            <div className="space-y-8">
              {/* Recommended Skill Courses */}
              <div className="bg-[#090e26]/90 p-6 rounded-2xl border border-blue-900/40 backdrop-blur-xl space-y-4 font-mono">
                <div className="flex items-center justify-between pb-2 border-b border-blue-900/40">
                  <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-cyan-400" />
                    <span>Recommended Skill Upskilling Courses</span>
                  </h2>
                  <span className="text-xs text-neutral-400 font-mono">Boost vector score by up to +18%</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {courses.map((crs) => (
                    <div key={crs.id} className="p-4 rounded-xl bg-[#050819] border border-blue-900/30 space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 font-bold border border-cyan-800/50">
                          {crs.skillName}
                        </span>
                        <span className="text-neutral-400 flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {crs.rating}
                        </span>
                      </div>
                      <h3 className="text-xs font-extrabold text-white leading-snug">{crs.courseTitle}</h3>
                      <p className="text-[11px] text-neutral-400">{crs.provider} • {crs.duration}</p>
                      <button className="w-full mt-2 py-1.5 rounded-lg bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] hover:opacity-95 text-white font-bold text-xs flex items-center justify-center gap-1 transition-all">
                        <span>Start Course</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
