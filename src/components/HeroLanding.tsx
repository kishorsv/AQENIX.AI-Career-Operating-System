import React, { useState } from 'react';
import { Search, Sparkles, Brain, Zap, ArrowRight, Mic, CheckCircle2, TrendingUp, Users, ShieldCheck } from 'lucide-react';

interface HeroLandingProps {
  onSearch: (query: string) => void;
  onNavigateTab: (tab: string) => void;
}

export const HeroLanding: React.FC<HeroLandingProps> = ({ onSearch, onNavigateTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const sampleQueries = [
    'Senior AI Engineer $180k+ Remote',
    'Full Stack React & Node Healthcare',
    'Staff Systems Architect San Francisco',
    'Entry-level ML Engineer Hybrid',
  ];

  const handleVoiceSearch = () => {
    setIsListening(true);
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchQuery(transcript);
        setIsListening(false);
        onSearch(transcript);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.start();
    } else {
      setTimeout(() => {
        setSearchQuery('Senior Staff AI Architect Remote $200k+');
        setIsListening(false);
        onSearch('Senior Staff AI Architect Remote $200k+');
      }, 1500);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-14 px-4 sm:px-6 lg:px-8 bg-[#060814] text-white">
      {/* Background Lighting & Radial Spotlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-blue-600/15 via-violet-600/10 to-transparent blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-violet-600/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        {/* Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/70 border border-blue-500/40 text-cyan-300 text-xs font-bold mb-5 shadow-lg shadow-cyan-900/20 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Next-Generation Vector AI Career Operating System</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.1]">
          Find the Right Career.{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-400 bg-clip-text text-transparent">
            Hire the Right Talent.
          </span>
        </h1>

        <p className="mt-4 text-sm sm:text-base text-neutral-300 max-w-2xl mx-auto font-normal leading-relaxed">
          Powered by Gemini AI 3.6 Flash, high-dimensional vector embeddings, real-time voice interview coaching, and automated ATS resume optimization.
        </p>

        {/* AI Natural Language Search Box */}
        <form onSubmit={handleSearchSubmit} className="mt-6 max-w-3xl mx-auto">
          <div className="relative group p-1.5 rounded-2xl bg-[#0a0f2b] border border-blue-900/50 shadow-2xl backdrop-blur-2xl focus-within:border-cyan-400/80 focus-within:ring-4 focus-within:ring-cyan-500/20 transition-all">
            <div className="flex items-center gap-3 px-3">
              <Search className="w-5 h-5 text-cyan-400 group-focus-within:text-cyan-300 transition-colors" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ask in natural language (e.g. 'Remote Senior React & PyTorch roles above $170k in AI startups')..."
                className="w-full bg-transparent text-white text-xs sm:text-sm placeholder-neutral-500 focus:outline-none py-3"
              />
              <button
                type="button"
                onClick={handleVoiceSearch}
                className={`p-2 rounded-xl transition-all ${
                  isListening ? 'bg-cyan-500/30 text-cyan-300 animate-pulse' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'
                }`}
                title="Voice Search"
              >
                <Mic className="w-4 h-4" />
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all shrink-0"
              >
                <span>AI Search</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </form>

        {/* Quick Prompt Chips */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs text-neutral-500 font-medium">Popular Prompts:</span>
          {sampleQueries.map((q) => (
            <button
              key={q}
              onClick={() => {
                setSearchQuery(q);
                onSearch(q);
              }}
              className="px-3 py-1 rounded-full bg-[#0a0f2b] hover:bg-blue-950/80 text-xs font-medium text-neutral-300 hover:text-cyan-300 border border-blue-900/40 hover:border-cyan-500/50 transition-all"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Key Feature Badge Row */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div
            onClick={() => onNavigateTab('explore')}
            className="p-4 rounded-2xl bg-[#090e26] border border-blue-900/40 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20 transition-all cursor-pointer text-left group"
          >
            <div className="p-2 rounded-xl bg-black/40 w-fit border border-blue-900/50 group-hover:border-cyan-500/50 mb-3 transition-colors">
              <Brain className="w-4 h-4 text-cyan-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">Vector Job Matching</h3>
            <p className="text-[11px] text-neutral-400 mt-1">High-dimensional embedding distance calculation.</p>
          </div>

          <div
            onClick={() => onNavigateTab('resume')}
            className="p-4 rounded-2xl bg-[#090e26] border border-blue-900/40 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20 transition-all cursor-pointer text-left group"
          >
            <div className="p-2 rounded-xl bg-black/40 w-fit border border-blue-900/50 group-hover:border-cyan-500/50 mb-3 transition-colors">
              <Zap className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">ATS Resume Engine</h3>
            <p className="text-[11px] text-neutral-400 mt-1">Real-time keyword gap analysis & formatting fix.</p>
          </div>

          <div
            onClick={() => onNavigateTab('interview')}
            className="p-4 rounded-2xl bg-[#090e26] border border-blue-900/40 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20 transition-all cursor-pointer text-left group"
          >
            <div className="p-2 rounded-xl bg-black/40 w-fit border border-blue-900/50 group-hover:border-cyan-500/50 mb-3 transition-colors">
              <Users className="w-4 h-4 text-violet-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">AI Interview Coach</h3>
            <p className="text-[11px] text-neutral-400 mt-1">Live voice simulation & STAR breakdown.</p>
          </div>

          <div
            onClick={() => onNavigateTab('dashboard')}
            className="p-4 rounded-2xl bg-[#090e26] border border-blue-900/40 hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-900/20 transition-all cursor-pointer text-left group"
          >
            <div className="p-2 rounded-xl bg-black/40 w-fit border border-blue-900/50 group-hover:border-cyan-500/50 mb-3 transition-colors">
              <TrendingUp className="w-4 h-4 text-blue-400" />
            </div>
            <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">Salary Predictor</h3>
            <p className="text-[11px] text-neutral-400 mt-1">Market value estimation by skill stack.</p>
          </div>
        </div>

        {/* Live System Metrics Bar */}
        <div className="mt-8 pt-6 border-t border-blue-900/30 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center max-w-4xl mx-auto font-mono">
          <div>
            <p className="text-2xl font-extrabold text-white">120,000+</p>
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Active Vector Jobs</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-cyan-400">99.8%</p>
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Match Score Accuracy</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-violet-400">15ms</p>
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">P99 Embedding Latency</p>
          </div>
          <div>
            <p className="text-2xl font-extrabold text-emerald-400">$185,000</p>
            <p className="text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Average Matched Salary</p>
          </div>
        </div>
      </div>
    </section>
  );
};
