import React, { useState, useMemo } from 'react';
import { UserProfile } from '../types';
import {
  Trophy,
  Medal,
  Award,
  Crown,
  Flame,
  Search,
  Filter,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  Zap,
  Globe,
  User,
  ShieldAlert,
  BarChart3
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface LeaderboardEntry {
  rank: number;
  id: string;
  name: string;
  avatar: string;
  title: string;
  location: string;
  domain: string;
  overallScore: number;
  systemDesignScore: number;
  codingScore: number;
  behavioralScore: number;
  aiSystemsScore: number;
  mockInterviewsCompleted: number;
  streakDays: number;
  badge: 'Global Top 1%' | 'Grandmaster' | 'Master' | 'Rising Star';
  isCurrentUser?: boolean;
}

const SAMPLE_LEADERBOARD_DATA: LeaderboardEntry[] = [
  {
    rank: 1,
    id: 'lead-1',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    title: 'Staff Distributed Systems Engineer',
    location: 'San Francisco, CA',
    domain: 'System Architecture',
    overallScore: 98,
    systemDesignScore: 99,
    codingScore: 97,
    behavioralScore: 98,
    aiSystemsScore: 98,
    mockInterviewsCompleted: 48,
    streakDays: 32,
    badge: 'Global Top 1%'
  },
  {
    rank: 2,
    id: 'lead-2',
    name: 'Marcus Vance',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    title: 'Principal AI Architect',
    location: 'Seattle, WA',
    domain: 'AI & Vector Systems',
    overallScore: 97,
    systemDesignScore: 96,
    codingScore: 98,
    behavioralScore: 96,
    aiSystemsScore: 99,
    mockInterviewsCompleted: 42,
    streakDays: 24,
    badge: 'Global Top 1%'
  },
  {
    rank: 3,
    id: 'lead-3',
    name: 'Aisha Patel',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    title: 'Senior Frontend Tech Lead',
    location: 'New York, NY',
    domain: 'React & Frontend',
    overallScore: 96,
    systemDesignScore: 94,
    codingScore: 99,
    behavioralScore: 95,
    aiSystemsScore: 96,
    mockInterviewsCompleted: 39,
    streakDays: 19,
    badge: 'Grandmaster'
  },
  {
    rank: 4,
    id: 'lead-4',
    name: 'David Chen',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    title: 'Senior Infrastructure Engineer',
    location: 'Austin, TX',
    domain: 'System Architecture',
    overallScore: 95,
    systemDesignScore: 97,
    codingScore: 94,
    behavioralScore: 94,
    aiSystemsScore: 95,
    mockInterviewsCompleted: 35,
    streakDays: 14,
    badge: 'Grandmaster'
  },
  {
    rank: 5,
    id: 'current-user-entry',
    name: 'Alex Rivera (You)',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    title: 'Senior Software Engineer',
    location: 'San Francisco, CA',
    domain: 'React & Frontend',
    overallScore: 94,
    systemDesignScore: 92,
    codingScore: 95,
    behavioralScore: 94,
    aiSystemsScore: 95,
    mockInterviewsCompleted: 28,
    streakDays: 12,
    badge: 'Master',
    isCurrentUser: true
  },
  {
    rank: 6,
    id: 'lead-6',
    name: 'Sofia Kowalski',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    title: 'Algorithms Specialist',
    location: 'London, UK',
    domain: 'Algorithms & Data',
    overallScore: 93,
    systemDesignScore: 91,
    codingScore: 97,
    behavioralScore: 92,
    aiSystemsScore: 92,
    mockInterviewsCompleted: 31,
    streakDays: 9,
    badge: 'Master'
  },
  {
    rank: 7,
    id: 'lead-7',
    name: 'Kenji Takahashi',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    title: 'Full Stack Engineering Manager',
    location: 'Tokyo, JP',
    domain: 'Behavioral STAR',
    overallScore: 92,
    systemDesignScore: 90,
    codingScore: 91,
    behavioralScore: 98,
    aiSystemsScore: 89,
    mockInterviewsCompleted: 26,
    streakDays: 15,
    badge: 'Rising Star'
  }
];

interface GlobalCandidateLeaderboardProps {
  candidate: UserProfile;
}

export const GlobalCandidateLeaderboard: React.FC<GlobalCandidateLeaderboardProps> = ({ candidate }) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedUserModal, setSelectedUserModal] = useState<LeaderboardEntry | null>(null);

  const domainOptions = [
    'All',
    'System Architecture',
    'React & Frontend',
    'Algorithms & Data',
    'AI & Vector Systems',
    'Behavioral STAR'
  ];

  // Dynamically attach current user details if present
  const leaderboardList = useMemo(() => {
    return SAMPLE_LEADERBOARD_DATA.map((entry) => {
      if (entry.isCurrentUser) {
        return {
          ...entry,
          name: `${candidate.name} (You)`,
          title: candidate.title || entry.title,
          avatar: candidate.avatar || entry.avatar
        };
      }
      return entry;
    });
  }, [candidate]);

  const filteredLeaderboard = useMemo(() => {
    return leaderboardList.filter((item) => {
      const matchesDomain = selectedDomain === 'All' || item.domain === selectedDomain;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDomain && matchesSearch;
    });
  }, [leaderboardList, selectedDomain, searchQuery]);

  return (
    <div id="global-candidate-leaderboard" className="bg-[#111111] border border-red-900/30 rounded-3xl p-6 sm:p-8 glass-panel-red space-y-6 font-mono">
      {/* Top Banner Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-red-900/30">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-amber-500 via-red-600 to-rose-700 text-white shadow-xl shadow-amber-600/20">
            <Trophy className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white">Global Candidate Mock Performance Leaderboard</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-950 text-amber-300 border border-amber-800 text-[10px] font-bold uppercase flex items-center gap-1">
                <Globe className="w-3 h-3 text-amber-400" />
                Live Percentiles
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              Top technical candidates ranked by AI-evaluated mock interview domain accuracy, consistency, and speech clarity.
            </p>
          </div>
        </div>

        {/* User Rank Quick Badge */}
        <div className="flex items-center gap-3 bg-black/80 p-3 rounded-2xl border border-red-900/40 shrink-0">
          <div className="text-right font-mono">
            <span className="text-[10px] text-neutral-400 uppercase block">Your Standing</span>
            <span className="text-xs font-black text-amber-400">#5 Rank (Top 2% Global)</span>
          </div>
          <div className="p-2 rounded-xl bg-gradient-to-tr from-red-600 to-rose-700 text-white font-black text-sm">
            94%
          </div>
        </div>
      </div>

      {/* Controls: Search Bar & Skill Domain Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Domain Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
          {domainOptions.map((domain) => (
            <button
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-all flex-shrink-0 border font-sans ${
                selectedDomain === domain
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-500 shadow-md shadow-red-950'
                  : 'bg-black text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search candidate name or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-neutral-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 font-sans"
          />
        </div>
      </div>

      {/* Leaderboard Table List */}
      <div className="space-y-2.5">
        {filteredLeaderboard.map((item) => {
          const isTop3 = item.rank <= 3;
          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.005 }}
              onClick={() => setSelectedUserModal(item)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                item.isCurrentUser
                  ? 'bg-gradient-to-r from-red-950/90 via-black to-neutral-900 border-red-500 shadow-xl shadow-red-950/50'
                  : isTop3
                  ? 'bg-gradient-to-r from-neutral-950 via-black to-neutral-950 border-amber-500/40 hover:border-amber-400'
                  : 'bg-black/80 border-neutral-800 hover:border-neutral-700'
              }`}
            >
              {/* Left Column: Rank + Avatar + Name + Title */}
              <div className="flex items-center gap-3.5">
                {/* Rank Trophy Badge */}
                <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0">
                  {item.rank === 1 ? (
                    <div className="w-full h-full rounded-xl bg-amber-500/20 border border-amber-400 text-amber-300 flex items-center justify-center shadow-lg shadow-amber-500/20">
                      <Crown className="w-5 h-5 text-amber-400" />
                    </div>
                  ) : item.rank === 2 ? (
                    <div className="w-full h-full rounded-xl bg-slate-400/20 border border-slate-300 text-slate-200 flex items-center justify-center">
                      <Medal className="w-5 h-5 text-slate-300" />
                    </div>
                  ) : item.rank === 3 ? (
                    <div className="w-full h-full rounded-xl bg-amber-700/20 border border-amber-600 text-amber-500 flex items-center justify-center">
                      <Award className="w-5 h-5 text-amber-600" />
                    </div>
                  ) : (
                    <div className="w-full h-full rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 flex items-center justify-center font-mono font-bold">
                      #{item.rank}
                    </div>
                  )}
                </div>

                {/* Avatar */}
                <div className="relative w-11 h-11 rounded-full border border-neutral-700 p-0.5 shrink-0">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                  {item.isCurrentUser && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-600 border border-white rounded-full flex items-center justify-center text-[8px] text-white font-bold">
                      ★
                    </span>
                  )}
                </div>

                {/* Candidate Name & Info */}
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold font-sans ${item.isCurrentUser ? 'text-amber-300' : 'text-white'}`}>
                      {item.name}
                    </span>
                    <span className="px-2 py-0.2 rounded bg-neutral-900 text-neutral-400 border border-neutral-800 text-[9px] font-mono">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 font-sans line-clamp-1">{item.title}</p>
                </div>
              </div>

              {/* Right Column: Performance Scores, Streak & CTA */}
              <div className="flex items-center justify-between md:justify-end gap-6 pt-2 md:pt-0 border-t md:border-t-0 border-neutral-900">
                {/* Domain Category Pill */}
                <div className="hidden lg:block text-left font-sans">
                  <span className="text-[10px] text-neutral-500 block font-mono">Top Specialty</span>
                  <span className="text-xs font-bold text-red-400">{item.domain}</span>
                </div>

                {/* Mock Streak */}
                <div className="text-center font-mono">
                  <span className="text-[10px] text-neutral-500 block uppercase">Streak</span>
                  <span className="text-xs font-bold text-amber-400 flex items-center justify-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    {item.streakDays}d
                  </span>
                </div>

                {/* Completed Count */}
                <div className="text-center font-mono hidden sm:block">
                  <span className="text-[10px] text-neutral-500 block uppercase">Mocks</span>
                  <span className="text-xs font-bold text-neutral-300">{item.mockInterviewsCompleted}</span>
                </div>

                {/* Score Pill */}
                <div className="p-2.5 rounded-xl bg-black border border-neutral-800 text-right font-mono shrink-0">
                  <span className="text-[9px] text-neutral-400 block uppercase">Accuracy</span>
                  <span className="text-sm font-black text-emerald-400">{item.overallScore}%</span>
                </div>

                <ChevronRight className="w-4 h-4 text-neutral-600 hidden md:block" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* User Candidate Breakdown Modal */}
      <AnimatePresence>
        {selectedUserModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#111111] border border-red-600/40 p-6 rounded-3xl max-w-lg w-full space-y-5 shadow-2xl font-mono text-xs relative"
            >
              <div className="flex items-start justify-between border-b border-neutral-800 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedUserModal.avatar}
                    alt={selectedUserModal.name}
                    className="w-12 h-12 rounded-full border border-red-500 object-cover"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white">{selectedUserModal.name}</h3>
                    <p className="text-xs text-neutral-400 font-sans">{selectedUserModal.title}</p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedUserModal(null)}
                  className="p-1.5 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              {/* Sub-Score Breakdown Bars */}
              <div className="space-y-3 pt-1">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider block">
                  Domain Competency Matrix
                </span>

                <div className="space-y-2 font-mono">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-neutral-300">System Architecture</span>
                      <span className="font-bold text-emerald-400">{selectedUserModal.systemDesignScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${selectedUserModal.systemDesignScore}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-neutral-300">Coding & Algorithms</span>
                      <span className="font-bold text-teal-400">{selectedUserModal.codingScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-teal-500 rounded-full" style={{ width: `${selectedUserModal.codingScore}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-neutral-300">AI & Vector Systems</span>
                      <span className="font-bold text-sky-400">{selectedUserModal.aiSystemsScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-sky-500 rounded-full" style={{ width: `${selectedUserModal.aiSystemsScore}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-neutral-300">Behavioral STAR Framing</span>
                      <span className="font-bold text-amber-400">{selectedUserModal.behavioralScore}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: `${selectedUserModal.behavioralScore}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Badges Footer */}
              <div className="p-3 rounded-xl bg-black border border-neutral-800 flex items-center justify-between font-sans">
                <span className="text-neutral-400 text-[11px]">Completed Mocks: <strong className="text-white font-mono">{selectedUserModal.mockInterviewsCompleted}</strong></span>
                <span className="px-2.5 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800 font-mono text-[10px] font-bold">
                  {selectedUserModal.badge}
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
