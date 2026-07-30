import React, { useState } from 'react';
import { UserProfile } from '../types';
import {
  Users,
  MessageSquare,
  TrendingUp,
  Newspaper,
  UserPlus,
  Check,
  X,
  Heart,
  Share2,
  Bookmark,
  Sparkles,
  Briefcase,
  Building2,
  Send,
  ExternalLink,
  MessageCircle,
  Clock,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface ConnectionRequest {
  id: string;
  name: string;
  avatar: string;
  role: string;
  company: string;
  type: 'Recruiter' | 'Senior Mentor' | 'Engineering Director';
  mutualConnections: number;
  note?: string;
  status: 'pending' | 'accepted' | 'declined';
}

export interface DiscussionPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    title: string;
    company: string;
    badge?: string;
  };
  timeAgo: string;
  content: string;
  tags: string[];
  likes: number;
  commentsCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface IndustryNewsItem {
  id: string;
  title: string;
  publisher: string;
  timeAgo: string;
  snippet: string;
  category: 'Hiring Trends' | 'Compensation' | 'Tech Architecture';
  readTime: string;
  url?: string;
}

const INITIAL_CONNECTIONS: ConnectionRequest[] = [
  {
    id: 'conn-1',
    name: 'Sarah Lin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    role: 'Principal Technical Recruiter',
    company: 'Anthropic AI',
    type: 'Recruiter',
    mutualConnections: 14,
    note: 'Hi Alex! Loved your recent mock interview performance in LLM Gateway Architecture. We are actively hiring Staff Engineers for our Infra team.',
    status: 'pending'
  },
  {
    id: 'conn-2',
    name: 'Dr. Aris Thorne',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    role: 'VP of Engineering',
    company: 'Stripe',
    type: 'Senior Mentor',
    mutualConnections: 28,
    note: 'Hey Alex, glad to connect! I mentor candidates targeting L6/L7 staff roles on trade-off communication and executive STAR presence.',
    status: 'pending'
  }
];

const SAMPLE_POSTS: DiscussionPost[] = [
  {
    id: 'post-1',
    author: {
      name: 'Vikram Mehta',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
      title: 'Distinguished Engineer',
      company: 'Datadog',
      badge: 'Verified Mentor'
    },
    timeAgo: '2h ago',
    content: 'The biggest mistake L5 Senior candidates make during System Design interviews is jumping straight into database schemas without establishing explicit backpressure and SLO boundaries. Start by defining RPS targets, tail latencies, and payload sizes first!',
    tags: ['SystemDesign', 'InterviewPrep', 'StaffEngineer'],
    likes: 142,
    commentsCount: 23,
    isLiked: false,
    isSaved: false
  },
  {
    id: 'post-2',
    author: {
      name: 'Jessica Zhang',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
      title: 'Lead Frontend Architect',
      company: 'Vercel',
      badge: 'Tech Lead'
    },
    timeAgo: '4h ago',
    content: 'React 19 Server Actions and optimistic UI updates are now mandatory evaluation topics for Senior Frontend rounds at top-tier companies. Make sure you can explain the exact diffing mechanisms between useActionState and standard transitions.',
    tags: ['React19', 'FrontendSystemDesign', 'WebPerformance'],
    likes: 98,
    commentsCount: 16,
    isLiked: true,
    isSaved: true
  }
];

const SAMPLE_NEWS: IndustryNewsItem[] = [
  {
    id: 'news-1',
    title: 'AI Engineering Compensation Surges 18% Year-over-Year in Top Metro Hubs',
    publisher: 'TechCrunch Industry Index',
    timeAgo: '1d ago',
    snippet: 'Demand for engineers proficient in vector search, RAG pipelines, and model evaluation metrics continues to outpace standard software bands.',
    category: 'Compensation',
    readTime: '3 min read'
  },
  {
    id: 'news-2',
    title: 'Top Tech Firms Shift Mock Evaluation Focus Toward Distributed Resiliency',
    publisher: 'Engineering Leadership Quarterly',
    timeAgo: '2d ago',
    snippet: 'Interview panels are prioritizing live trade-off handling and fault-tolerance over memorized LeetCode algorithmic solutions.',
    category: 'Hiring Trends',
    readTime: '4 min read'
  }
];

interface ProfessionalNetworkingFeedProps {
  candidate: UserProfile;
}

