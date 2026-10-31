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
  FileText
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-[#050505]">
      {/* Candidate Hero HUD Banner */}
      <div className="p-6 rounded-3xl bg-[#111111] border border-red-900/30 glass-panel-red shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={candidate.avatar}
            alt={candidate.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-red-600/50 shadow-lg shadow-red-900/30"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold text-white">{candidate.name}</h1>
              <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-red-950 text-red-400 border border-red-800/50 font-mono">
                Candidate OS Active
              </span>
            </div>
            <p className="text-xs font-semibold text-neutral-300 mt-1">{candidate.title} • {candidate.location}</p>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {candidate.skills.slice(0, 5).map((sk) => (
                <span key={sk} className="px-2 py-0.5 rounded-md bg-black text-neutral-300 text-[10px] border border-neutral-800 font-mono">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Career Health Score Dial */}
        <div className="flex items-center gap-4 bg-black/80 p-4 rounded-2xl border border-red-900/40">
          <div className="text-right font-mono">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block">AI Career Health Score</span>
            <span className="text-2xl font-extrabold text-red-500 text-glow-red">
              94 / 100
            </span>
            <span className="text-[10px] text-emerald-400 block mt-0.5">Top 3% Vector Match</span>
          </div>
          <button
            onClick={() => onNavigateTab('resume')}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-600/30"
          >
            Optimize ATS Resume
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">Active Applications</span>
          <span className="text-2xl font-extrabold text-white mt-1 block">{applications.length}</span>
          <span className="text-[11px] text-red-400 flex items-center gap-1 mt-1 font-sans">
            <Clock className="w-3 h-3 text-red-500" /> 2 in Interview Stage
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">ATS Resume Rating</span>
          <span className="text-2xl font-extrabold text-red-500 mt-1 block">{candidate.atsScore}/100</span>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1 font-sans">
            <CheckCircle2 className="w-3 h-3" /> Keyword Density Optimized
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">Estimated Market Target</span>
          <span className="text-2xl font-extrabold text-emerald-400 mt-1 block">
            ${salaryData?.median ? salaryData.median.toLocaleString() : '195,000'}
          </span>
          <span className="text-[11px] text-neutral-400 flex items-center gap-1 mt-1 font-sans">
            <TrendingUp className="w-3 h-3 text-emerald-400" /> High Value Skill Stack
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">Interview AI Readiness</span>
          <span className="text-2xl font-extrabold text-red-400 mt-1 block">92%</span>
          <button onClick={() => onNavigateTab('interview')} className="text-[11px] text-red-400 hover:underline flex items-center gap-1 mt-1 font-sans font-bold">
            <Zap className="w-3 h-3 text-red-500" /> Practice Mock AI
          </button>
        </div>
      </div>

      {/* Dashboard Section Switcher & De-Congestion Controls */}
      <div className="bg-[#111111] border border-red-900/30 p-2.5 rounded-2xl glass-panel-red flex flex-col md:flex-row md:items-center justify-between gap-3">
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
                    ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-500 shadow-lg shadow-red-950/60'
                    : 'bg-black text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-neutral-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-extrabold ${
                    isActive ? 'bg-black/40 text-white' : 'bg-red-950 text-red-400 border border-red-800'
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
                <div className="lg:col-span-7 space-y-4 bg-[#111111] p-6 rounded-2xl border border-red-900/30 glass-panel-red">
                  <div className="flex items-center justify-between pb-3 border-b border-red-900/30">
                    <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-red-500" />
                      <span>Application Pipeline Funnel</span>
                    </h2>
                    <span className="text-xs text-neutral-400 font-mono">{applications.length} Active Positions</span>
                  </div>

                  <div className="space-y-3">
                    {applications.map((app) => (
                      <div key={app.id} className="p-4 rounded-xl bg-black border border-neutral-800 space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <img src={app.companyLogo} alt={app.company} className="w-10 h-10 rounded-xl object-cover border border-neutral-800" />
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
                                ? 'bg-red-950 text-red-400 border-red-800'
                                : 'bg-neutral-900 text-neutral-300 border-neutral-800'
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
                                <div className={`h-1.5 rounded-full ${isPassed ? 'bg-red-500 shadow-sm shadow-red-500' : 'bg-neutral-900'}`} />
                                <span className={`text-[9px] block ${isPassed ? 'text-red-400 font-bold' : 'text-neutral-600'}`}>{st}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Salary Predictor & Market Benchmarks */}
                <div className="lg:col-span-5 space-y-4 bg-[#111111] p-6 rounded-2xl border border-red-900/30 glass-panel-red">
                  <div className="flex items-center justify-between pb-3 border-b border-red-900/30">
                    <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-emerald-400" />
                      <span>AI Salary Benchmark</span>
                    </h2>
                    <span className="text-xs text-red-400 font-mono font-bold">Gemini 3.6 Flash</span>
                  </div>

                  {isLoadingSalary ? (
                    <div className="p-8 text-center text-xs text-neutral-400 font-mono">Loading live market benchmarks...</div>
                  ) : salaryData ? (
                    <div className="space-y-4 text-xs font-mono">
                      <div className="p-4 rounded-xl bg-black border border-neutral-800 text-center">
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
                            <span key={sk} className="px-2.5 py-1 rounded-lg bg-black text-red-400 text-[11px] border border-red-900/40">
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
              <div className="bg-[#111111] p-6 rounded-2xl border border-red-900/30 glass-panel-red space-y-4 font-mono">
                <div className="flex items-center justify-between pb-2 border-b border-red-900/30">
                  <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-red-500" />
                    <span>Recommended Skill Upskilling Courses</span>
                  </h2>
                  <span className="text-xs text-neutral-400 font-mono">Boost vector score by up to +18%</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {courses.map((crs) => (
                    <div key={crs.id} className="p-4 rounded-xl bg-black border border-neutral-800 space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="px-2 py-0.5 rounded bg-red-950 text-red-400 font-bold border border-red-800/50">
                          {crs.skillName}
                        </span>
                        <span className="text-neutral-400 flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {crs.rating}
                        </span>
                      </div>
                      <h3 className="text-xs font-extrabold text-white leading-snug">{crs.courseTitle}</h3>
                      <p className="text-[11px] text-neutral-400">{crs.provider} • {crs.duration}</p>
                      <button className="w-full mt-2 py-1.5 rounded-lg bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs flex items-center justify-center gap-1">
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
