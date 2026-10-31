import React, { useState, useEffect } from 'react';
import { UserProfile, Application, DailyInterviewTip } from '../types';
import {
  Lightbulb,
  Sparkles,
  RefreshCw,
  Bookmark,
  BookMarked,
  Check,
  Copy,
  Zap,
  ArrowRight,
  Brain,
  Target,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DailyInterviewTipWidgetProps {
  candidate: UserProfile;
  applications: Application[];
  onNavigateTab: (tab: string) => void;
}

export const DailyInterviewTipWidget: React.FC<DailyInterviewTipWidgetProps> = ({
  candidate,
  applications,
  onNavigateTab,
}) => {
  const [tip, setTip] = useState<DailyInterviewTip | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  
  // Extract unique target roles from candidate title and active job applications
  const targetRoles = Array.from(
    new Set([candidate.title, ...applications.map((app) => app.jobTitle)].filter(Boolean))
  );
  const [selectedRole, setSelectedRole] = useState<string>(targetRoles[0] || candidate.title || 'Senior Software Engineer');

  const fetchDailyTip = async (roleToFetch?: string) => {
    setLoading(true);
    const targetRole = roleToFetch || selectedRole;
    try {
      const res = await fetch('/api/ai/daily-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: targetRole,
          skills: candidate.skills,
          experienceYears: candidate.experienceYears,
        }),
      });
      if (!res.ok) throw new Error('Failed to fetch daily tip');
      const data: DailyInterviewTip = await res.json();
      setTip(data);
      // Reset temporary states
      setCopied(false);
      setBookmarked(false);
    } catch (err) {
      console.warn('Daily tip live fetch fallback:', err);
      // Fallback tip if error occurs
      setTip({
        id: 'fallback-tip-1',
        title: 'Mastering Trade-off Discussions in Technical Interviews',
        category: 'System Architecture',
        difficulty: 'Advanced',
        tip: `When answering architecture questions for ${targetRole}, never present a single static solution. Always explicitly state two alternative choices, compare memory vs CPU trade-offs, and explain why your chosen design best fits the specific business constraint.`,
        keyTakeaway: 'Great engineers do not just provide answers; they justify choices through trade-offs.',
        suggestedQuestion: `What are the trade-offs between monolithic databases and distributed microservice persistence in high-scale AI systems?`,
        targetRole,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDailyTip(selectedRole);
  }, [selectedRole]);

  const handleCopy = () => {
    if (!tip) return;
    const textToCopy = `💡 AI Daily Interview Tip for ${tip.targetRole || selectedRole}:\n\n${tip.title}\n\n${tip.tip}\n\nKey Takeaway: ${tip.keyTakeaway}${tip.suggestedQuestion ? `\n\nPractice Question: ${tip.suggestedQuestion}` : ''}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleToggleBookmark = () => {
    setBookmarked((prev) => !prev);
  };

  return (
    <div className="bg-[#111111] border border-red-900/30 rounded-2xl p-6 glass-panel-red shadow-2xl space-y-5 font-mono relative overflow-hidden">
      {/* Background Subtle Accent Glow */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Widget Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 text-white shadow-lg shadow-red-900/40">
            <Lightbulb className="w-5 h-5 text-amber-300 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-white font-sans">Daily AI Interview Insight</h2>
              <span className="px-2 py-0.5 rounded-md bg-red-950 text-red-400 border border-red-800/60 text-[10px] font-bold">
                Gemini 3.6 Curated
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              Targeted advice generated for your active role search
            </p>
          </div>
        </div>

        {/* Action Controls: Refresh Tip & Copy */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => fetchDailyTip(selectedRole)}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black border border-neutral-800 hover:border-red-600/50 text-neutral-300 hover:text-white text-xs font-bold transition-all disabled:opacity-50"
            title="Generate a new AI interview tip"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-red-500 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? 'Curating...' : 'Refresh Tip'}</span>
          </button>

          <button
            onClick={handleCopy}
            className="p-2 rounded-xl bg-black border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white transition-all text-xs"
            title="Copy tip to clipboard"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>

          <button
            onClick={handleToggleBookmark}
            className={`p-2 rounded-xl border transition-all text-xs ${
              bookmarked
                ? 'bg-red-950 text-red-400 border-red-800 shadow-sm shadow-red-900/50'
                : 'bg-black text-neutral-300 border-neutral-800 hover:border-neutral-700'
            }`}
            title={bookmarked ? 'Saved to bookmarks' : 'Bookmark this tip'}
          >
            {bookmarked ? <BookMarked className="w-4 h-4 text-red-400" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Target Role Selector Pills */}
      {targetRoles.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar relative z-10">
          <span className="text-[11px] text-neutral-500 font-bold flex items-center gap-1 flex-shrink-0">
            <Target className="w-3.5 h-3.5 text-red-500" /> Role Context:
          </span>
          {targetRoles.map((roleName) => (
            <button
              key={roleName}
              onClick={() => setSelectedRole(roleName)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex-shrink-0 border font-sans ${
                selectedRole === roleName
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-500 shadow-md shadow-red-950'
                  : 'bg-black text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700'
              }`}
            >
              {roleName}
            </button>
          ))}
        </div>
      )}

      {/* Tip Content Card */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-10 text-center space-y-3 bg-black/60 rounded-xl border border-neutral-800/80 p-6"
            >
              <div className="inline-flex p-3 rounded-full bg-red-950/60 border border-red-800/50 animate-pulse">
                <Brain className="w-6 h-6 text-red-400 animate-spin" />
              </div>
              <p className="text-xs text-neutral-400">Curating customized interview tactic for <span className="text-white font-bold">{selectedRole}</span>...</p>
            </motion.div>
          ) : tip ? (
            <motion.div
              key={tip.id || tip.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-black/80 border border-neutral-800 rounded-xl p-5 space-y-4 shadow-inner"
            >
              {/* Category & Difficulty Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold">
                    {tip.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                    tip.difficulty === 'Advanced'
                      ? 'bg-amber-950 text-amber-400 border-amber-800'
                      : tip.difficulty === 'Intermediate'
                      ? 'bg-blue-950 text-blue-400 border-blue-800'
                      : 'bg-emerald-950 text-emerald-400 border-emerald-800'
                  }`}>
                    {tip.difficulty} Level
                  </span>
                </div>

                <span className="text-[10px] text-neutral-500">
                  Updated Today • Tailored for {tip.targetRole || selectedRole}
                </span>
              </div>

              {/* Title & Body Tip */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-white font-sans flex items-center gap-2 leading-snug">
                  <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  <span>{tip.title}</span>
                </h3>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed pl-6 border-l-2 border-red-800/60">
                  {tip.tip}
                </p>
              </div>

              {/* Key Takeaway Highlight Box */}
              {tip.keyTakeaway && (
                <div className="bg-red-950/30 border border-red-900/40 p-3 rounded-lg flex items-start gap-2.5 text-xs text-red-200">
                  <Zap className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-red-400 text-[11px] block uppercase font-mono">Key Golden Rule</span>
                    <p className="font-sans text-[11px] text-neutral-200 mt-0.5">{tip.keyTakeaway}</p>
                  </div>
                </div>
              )}

              {/* Suggested Practice Question Callout */}
              {tip.suggestedQuestion && (
                <div className="pt-2 border-t border-neutral-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 font-mono">
                      <Target className="w-3.5 h-3.5" /> Recommended Practice Question
                    </span>
                    <p className="text-xs text-neutral-300 font-sans italic">
                      "{tip.suggestedQuestion}"
                    </p>
                  </div>

                  <button
                    onClick={() => onNavigateTab('interview')}
                    className="flex-shrink-0 px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-950 flex items-center justify-center gap-1.5 font-sans"
                  >
                    <span>Practice in AI Coach</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
};