export const ProfessionalNetworkingFeed: React.FC<ProfessionalNetworkingFeedProps> = ({ candidate }) => {
  const [activeSubTab, setActiveSubTab] = useState<'discussions' | 'connections' | 'news'>('discussions');
  const [connections, setConnections] = useState<ConnectionRequest[]>(INITIAL_CONNECTIONS);
  const [posts, setPosts] = useState<DiscussionPost[]>(SAMPLE_POSTS);
  const [newPostContent, setNewPostContent] = useState('');

  const handleAcceptConnection = (id: string) => {
    setConnections((prev) =>
      prev.map((conn) => (conn.id === id ? { ...conn, status: 'accepted' } : conn))
    );
  };

  const handleDeclineConnection = (id: string) => {
    setConnections((prev) =>
      prev.map((conn) => (conn.id === id ? { ...conn, status: 'declined' } : conn))
    );
  };

  const handleToggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          return {
            ...p,
            isLiked: !p.isLiked,
            likes: p.isLiked ? p.likes - 1 : p.likes + 1
          };
        }
        return p;
      })
    );
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const createdPost: DiscussionPost = {
      id: `post-${Date.now()}`,
      author: {
        name: candidate.name,
        avatar: candidate.avatar,
        title: candidate.title || 'Senior Software Engineer',
        company: 'Candidate Member',
        badge: 'Verified Candidate'
      },
      timeAgo: 'Just now',
      content: newPostContent,
      tags: ['InterviewPrep', 'CareerGrowth'],
      likes: 1,
      commentsCount: 0,
      isLiked: true,
      isSaved: false
    };

    setPosts([createdPost, ...posts]);
    setNewPostContent('');
  };

  const pendingConnectionsCount = connections.filter((c) => c.status === 'pending').length;

  return (
    <div id="professional-networking-feed" className="bg-[#111111] border border-red-900/30 rounded-3xl p-6 sm:p-8 glass-panel-red space-y-6 font-mono">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-red-900/30">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-rose-600 via-red-600 to-amber-600 text-white shadow-xl shadow-red-900/40">
            <Users className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white">Professional Networking & Industry Feed</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-red-950 text-red-300 border border-red-800 text-[10px] font-bold uppercase">
                Community Pulse
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              Connect with Senior Mentors and Tech Recruiters, join trending staff-level discussions, and review curated hiring news.
            </p>
          </div>
        </div>

        {/* Sub-Tab Navigation Bar */}
        <div className="flex items-center gap-1.5 bg-black p-1 rounded-2xl border border-neutral-800 self-start md:self-auto font-sans text-xs">
          <button
            onClick={() => setActiveSubTab('discussions')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all ${
              activeSubTab === 'discussions'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-950'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Trending Discussions</span>
          </button>

          <button
            onClick={() => setActiveSubTab('connections')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all relative ${
              activeSubTab === 'connections'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-950'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Connection Invites</span>
            {pendingConnectionsCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-amber-400 text-black font-extrabold text-[10px] flex items-center justify-center">
                {pendingConnectionsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveSubTab('news')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold transition-all ${
              activeSubTab === 'news'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-950'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Newspaper className="w-3.5 h-3.5" />
            <span>Industry News</span>
          </button>
        </div>
      </div>

      {/* Main Tab Views */}
      <AnimatePresence mode="wait">
        {activeSubTab === 'discussions' ? (
          /* --- TRENDING DISCUSSIONS SECTION --- */
          <motion.div
            key="discussions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-5"
          >
            {/* Create Post Input Box */}
            <form onSubmit={handleCreatePost} className="bg-black/80 border border-neutral-800 p-4 rounded-2xl space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={candidate.avatar}
                  alt={candidate.name}
                  className="w-9 h-9 rounded-full object-cover border border-red-500"
                />
                <input
                  type="text"
                  placeholder="Share a technical insight, mock interview tip, or job search question..."
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-red-600 font-sans"
                />
                <button
                  type="submit"
                  disabled={!newPostContent.trim()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-md shadow-red-950 disabled:opacity-40 transition-all font-sans"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post</span>
                </button>
              </div>
            </form>

            {/* Posts List */}
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="bg-black/90 border border-neutral-800 p-5 rounded-2xl space-y-3 shadow-lg">
                  {/* Author Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-10 h-10 rounded-full object-cover border border-neutral-700"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-white font-sans">{post.author.name}</span>
                          {post.author.badge && (
                            <span className="px-2 py-0.2 rounded bg-red-950 text-red-300 border border-red-800 text-[9px] font-mono">
                              {post.author.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-neutral-400 font-sans">
                          {post.author.title} @ <strong className="text-neutral-200">{post.author.company}</strong>
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.timeAgo}
                    </span>
                  </div>

                  {/* Content */}
                  <p className="text-xs text-neutral-200 font-sans leading-relaxed pt-1">
                    {post.content}
                  </p>

                  {/* Hashtag Pills */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[10px] text-red-400 font-mono bg-red-950/40 border border-red-900/40 px-2 py-0.5 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions Footer */}
                  <div className="flex items-center justify-between border-t border-neutral-900 pt-3 text-xs font-sans">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => handleToggleLike(post.id)}
                        className={`flex items-center gap-1.5 transition-all ${
                          post.isLiked ? 'text-rose-500 font-bold' : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-500' : ''}`} />
                        <span>{post.likes} Likes</span>
                      </button>

                      <button className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-all">
                        <MessageCircle className="w-4 h-4 text-neutral-400" />
                        <span>{post.commentsCount} Comments</span>
                      </button>
                    </div>

                    <button className="text-neutral-500 hover:text-neutral-300">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : activeSubTab === 'connections' ? (
          /* --- CONNECTION REQUESTS SECTION --- */
          <motion.div
            key="connections"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between text-xs pb-1">
              <span className="font-bold text-neutral-400 uppercase tracking-wider block font-mono">
                Recruiter & Mentor Connection Invites
              </span>
              <span className="text-[10px] text-amber-400 font-mono">
                {pendingConnectionsCount} Pending Invites
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {connections.map((conn) => (
                <div key={conn.id} className="bg-black/90 border border-neutral-800 p-5 rounded-2xl space-y-4 shadow-lg flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={conn.avatar}
                          alt={conn.name}
                          className="w-12 h-12 rounded-full object-cover border border-red-500"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-xs font-bold text-white font-sans">{conn.name}</h3>
                            <span className="px-2 py-0.2 rounded bg-amber-950 text-amber-300 border border-amber-800 text-[9px] font-mono">
                              {conn.type}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 font-sans">
                            {conn.role} @ <strong className="text-neutral-200">{conn.company}</strong>
                          </p>
                          <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1 mt-0.5">
                            <Users className="w-3 h-3 text-red-500" /> {conn.mutualConnections} Mutual Connections
                          </span>
                        </div>
                      </div>
                    </div>

                    {conn.note && (
                      <div className="p-3 rounded-xl bg-neutral-900/90 border border-neutral-800 text-[11px] text-neutral-300 font-sans italic leading-relaxed">
                        "{conn.note}"
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 border-t border-neutral-900 font-sans text-xs">
                    {conn.status === 'pending' ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleAcceptConnection(conn.id)}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold shadow-md shadow-red-950 hover:from-red-500 transition-all"
                        >
                          <Check className="w-4 h-4" />
                          <span>Accept Connection</span>
                        </button>
                        <button
                          onClick={() => handleDeclineConnection(conn.id)}
                          className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : conn.status === 'accepted' ? (
                      <div className="p-2 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-400 text-center font-bold flex items-center justify-center gap-1.5">
                        <ShieldCheck className="w-4 h-4" />
                        <span>Connected! You can now message {conn.name}.</span>
                      </div>
                    ) : (
                      <div className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-500 text-center">
                        Invite Declined
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* --- INDUSTRY NEWS SECTION --- */
          <motion.div
            key="news"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SAMPLE_NEWS.map((item) => (
                <div key={item.id} className="bg-black/90 border border-neutral-800 p-5 rounded-2xl space-y-3 shadow-lg flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 uppercase font-bold">
                        {item.category}
                      </span>
                      <span className="text-neutral-500 flex items-center gap-1 font-mono">
                        <Clock className="w-3 h-3 text-neutral-500" /> {item.timeAgo}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white font-sans leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                      {item.snippet}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-neutral-900 text-xs font-sans text-neutral-400">
                    <span>{item.publisher} • {item.readTime}</span>
                    <button className="flex items-center gap-1 text-red-400 font-bold hover:text-red-300">
                      <span>Read Article</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
