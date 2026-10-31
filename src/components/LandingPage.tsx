import React, { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Brain,
  Shield,
  Zap,
  CheckCircle2,
  TrendingUp,
  Briefcase,
  Mic,
  FileText,
  BarChart3,
  Bot,
  Users,
  Star,
  ChevronRight,
  DollarSign,
  Compass,
  Cpu,
  Layers,
  Search,
  ExternalLink,
  ChevronDown,
  Building2,
  Globe,
  Award,
  Sun,
  Moon,
  GraduationCap,
  BriefcaseBusiness,
  Shuffle,
  Eye,
  SlidersHorizontal,
  Check,
  LayoutGrid
} from 'lucide-react';
import { AqenixLogo } from './AqenixLogo';
import { ThreeCareerScene } from './ThreeCareerScene';
import { UserProfile, UserRole } from '../types';

interface LandingPageProps {
  user: UserProfile;
  onOpenAuth: () => void;
  onNavigateTab: (tab: string) => void;
  onSelectRole: (role: UserRole) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  user,
  onOpenAuth,
  onNavigateTab,
  onSelectRole,
  darkMode,
  setDarkMode,
}) => {
  const [careerGoalInput, setCareerGoalInput] = useState('');
  const [activeFeatureTab, setActiveFeatureTab] = useState<'matching' | 'interview' | 'ats' | 'salary'>('matching');
  const [activePreviewTab, setActivePreviewTab] = useState<'candidate' | 'resume' | 'interview' | 'recruiter'>('candidate');
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);

  const handleGoalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (careerGoalInput.trim()) {
      onNavigateTab('explore');
    } else {
      onOpenAuth();
    }
  };

  const featureTabs = [
    {
      id: 'matching',
      label: 'Vector AI Matching',
      icon: <Brain className="w-4 h-4 text-cyan-400" />,
      tagline: 'High-Dimensional Skill Alignment',
      description:
        'Traditional keywords miss your depth. AQENIX converts your projects, GitHub repositories, and architectural experience into 1536-dimensional vectors to discover roles matching your true capability.',
      stats: '96.4% Precision Match',
      highlightBadge: 'Gemini 3.6 Embeddings',
      preview: {
        title: 'Senior Distributed Systems Architect',
        company: 'ScaleAI',
        location: 'San Francisco, CA (Remote)',
        matchScore: 97,
        skillsMatched: ['Raft Consensus', 'Go', 'Kubernetes', 'High Throughput'],
        salary: '$220k - $275k + 0.12% Equity',
      },
    },
    {
      id: 'interview',
      label: 'Voice AI Interview Coach',
      icon: <Mic className="w-4 h-4 text-violet-400" />,
      tagline: 'Real-Time Voice & Behavioral Simulation',
      description:
        'Practice real technical screens and behavioral questions with instant voice recognition. Receive actionable feedback on your STAR answer structure, clarity, and tone before facing recruiters.',
      stats: '150+ Technical Rubrics',
      highlightBadge: 'Real-Time Audio Coaching',
      preview: {
        title: 'System Design: Design Rate Limiter',
        score: '9.4 / 10',
        feedback: 'Strong trade-off explanation regarding token bucket vs leaky bucket. Solid latency awareness.',
        status: 'Interview Ready',
      },
    },
    {
      id: 'ats',
      label: 'Next-Gen ATS Resume Engine',
      icon: <FileText className="w-4 h-4 text-blue-400" />,
      tagline: 'Algorithmic Keyword & Impact Scoring',
      description:
        'Eliminate the black-hole ATS rejection. Analyze your resume against live employer job requisitions, fix missing hard skills, quantify impact, and export professional PDFs in one click.',
      stats: '98% ATS Parse Rate',
      highlightBadge: 'Instant 1-Click Export',
      preview: {
        score: '94 / 100',
        label: 'Optimized for FAANG & Tier 1 Startups',
        fixes: 'Added 4 high-demand vector keywords, quantified latency reduction from 120ms to 18ms.',
      },
    },
    {
      id: 'salary',
      label: 'Market Salary Intelligence',
      icon: <TrendingUp className="w-4 h-4 text-emerald-400" />,
      tagline: 'Verified Compensation Parity & Negotiation',
      description:
        'Never undersell yourself again. Dynamic salary benchmarks with cost-of-living adjustments for 12+ tech hubs, equity valuation breakdowns, and verified negotiation scripts.',
      stats: '+$42,000 Avg. Uplift',
      highlightBadge: 'Live Verified Offers',
      preview: {
        title: 'Target Market Compensation',
        median: '$210,000/yr',
        range: '$180,000 - $265,000',
        equity: '+$45,000/yr Est.',
      },
    },
  ];

  const testimonials = [
    {
      name: 'Elena Rostova',
      role: 'Staff Machine Learning Engineer',
      company: 'Placed at AI Research Lab (San Francisco)',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      uplift: '+$65,000 Total Comp',
      quote:
        'AQENIX’s semantic matching discovered an unlisted infrastructure role that matched my exact experience in distributed tensor parallelism. The AI voice interview prep gave me the confidence to ace the final loops.',
    },
    {
      name: 'Marcus Vance',
      role: 'Senior Full Stack Lead',
      company: 'Placed at FinTech Unicorn (Remote)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      uplift: '+$48,000 Base Salary',
      quote:
        'The ATS Resume Engine rewrote my bullet points into quantified accomplishments that immediately triggered recruiter callbacks within 48 hours. The market salary benchmark was spot-on during negotiations.',
    },
    {
      name: 'David Chen',
      role: 'Director of Talent Acquisition',
      company: 'Foundry Capital Ventures',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
      uplift: '3.4x Faster Shortlisting',
      quote:
        'From a hiring perspective, the AQENIX Recruiter Hub has transformed our sourcing. We get pre-screened, verified candidates scored by true project capability rather than keyword stuffing.',
    },
  ];

  const faqs = [
    {
      q: 'What is an AI Career Operating System?',
      a: 'Unlike traditional job boards that simply display static listings, an AI Career Operating System unifies the entire career lifecycle: ATS resume optimization, high-dimensional vector job discovery, real-time AI mock interviews, salary negotiation data, and recruiter talent pipelines in one interconnected platform.',
    },
    {
      q: 'How does the Gemini Vector Matching work?',
      a: 'AQENIX embeds your verified skills, GitHub projects, and work experience into deep semantic vectors. We calculate cosine similarity against parsed employer requirements to identify high-probability matches where your background gives you an unfair advantage.',
    },
    {
      q: 'Can recruiters directly connect with me through AQENIX?',
      a: 'Yes. Verified hiring managers and recruiters access the AQENIX Talent Pipeline to view pre-screened candidates, schedule interviews via the built-in calendar, and extend offers directly.',
    },
    {
      q: 'Is my data and resume private?',
      a: 'Absolutely. Your resume and personal information are encrypted with enterprise-grade standards. You retain full control over whether your profile is public or restricted to targeted application submissions.',
    },
  ];

  return (
    <div
      className={`min-h-screen transition-colors duration-300 relative overflow-hidden font-sans ${
        darkMode ? 'bg-[#060814] text-white' : 'bg-[#F6F8FC] text-slate-900'
      }`}
    >
      {/* Dynamic Background Gradients & Glow Lines */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className={`absolute -top-[15%] left-1/2 -translate-x-1/2 w-[1000px] h-[550px] blur-[140px] rounded-full transition-opacity ${
            darkMode
              ? 'bg-gradient-to-b from-blue-600/20 via-violet-600/15 to-transparent'
              : 'bg-gradient-to-b from-blue-300/30 via-violet-300/20 to-transparent'
          }`}
        />
        <div
          className={`absolute top-[35%] -left-[10%] w-[600px] h-[600px] blur-[130px] rounded-full ${
            darkMode ? 'bg-cyan-500/10' : 'bg-cyan-400/15'
          }`}
        />
        <div
          className={`absolute top-[60%] -right-[10%] w-[650px] h-[650px] blur-[150px] rounded-full ${
            darkMode ? 'bg-violet-600/15' : 'bg-violet-400/15'
          }`}
        />
        <div
          className={`absolute inset-0 [background-size:32px_32px] ${
            darkMode
              ? 'bg-[radial-gradient(#1e293b_1px,transparent_1px)] opacity-25'
              : 'bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] opacity-40'
          }`}
        />
      </div>

      {/* ============================================================ */}
      {/* SECTION 1: PREMIUM PUBLIC NAVIGATION BAR */}
      {/* ============================================================ */}
      <header
        className={`sticky top-0 z-50 w-full backdrop-blur-xl border-b transition-colors ${
          darkMode ? 'bg-[#060814]/85 border-blue-900/30' : 'bg-white/85 border-slate-200/80 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => onNavigateTab('home')}
            className="cursor-pointer transition-transform hover:scale-105"
          >
            <AqenixLogo
              size="md"
              showText={true}
              showSubtitle={true}
              theme={darkMode ? 'dark' : 'light'}
              animated={true}
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav
            className={`hidden md:flex items-center gap-7 text-sm font-medium ${
              darkMode ? 'text-neutral-300' : 'text-slate-600'
            }`}
          >
            <a href="#features" className="hover:text-blue-500 transition-colors">
              Platform Features
            </a>
            <a href="#how-it-works" className="hover:text-blue-500 transition-colors">
              How It Works
            </a>
            <a href="#intelligence" className="hover:text-blue-500 transition-colors">
              Career Intelligence
            </a>
            <a href="#preview" className="hover:text-blue-500 transition-colors">
              Platform Preview
            </a>
            <a href="#testimonials" className="hover:text-blue-500 transition-colors">
              Success Stories
            </a>
          </nav>

          {/* Action / Auth Buttons */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl transition-all ${
                darkMode
                  ? 'bg-white/5 hover:bg-white/10 text-cyan-400 border border-white/10'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-violet-600" />}
            </button>

            <button
              onClick={() => onNavigateTab('dashboard')}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                darkMode
                  ? 'bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border-white/10'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 border-slate-200'
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-cyan-500" />
              <span>Launch App</span>
            </button>

            <button
              onClick={onOpenAuth}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                darkMode
                  ? 'text-neutral-200 hover:text-white hover:bg-white/5'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Sign In
            </button>

            <button
              onClick={onOpenAuth}
              className="relative group px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] hover:opacity-95 text-white text-xs font-bold shadow-lg shadow-blue-600/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* SECTION 2: HERO SECTION */}
      {/* ============================================================ */}
      <section className="relative z-10 pt-16 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          {/* Eyebrow Pill */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md transition-colors ${
              darkMode
                ? 'bg-blue-950/70 border border-blue-500/30 text-cyan-300 shadow-lg shadow-cyan-900/20'
                : 'bg-blue-50 border border-blue-200 text-blue-700 shadow-sm'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>Next-Generation AI Career Operating System</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          </div>

          {/* Main Hero Headline */}
          <h1
            className={`text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.08] ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}
          >
            Build Your Future.{' '}
            <span className="bg-gradient-to-r from-[#36D9FF] via-[#4F7CFF] to-[#8257FF] bg-clip-text text-transparent">
              Powered by Intelligence.
            </span>
          </h1>

          {/* Supporting Headline */}
          <h2
            className={`text-xl sm:text-2xl font-bold font-mono tracking-tight ${
              darkMode ? 'text-cyan-400' : 'text-blue-600'
            }`}
          >
            Your AI Career Operating System.
          </h2>

          {/* Description */}
          <p
            className={`text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed ${
              darkMode ? 'text-neutral-300' : 'text-slate-600'
            }`}
          >
            Discover your strengths, build in-demand skills, create a smarter career roadmap and move
            confidently towards your dream career with AI-powered intelligence.
          </p>

          {/* Interactive Floating Prompt Box (Modeled after Reference Attachment 3) */}
          <div className="pt-2 max-w-2xl mx-auto">
            <form
              onSubmit={handleGoalSubmit}
              className={`relative rounded-2xl p-2.5 sm:p-3 border shadow-2xl backdrop-blur-xl transition-all ${
                darkMode
                  ? 'bg-[#0e142e]/95 border-blue-500/30 shadow-blue-950/40'
                  : 'bg-white/95 border-slate-200 shadow-xl shadow-slate-200/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Search className={`w-5 h-5 ml-2 ${darkMode ? 'text-cyan-400' : 'text-blue-600'}`} />
                <input
                  type="text"
                  placeholder="What career goal do you want to achieve?"
                  value={careerGoalInput}
                  onChange={(e) => setCareerGoalInput(e.target.value)}
                  className={`w-full bg-transparent text-sm focus:outline-none transition-colors ${
                    darkMode ? 'text-white placeholder-neutral-500' : 'text-slate-900 placeholder-slate-400'
                  }`}
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] to-[#8257FF] hover:opacity-95 text-white font-bold text-xs shadow-md flex items-center gap-1.5 shrink-0 transition-transform active:scale-95"
                >
                  <span className="hidden sm:inline">Launch Goal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Quick Prompt Suggestions */}
              <div className="flex flex-wrap items-center gap-2 pt-2.5 mt-2.5 border-t border-slate-200/20 text-[11px]">
                <span className={`font-mono ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>Popular:</span>
                {[
                  'Transition to AI Engineer',
                  'Staff System Design Prep',
                  'Target $220k+ Remote',
                  'FAANG ATS Resume Check'
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setCareerGoalInput(sample);
                      onNavigateTab('explore');
                    }}
                    className={`px-2.5 py-1 rounded-lg border transition-colors ${
                      darkMode
                        ? 'bg-white/5 border-white/10 text-neutral-300 hover:text-cyan-300 hover:border-cyan-500/40'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300'
                    }`}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </form>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
            <button
              onClick={onOpenAuth}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#features"
              className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm border transition-all flex items-center justify-center gap-2 ${
                darkMode
                  ? 'bg-white/5 hover:bg-white/10 text-neutral-200 hover:text-white border-white/10'
                  : 'bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border-slate-200 shadow-xs'
              }`}
            >
              <span>Explore Platform</span>
              <ChevronDown className="w-4 h-4 text-neutral-400" />
            </a>
          </div>

          {/* ============================================================ */}
          {/* SECTION 5: ATTRACTIVE AI CAREER PLATFORM VISUAL */}
          {/* ============================================================ */}
          <div className="mt-14 relative group">
            {/* Outer Multi-layered Glowing Horizon */}
            <div
              className={`absolute -inset-1 rounded-3xl bg-gradient-to-r from-[#36D9FF] via-[#4F7CFF] to-[#8257FF] opacity-35 blur-2xl group-hover:opacity-55 transition duration-700 pointer-events-none`}
            />

            {/* Dashboard Mockup Container */}
            <div
              className={`relative rounded-3xl border p-3 sm:p-6 shadow-2xl backdrop-blur-2xl overflow-hidden text-left ${
                darkMode ? 'bg-[#090d22]/95 border-cyan-500/40' : 'bg-white/95 border-blue-200 shadow-slate-300/60'
              }`}
            >
              {/* Window Controls & Top Mini Nav */}
              <div
                className={`flex items-center justify-between pb-4 border-b px-2 ${
                  darkMode ? 'border-blue-900/40' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span
                    className={`text-[11px] font-mono ml-2 hidden sm:inline ${
                      darkMode ? 'text-neutral-400' : 'text-slate-500'
                    }`}
                  >
                    aqenix.ai/os/neural-matrix-v3.6
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-mono flex items-center gap-1.5 px-2.5 py-1 rounded-md border ${
                      darkMode
                        ? 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30'
                        : 'text-blue-700 bg-blue-50 border-blue-200'
                    }`}
                  >
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    LIVE TELEMETRY
                  </span>
                  <button
                    onClick={() => onNavigateTab('dashboard')}
                    className="text-xs px-3 py-1 rounded-lg bg-[#4F7CFF] hover:bg-blue-600 text-white font-semibold transition-colors"
                  >
                    Enter OS
                  </button>
                </div>
              </div>

              {/* Main Visual Content Grid: 3D Scene + Live Stats HUD */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-center">
                {/* Left: 3D Interactive Three.js Neural Career Node */}
                <div
                  className={`lg:col-span-7 rounded-2xl border p-2 relative min-h-[380px] flex items-center justify-center ${
                    darkMode ? 'bg-[#060919] border-blue-900/40' : 'bg-slate-900 border-slate-700'
                  }`}
                >
                  <ThreeCareerScene interactive={true} />
                </div>

                {/* Right: Glassmorphism Live Career Telemetry Cards (Modeled after Reference Attachment 1) */}
                <div className="lg:col-span-5 space-y-4">
                  {/* Top Welcome Card */}
                  <div
                    className={`p-4 rounded-2xl border shadow-lg ${
                      darkMode ? 'bg-[#0d1330] border-cyan-500/30' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-mono ${darkMode ? 'text-cyan-400' : 'text-blue-600'}`}>
                        Career Vector ID #8849
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500 font-bold">
                        Top 2% Candidate
                      </span>
                    </div>
                    <h3 className={`text-lg font-bold mt-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Staff AI Architect
                    </h3>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                      Targeting High-Throughput Inference & LLM Tool Systems
                    </p>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
                      <div
                        className={`p-2 rounded-xl border ${
                          darkMode ? 'bg-black/40 border-white/5' : 'bg-white border-slate-200 shadow-xs'
                        }`}
                      >
                        <span className={`block text-[10px] ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          Median Target
                        </span>
                        <span className="text-base font-extrabold text-emerald-500">$215,000/yr</span>
                      </div>
                      <div
                        className={`p-2 rounded-xl border ${
                          darkMode ? 'bg-black/40 border-white/5' : 'bg-white border-slate-200 shadow-xs'
                        }`}
                      >
                        <span className={`block text-[10px] ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          Vector Match
                        </span>
                        <span className={`text-base font-extrabold ${darkMode ? 'text-cyan-400' : 'text-blue-600'}`}>
                          97.2%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Interview Readiness Arc */}
                  <div
                    className={`p-4 rounded-2xl border shadow-lg ${
                      darkMode ? 'bg-[#0d1330] border-violet-500/30' : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className={darkMode ? 'text-neutral-400' : 'text-slate-600'}>
                        Voice AI Mock Interview Score
                      </span>
                      <span className="font-mono text-violet-500 font-bold">9.4 / 10.0</span>
                    </div>
                    <div
                      className={`w-full h-2 rounded-full overflow-hidden mt-2 ${
                        darkMode ? 'bg-black/50' : 'bg-slate-200'
                      }`}
                    >
                      <div className="bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] h-full w-[94%]" />
                    </div>
                    <span className={`text-[11px] mt-2 block ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Verified STAR Framework responses, high system design accuracy.
                    </span>
                  </div>

                  {/* 3 Quick Action Shortcuts */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => onNavigateTab('resume')}
                      className={`p-3 rounded-xl border text-center transition-all group/btn ${
                        darkMode
                          ? 'bg-white/5 hover:bg-white/10 border-white/10'
                          : 'bg-white hover:bg-slate-100 border-slate-200 shadow-xs'
                      }`}
                    >
                      <FileText className="w-4 h-4 text-blue-500 mx-auto group-hover/btn:scale-110 transition-transform" />
                      <span
                        className={`text-[11px] font-semibold mt-1 block ${
                          darkMode ? 'text-neutral-200' : 'text-slate-800'
                        }`}
                      >
                        ATS Resume
                      </span>
                    </button>
                    <button
                      onClick={() => onNavigateTab('interview')}
                      className={`p-3 rounded-xl border text-center transition-all group/btn ${
                        darkMode
                          ? 'bg-white/5 hover:bg-white/10 border-white/10'
                          : 'bg-white hover:bg-slate-100 border-slate-200 shadow-xs'
                      }`}
                    >
                      <Mic className="w-4 h-4 text-violet-500 mx-auto group-hover/btn:scale-110 transition-transform" />
                      <span
                        className={`text-[11px] font-semibold mt-1 block ${
                          darkMode ? 'text-neutral-200' : 'text-slate-800'
                        }`}
                      >
                        Mock Voice
                      </span>
                    </button>
                    <button
                      onClick={() => onNavigateTab('explore')}
                      className={`p-3 rounded-xl border text-center transition-all group/btn ${
                        darkMode
                          ? 'bg-white/5 hover:bg-white/10 border-white/10'
                          : 'bg-white hover:bg-slate-100 border-slate-200 shadow-xs'
                      }`}
                    >
                      <Briefcase className="w-4 h-4 text-cyan-500 mx-auto group-hover/btn:scale-110 transition-transform" />
                      <span
                        className={`text-[11px] font-semibold mt-1 block ${
                          darkMode ? 'text-neutral-200' : 'text-slate-800'
                        }`}
                      >
                        Match Jobs
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 3: TRUST & VALUE PROPOSITION FOR 3 USER GROUPS */}
      {/* ============================================================ */}
      <section
        className={`relative z-10 py-16 px-4 sm:px-6 lg:px-8 border-t transition-colors ${
          darkMode ? 'bg-[#050713] border-blue-900/30' : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span
              className={`text-xs font-mono uppercase tracking-widest font-bold ${
                darkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}
            >
              Engineered For Every Career Stage
            </span>
            <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Tailored Intelligence for Your Exact Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Group 1: Students & New Grads */}
            <div
              className={`p-6 rounded-2xl border space-y-4 transition-all ${
                darkMode
                  ? 'bg-[#090e24] border-blue-900/40 hover:border-cyan-500/40'
                  : 'bg-slate-50 border-slate-200 hover:border-blue-300 shadow-xs'
              }`}
            >
              <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-500 w-fit">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Students & New Grads
              </h3>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                Bridge the academic gap. Convert class projects and hackathons into high-impact ATS bullet points, discover
                entry-level engineering roles, and practice behavioral interviews before your first campus screen.
              </p>
              <ul className={`space-y-2 text-xs ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Entry-level salary benchmarking</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Foundational STAR interview coaching</span>
                </li>
              </ul>
            </div>

            {/* Group 2: Working Professionals */}
            <div
              className={`p-6 rounded-2xl border space-y-4 transition-all ${
                darkMode
                  ? 'bg-[#090e24] border-blue-900/40 hover:border-blue-500/40'
                  : 'bg-slate-50 border-slate-200 hover:border-blue-300 shadow-xs'
              }`}
            >
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500 w-fit">
                <BriefcaseBusiness className="w-6 h-6" />
              </div>
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Working Professionals
              </h3>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                Level up to Senior, Staff, or Principal. Identify high-value system architecture skill gaps, benchmark total
                compensation with equity parity, and practice complex distributed system design interviews.
              </p>
              <ul className={`space-y-2 text-xs ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-500" />
                  <span>Data-backed salary counter-offer scripts</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-500" />
                  <span>System design & architectural rubrics</span>
                </li>
              </ul>
            </div>

            {/* Group 3: Career Switchers */}
            <div
              className={`p-6 rounded-2xl border space-y-4 transition-all ${
                darkMode
                  ? 'bg-[#090e24] border-blue-900/40 hover:border-violet-500/40'
                  : 'bg-slate-50 border-slate-200 hover:border-blue-300 shadow-xs'
              }`}
            >
              <div className="p-3 rounded-xl bg-violet-500/10 text-violet-500 w-fit">
                <Shuffle className="w-6 h-6" />
              </div>
              <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                Career Switchers
              </h3>
              <p className={`text-xs leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                Pivoting into tech or machine learning? Map your transferable leadership and domain capabilities to modern tech
                stacks, receive tailored upskilling roadmaps, and craft a compelling transition narrative.
              </p>
              <ul className={`space-y-2 text-xs ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-violet-500" />
                  <span>Transferable skill vector mapping</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-violet-500" />
                  <span>Personalized upskilling milestone courses</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 4: PLATFORM FEATURES (SHOWCASING AQENIX CAPABILITIES) */}
      {/* ============================================================ */}
      <section
        id="features"
        className={`relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors ${
          darkMode ? 'border-blue-900/30' : 'border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span
              className={`text-xs font-mono uppercase tracking-widest font-bold ${
                darkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}
            >
              Autonomous Intelligence
            </span>
            <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              A Complete Operating System for Your Career
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
              Every tool engineered to give you a definitive advantage in today's ultra-competitive engineering market.
            </p>
          </div>

          {/* Interactive Feature Category Tabs */}
          <div
            className={`flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl border max-w-2xl mx-auto ${
              darkMode ? 'bg-[#090e24] border-blue-900/50' : 'bg-slate-100 border-slate-200'
            }`}
          >
            {featureTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFeatureTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeFeatureTab === tab.id
                    ? 'bg-gradient-to-r from-[#4F7CFF] to-[#8257FF] text-white shadow-lg shadow-blue-600/30'
                    : darkMode
                    ? 'text-neutral-400 hover:text-white hover:bg-white/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Dynamic Active Feature Detail Box */}
          {(() => {
            const active = featureTabs.find((f) => f.id === activeFeatureTab) || featureTabs[0];
            return (
              <div
                className={`p-8 rounded-3xl border shadow-2xl backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  darkMode ? 'bg-[#090d24] border-cyan-500/30' : 'bg-white border-slate-200'
                }`}
              >
                <div className="lg:col-span-6 space-y-5">
                  <div
                    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border ${
                      darkMode
                        ? 'bg-cyan-950/80 border-cyan-500/40 text-cyan-300'
                        : 'bg-blue-50 border-blue-200 text-blue-700'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                    <span>{active.highlightBadge}</span>
                  </div>

                  <h3 className={`text-2xl sm:text-3xl font-extrabold leading-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {active.tagline}
                  </h3>

                  <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                    {active.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-mono pt-2">
                    <span
                      className={`px-3 py-1.5 rounded-lg border ${
                        darkMode ? 'bg-blue-950/80 border-blue-800 text-cyan-400' : 'bg-slate-100 border-slate-200 text-blue-700'
                      }`}
                    >
                      Metric: {active.stats}
                    </span>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => onNavigateTab(activeFeatureTab === 'matching' ? 'explore' : activeFeatureTab)}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white text-xs font-bold shadow-lg shadow-blue-600/20 hover:scale-105 transition-all flex items-center gap-2"
                    >
                      <span>Try {active.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Interactive Preview Panel */}
                <div
                  className={`lg:col-span-6 p-6 rounded-2xl border shadow-xl space-y-4 ${
                    darkMode ? 'bg-[#050714] border-blue-900/60' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between pb-3 border-b text-xs font-mono ${
                      darkMode ? 'border-white/10 text-neutral-400' : 'border-slate-200 text-slate-500'
                    }`}
                  >
                    <span>LIVE SIMULATION PREVIEW</span>
                    <span className="text-cyan-500 font-bold">READY</span>
                  </div>

                  {active.id === 'matching' && (
                    <div className="space-y-3">
                      <div
                        className={`p-3 rounded-xl border ${
                          darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                        }`}
                      >
                        <span className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>Target Role</span>
                        <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          {(active.preview as any).title}
                        </h4>
                        <span className="text-xs text-blue-500 font-medium">
                          {(active.preview as any).company} · {(active.preview as any).location}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className={darkMode ? 'text-neutral-400' : 'text-slate-500'}>Cosine Match Score:</span>
                        <span className="text-emerald-500 font-bold font-mono">
                          {(active.preview as any).matchScore}% Semantic Match
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {(active.preview as any).skillsMatched.map((s: string) => (
                          <span
                            key={s}
                            className={`px-2 py-0.5 rounded text-[11px] border ${
                              darkMode
                                ? 'bg-blue-950 border-blue-800 text-cyan-300'
                                : 'bg-blue-50 border-blue-200 text-blue-700'
                            }`}
                          >
                            ✓ {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {active.id === 'interview' && (
                    <div className="space-y-3">
                      <div
                        className={`p-3 rounded-xl border ${
                          darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                        }`}
                      >
                        <span className="text-xs text-violet-500 font-mono">Current Question</span>
                        <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                          {(active.preview as any).title}
                        </h4>
                      </div>
                      <div
                        className={`p-3 rounded-xl border text-xs space-y-1 ${
                          darkMode ? 'bg-violet-950/30 border-violet-800/40' : 'bg-violet-50 border-violet-200'
                        }`}
                      >
                        <div className="flex justify-between">
                          <span className={darkMode ? 'text-neutral-400' : 'text-slate-500'}>Gemini Voice Rubric:</span>
                          <span className="text-violet-500 font-bold">{(active.preview as any).score}</span>
                        </div>
                        <p className={`text-[11px] ${darkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                          {(active.preview as any).feedback}
                        </p>
                      </div>
                    </div>
                  )}

                  {active.id === 'ats' && (
                    <div className="space-y-3">
                      <div
                        className={`flex items-center justify-between p-3 rounded-xl border ${
                          darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div>
                          <span className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                            ATS Parsing Grade
                          </span>
                          <div className="text-2xl font-black text-emerald-500">{(active.preview as any).score}</div>
                        </div>
                        <span className="text-xs px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-500 font-bold">
                          {(active.preview as any).label}
                        </span>
                      </div>
                      <p className={`text-xs ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
                        {(active.preview as any).fixes}
                      </p>
                    </div>
                  )}

                  {active.id === 'salary' && (
                    <div className="space-y-3">
                      <div
                        className={`p-3 rounded-xl border text-center ${
                          darkMode ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
                        }`}
                      >
                        <span className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          Benchmark Median
                        </span>
                        <div className="text-3xl font-black text-emerald-500">{(active.preview as any).median}</div>
                        <span className={`text-[11px] ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                          Market Range: {(active.preview as any).range}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 5: HOW IT WORKS SECTION (5 NUMBERED STEPS) */}
      {/* ============================================================ */}
      <section
        id="how-it-works"
        className={`relative z-10 py-20 px-4 sm:px-6 lg:px-8 transition-colors ${
          darkMode ? 'bg-[#050713]' : 'bg-slate-50'
        }`}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span
              className={`text-xs font-mono uppercase tracking-widest font-bold ${
                darkMode ? 'text-violet-400' : 'text-violet-600'
              }`}
            >
              Structured Roadmap
            </span>
            <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              How AQENIX Elevates Your Career
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
              Five structured steps transforming raw experience into top-tier offers with automated precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              {
                step: '01',
                title: 'Discover',
                desc: 'Analyze your profile, technical skills, GitHub projects, and target career goals.',
                icon: <Search className="w-5 h-5 text-cyan-400" />,
              },
              {
                step: '02',
                title: 'Analyze',
                desc: 'AI identifies high-value skill gaps, keyword shortages, and unlisted market opportunities.',
                icon: <Brain className="w-5 h-5 text-blue-400" />,
              },
              {
                step: '03',
                title: 'Roadmap',
                desc: 'Personalized learning paths, milestone courses, and resume impact optimizations.',
                icon: <Compass className="w-5 h-5 text-indigo-400" />,
              },
              {
                step: '04',
                title: 'Track',
                desc: 'Real-time progress tracking, voice interview simulation practice, and live ATS scoring.',
                icon: <Mic className="w-5 h-5 text-violet-400" />,
              },
              {
                step: '05',
                title: 'Move',
                desc: 'Connect with matching hiring teams, negotiate with empirical data, and sign with confidence.',
                icon: <TrendingUp className="w-5 h-5 text-emerald-400" />,
              },
            ].map((s) => (
              <div
                key={s.step}
                className={`p-6 rounded-2xl border space-y-4 transition-all group ${
                  darkMode
                    ? 'bg-[#090e24] border-blue-900/40 hover:border-cyan-500/40'
                    : 'bg-white border-slate-200 hover:border-blue-300 shadow-xs'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-2xl font-black font-mono transition-colors ${
                      darkMode ? 'text-neutral-600 group-hover:text-cyan-400' : 'text-slate-300 group-hover:text-blue-600'
                    }`}
                  >
                    {s.step}
                  </span>
                  <div
                    className={`p-2.5 rounded-xl border transition-colors ${
                      darkMode
                        ? 'bg-white/5 border-white/10 group-hover:bg-cyan-500/10'
                        : 'bg-slate-50 border-slate-200 group-hover:bg-blue-50'
                    }`}
                  >
                    {s.icon}
                  </div>
                </div>
                <h3 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{s.title}</h3>
                <p className={`text-xs leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 6: CAREER INTELLIGENCE & AI BENEFITS (COMPARISON) */}
      {/* ============================================================ */}
      <section
        id="intelligence"
        className={`relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors ${
          darkMode ? 'border-blue-900/30' : 'border-slate-200'
        }`}
      >
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span
              className={`text-xs font-mono uppercase tracking-widest font-bold ${
                darkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}
            >
              The AI Advantage
            </span>
            <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Traditional Career Search vs. AQENIX AI Operating System
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
              Why forward-thinking engineers, researchers, and technical leaders choose AQENIX.
            </p>
          </div>

          <div
            className={`rounded-3xl border overflow-hidden shadow-2xl ${
              darkMode ? 'bg-[#090d24] border-cyan-500/30' : 'bg-white border-slate-200'
            }`}
          >
            <div className={`grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x ${
              darkMode ? 'divide-blue-900/40' : 'divide-slate-200'
            }`}>
              {/* Old Traditional Approach */}
              <div className={`p-8 space-y-6 ${darkMode ? 'bg-[#060814]/70' : 'bg-slate-50/70'}`}>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <h3 className={`text-lg font-bold ${darkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Traditional Career Search
                  </h3>
                </div>

                <ul className="space-y-4 text-xs">
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    <span className="text-red-500 font-bold">✕</span>
                    <span>Blindly applying to 100+ generic listings with static resumes</span>
                  </li>
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    <span className="text-red-500 font-bold">✕</span>
                    <span>Rejection by automated keyword bots with zero feedback</span>
                  </li>
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    <span className="text-red-500 font-bold">✕</span>
                    <span>Nervous, unpracticed interviews with unpredictable question formats</span>
                  </li>
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    <span className="text-red-500 font-bold">✕</span>
                    <span>Guessing salary expectations and leaving tens of thousands on the table</span>
                  </li>
                </ul>
              </div>

              {/* The AQENIX Way */}
              <div className={`p-8 space-y-6 ${darkMode ? 'bg-[#0a112e]/70' : 'bg-blue-50/40'}`}>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-cyan-400" />
                  <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    AQENIX AI Operating System
                  </h3>
                </div>

                <ul className="space-y-4 text-xs">
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-200' : 'text-slate-800'}`}>
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span>Deep vector matching maps authentic capabilities to high-value unlisted roles</span>
                  </li>
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-200' : 'text-slate-800'}`}>
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span>Real-time ATS optimization ensures 98%+ parser score before submission</span>
                  </li>
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-200' : 'text-slate-800'}`}>
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span>Live AI voice mock coaching prepares you for exact technical system designs</span>
                  </li>
                  <li className={`flex items-start gap-2.5 ${darkMode ? 'text-neutral-200' : 'text-slate-800'}`}>
                    <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
                    <span>Empirical market parity benchmarks arm you with data-backed negotiation scripts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 7: PLATFORM PREVIEW SECTION (INTERACTIVE LIVE TABS) */}
      {/* ============================================================ */}
      <section
        id="preview"
        className={`relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t transition-colors ${
          darkMode ? 'bg-[#050713] border-blue-900/30' : 'bg-slate-50 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span
              className={`text-xs font-mono uppercase tracking-widest font-bold ${
                darkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}
            >
              Interactive Live Preview
            </span>
            <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Explore the AQENIX Interface
            </h2>
            <p className={`text-sm sm:text-base ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
              Click below to preview each unified workspace module, then jump directly into the full experience.
            </p>
          </div>

          {/* Module Selector Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'candidate', label: 'Candidate Dashboard', tab: 'dashboard', icon: LayoutGrid },
              { id: 'resume', label: 'ATS Resume Engine', tab: 'resume', icon: FileText },
              { id: 'interview', label: 'Interview Coach', tab: 'interview', icon: Mic },
              { id: 'recruiter', label: 'Recruiter Hub', tab: 'recruiter', icon: Users },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePreviewTab(p.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activePreviewTab === p.id
                      ? 'bg-gradient-to-r from-[#4F7CFF] to-[#8257FF] text-white shadow-md'
                      : darkMode
                      ? 'bg-[#090e24] text-neutral-400 hover:text-white border border-blue-900/40'
                      : 'bg-white text-slate-700 hover:text-slate-900 border border-slate-200 shadow-xs'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{p.label}</span>
                </button>
              );
            })}
          </div>

          {/* Active Preview Frame */}
          <div
            className={`rounded-3xl border p-6 sm:p-8 shadow-2xl transition-all ${
              darkMode ? 'bg-[#090d24] border-cyan-500/30' : 'bg-white border-slate-200'
            }`}
          >
            {activePreviewTab === 'candidate' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Candidate Command Center
                    </h3>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Track active applications, career health score, and high-dimensional AI recommendations.
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigateTab('dashboard')}
                    className="px-4 py-2 rounded-xl bg-[#4F7CFF] hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
                  >
                    <span>Launch Candidate HUD</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className={`p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-xs text-blue-500 font-mono">Career Health</span>
                    <div className="text-2xl font-extrabold text-emerald-500 mt-1">94 / 100</div>
                    <span className={`text-[11px] ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>Top 3% Vector Match</span>
                  </div>
                  <div className={`p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-xs text-violet-500 font-mono">Market Target</span>
                    <div className="text-2xl font-extrabold text-blue-500 mt-1">$215,000/yr</div>
                    <span className={`text-[11px] ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>Bay Area Median Band</span>
                  </div>
                  <div className={`p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                    <span className="text-xs text-cyan-500 font-mono">Active Pipeline</span>
                    <div className="text-2xl font-extrabold text-violet-500 mt-1">3 Stages</div>
                    <span className={`text-[11px] ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>2 Interviews Scheduled</span>
                  </div>
                </div>
              </div>
            )}

            {activePreviewTab === 'resume' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      ATS Resume Analysis & Optimization Engine
                    </h3>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Algorithmic scoring, missing keyword detection, and instant FAANG-ready formatting.
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigateTab('resume')}
                    className="px-4 py-2 rounded-xl bg-[#4F7CFF] hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
                  >
                    <span>Open ATS Engine</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-emerald-500">Parser Compatibility: 98.4%</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500 font-bold">Optimized</span>
                  </div>
                  <p className={`text-xs mt-2 ${darkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Automatically aligned bullet points with Gemini embeddings for high-dimensional semantic search.
                  </p>
                </div>
              </div>
            )}

            {activePreviewTab === 'interview' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Voice AI Mock Interview Coach
                    </h3>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      Simulate real-time technical screens, receive verbal pacing analysis, and refine STAR answers.
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigateTab('interview')}
                    className="px-4 py-2 rounded-xl bg-[#8257FF] hover:bg-violet-600 text-white text-xs font-bold flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
                  >
                    <span>Start Mock Interview</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-violet-950/20 border-violet-800/40' : 'bg-violet-50 border-violet-200'}`}>
                  <span className="text-xs font-mono text-violet-500">Live Voice Evaluator</span>
                  <div className="text-lg font-bold mt-1">STAR Methodology & Audio Pacing Feedback</div>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Real-time audio processing with filler word detection and model answer suggestions.
                  </p>
                </div>
              </div>
            )}

            {activePreviewTab === 'recruiter' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      Enterprise Recruiter & Sourcing Hub
                    </h3>
                    <p className={`text-xs mt-1 ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
                      View pre-screened talent pools, automated candidate rubrics, and direct interview scheduling.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onSelectRole('recruiter');
                      onNavigateTab('recruiter');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#4F7CFF] hover:bg-blue-600 text-white text-xs font-bold flex items-center gap-2 self-start sm:self-auto transition-transform active:scale-95"
                  >
                    <span>Open Recruiter Hub</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className={`p-4 rounded-xl border ${darkMode ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'}`}>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-mono text-blue-500">Talent Pipeline Status</span>
                    <span className="text-emerald-500 font-bold">12 Pre-Screened Candidates</span>
                  </div>
                  <p className={`text-xs mt-2 ${darkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Evaluate engineering candidates by true repository and system design capabilities rather than resume fluff.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 8: TESTIMONIALS SECTION */}
      {/* ============================================================ */}
      <section
        id="testimonials"
        className={`relative z-10 py-20 px-4 sm:px-6 lg:px-8 transition-colors ${
          darkMode ? 'bg-[#050713]' : 'bg-white'
        }`}
      >
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span
              className={`text-xs font-mono uppercase tracking-widest font-bold ${
                darkMode ? 'text-cyan-400' : 'text-blue-600'
              }`}
            >
              Sample Testimonials & User Stories
            </span>
            <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Trusted by Ambitious Engineers
            </h2>
            <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
              Career acceleration experiences powered by AQENIX intelligence across top technology hubs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border flex flex-col justify-between space-y-4 shadow-lg transition-all ${
                  darkMode
                    ? 'bg-[#090e24] border-blue-900/40 hover:border-cyan-500/40'
                    : 'bg-slate-50 border-slate-200 hover:border-blue-300'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-500 font-bold">
                      {t.uplift}
                    </span>
                  </div>
                  <p className={`text-xs italic leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    "{t.quote}"
                  </p>
                </div>

                <div className={`flex items-center gap-3 pt-3 border-t ${darkMode ? 'border-white/10' : 'border-slate-200'}`}>
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover border border-cyan-500/30"
                  />
                  <div>
                    <h4 className={`text-xs font-bold flex items-center gap-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      <span>{t.name}</span>
                      <Award className="w-3 h-3 text-cyan-500" />
                    </h4>
                    <span className={`text-[11px] block ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>{t.role}</span>
                    <span className="text-[10px] text-blue-500 font-mono">{t.company}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* FREQUENTLY ASKED QUESTIONS */}
      {/* ============================================================ */}
      <section
        className={`relative z-10 py-16 px-4 sm:px-6 lg:px-8 border-t transition-colors ${
          darkMode ? 'border-blue-900/30' : 'border-slate-200'
        }`}
      >
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <h2 className={`text-2xl sm:text-4xl font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Frequently Asked Questions
            </h2>
            <p className={`text-xs sm:text-sm ${darkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
              Everything you need to know about getting started with the AQENIX Career OS.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl border overflow-hidden transition-colors ${
                  darkMode ? 'bg-[#090e24] border-blue-900/40' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <button
                  onClick={() => setSelectedFaq(selectedFaq === index ? null : index)}
                  className={`w-full p-4 text-left flex items-center justify-between text-sm font-bold transition-colors ${
                    darkMode ? 'text-white hover:text-cyan-400' : 'text-slate-900 hover:text-blue-600'
                  }`}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      selectedFaq === index ? 'rotate-180 text-blue-500' : 'text-neutral-400'
                    }`}
                  />
                </button>
                {selectedFaq === index && (
                  <div
                    className={`px-4 pb-4 text-xs leading-relaxed border-t pt-2 ${
                      darkMode ? 'text-neutral-300 border-white/5' : 'text-slate-600 border-slate-200'
                    }`}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 9: FINAL CALL-TO-ACTION (CTA) SECTION */}
      {/* ============================================================ */}
      <section
        className={`relative z-10 py-24 px-4 sm:px-6 lg:px-8 transition-colors ${
          darkMode
            ? 'bg-gradient-to-b from-[#050713] to-[#090d24]'
            : 'bg-gradient-to-b from-white to-blue-50/50'
        }`}
      >
        <div
          className={`max-w-4xl mx-auto rounded-3xl border p-8 sm:p-14 text-center space-y-6 shadow-2xl relative overflow-hidden ${
            darkMode
              ? 'bg-gradient-to-r from-blue-900/60 via-[#0d163d] to-violet-900/60 border-cyan-500/40'
              : 'bg-white border-blue-200'
          }`}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Your Future Doesn't Build Itself.{' '}
              <span className="bg-gradient-to-r from-[#36D9FF] via-[#4F7CFF] to-[#8257FF] bg-clip-text text-transparent">
                Start Building It with AQENIX.
              </span>
            </h2>
            <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed ${darkMode ? 'text-neutral-300' : 'text-slate-600'}`}>
              Join ambitious professionals using AI to navigate their career paths.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onOpenAuth}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] hover:opacity-95 text-white font-bold text-sm shadow-xl shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenAuth}
                className={`w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm border transition-colors flex items-center justify-center gap-2 ${
                  darkMode
                    ? 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                }`}
              >
                <span>Sign In</span>
              </button>
            </div>

            <div className={`pt-4 flex items-center justify-center gap-6 text-[11px] font-mono ${darkMode ? 'text-neutral-400' : 'text-slate-500'}`}>
              <span>No credit card required</span>
              <span>·</span>
              <span>100% Free Candidate Tier</span>
              <span>·</span>
              <span>SOC-2 Certified Security</span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* SECTION 10: PROFESSIONAL FOOTER */}
      {/* ============================================================ */}
      <footer
        className={`relative z-10 border-t py-14 text-xs transition-colors ${
          darkMode ? 'border-blue-900/30 bg-[#04060f] text-neutral-400' : 'border-slate-200 bg-white text-slate-500'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <AqenixLogo
              size="md"
              showText={true}
              showSubtitle={true}
              theme={darkMode ? 'dark' : 'light'}
            />
            <p className="text-xs max-w-sm leading-relaxed">
              The autonomous AI Career Operating System. High-dimensional vector matching, real-time voice interview coaching, and automated compensation parity.
            </p>
            <div className="text-[11px] font-mono text-blue-500">
              © 2026 AQENIX AI Technologies Inc. All rights reserved.
            </div>
          </div>

          {/* Candidate OS Links */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold font-mono uppercase tracking-wider ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Candidate OS
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigateTab('explore')} className="hover:text-blue-500 transition-colors">
                  Jobs & AI Vector Match
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('resume')} className="hover:text-blue-500 transition-colors">
                  ATS Resume Engine
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('interview')} className="hover:text-blue-500 transition-colors">
                  Voice Mock Interview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('dashboard')} className="hover:text-blue-500 transition-colors">
                  Candidate HUD
                </button>
              </li>
            </ul>
          </div>

          {/* Recruiter Hub Links */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold font-mono uppercase tracking-wider ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Recruiters
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    onSelectRole('recruiter');
                    onNavigateTab('recruiter');
                  }}
                  className="hover:text-blue-500 transition-colors"
                >
                  Talent Pipeline Hub
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectRole('hr_manager');
                    onNavigateTab('recruiter');
                  }}
                  className="hover:text-blue-500 transition-colors"
                >
                  Automated Candidate Scoring
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('calendar')} className="hover:text-blue-500 transition-colors">
                  Interview Scheduler
                </button>
              </li>
              <li>
                <button onClick={() => onNavigateTab('admin')} className="hover:text-blue-500 transition-colors">
                  Platform Admin Console
                </button>
              </li>
            </ul>
          </div>

          {/* Compliance & Mode Indicator */}
          <div className="space-y-3">
            <h4 className={`text-xs font-bold font-mono uppercase tracking-wider ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              System & Mode
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span>Theme:</span>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-500 font-mono font-bold hover:underline"
                >
                  {darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </button>
              </li>
              <li className="hover:text-blue-500 cursor-pointer">Privacy & Data Governance</li>
              <li className="hover:text-blue-500 cursor-pointer">Security & Encryption</li>
              <li className="hover:text-blue-500 cursor-pointer">Gemini AI Model Spec</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};
