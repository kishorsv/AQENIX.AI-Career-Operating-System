import React, { useState, useEffect } from 'react';
import {
  Search,
  Command,
  Sparkles,
  Zap,
  Briefcase,
  FileText,
  Brain,
  Shield,
  Bot,
  ArrowRight,
  X,
  UserCheck
} from 'lucide-react';
import { UserRole } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: string) => void;
  onRoleChange: (role: UserRole) => void;
  onOpenCareerCoach: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
  onRoleChange,
  onOpenCareerCoach,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state trigger
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'jobs',
      title: 'Explore AI Vector Job Search',
      subtitle: 'Browse 5,000+ AI & Full Stack roles ranked by embedding similarity',
      icon: <Briefcase className="w-4 h-4 text-red-500" />,
      run: () => {
        onNavigateTab('explore');
        onClose();
      },
    },
    {
      id: 'resume',
      title: 'Run AI ATS Resume Diagnostic',
      subtitle: 'Parse resume text, calculate ATS scores, and optimize keyword density',
      icon: <FileText className="w-4 h-4 text-emerald-400" />,
      run: () => {
        onNavigateTab('resume');
        onClose();
      },
    },
    {
      id: 'interview',
      title: 'Launch AI Mock Interview Coach',
      subtitle: 'Interactive voice & text technical evaluation with Gemini Flash',
      icon: <Brain className="w-4 h-4 text-purple-400" />,
      run: () => {
        onNavigateTab('interview');
        onClose();
      },
    },
    {
      id: 'dashboard',
      title: 'Open Candidate Career Health Dashboard',
      subtitle: 'Track active application pipeline, salary predictors, and skill courses',
      icon: <Zap className="w-4 h-4 text-cyan-400" />,
      run: () => {
        onNavigateTab('dashboard');
        onClose();
      },
    },
    {
      id: 'coach',
      title: 'Open Gemini Career Advisor Drawer',
      subtitle: 'Instant AI assistant for negotiation, cover letters, and promotion tips',
      icon: <Bot className="w-4 h-4 text-red-400" />,
      run: () => {
        onOpenCareerCoach();
        onClose();
      },
    },
    {
      id: 'recruiter',
      title: 'Switch Workspace to Recruiter Sourcing',
      subtitle: 'Candidate vector matching, pipeline Kanban, and AI job posting author',
      icon: <UserCheck className="w-4 h-4 text-amber-400" />,
      run: () => {
        onRoleChange('recruiter');
        onNavigateTab('recruiter');
        onClose();
      },
    },
    {
      id: 'admin',
      title: 'View Security & Platform Telemetry',
      subtitle: 'Enterprise API latency metrics, audit logs, and revenue growth charts',
      icon: <Shield className="w-4 h-4 text-rose-500" />,
      run: () => {
        onRoleChange('admin');
        onNavigateTab('admin');
        onClose();
      },
    },
  ];

  const filteredActions = actions.filter(
    (a) =>
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-xl animate-fade-in">
      <div className="w-full max-w-2xl bg-[#111111] border border-red-900/40 rounded-2xl shadow-2xl overflow-hidden glass-panel-red">
        {/* Search Header Input */}
        <div className="p-4 border-b border-red-900/30 flex items-center gap-3 bg-black/50">
          <Search className="w-5 h-5 text-red-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or query (e.g. 'ATS', 'Interview', 'Salary', 'Recruiter')..."
            className="w-full bg-transparent text-sm text-white focus:outline-none placeholder:text-neutral-500"
            autoFocus
          />
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-neutral-900 border border-neutral-800 text-[10px] text-neutral-400 font-mono">
            <span>ESC</span>
          </div>
          <button onClick={onClose} className="text-neutral-400 hover:text-white p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List Options */}
        <div className="p-2 max-h-96 overflow-y-auto space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold text-red-400 uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-red-500" />
            <span>AI Neural OS Quick Commands</span>
          </div>

          {filteredActions.length === 0 ? (
            <div className="p-8 text-center text-xs text-neutral-500">
              No matching OS commands found. Try searching for "resume", "jobs", "interview", or "recruiter".
            </div>
          ) : (
            filteredActions.map((act) => (
              <button
                key={act.id}
                onClick={act.run}
                className="w-full p-3 rounded-xl hover:bg-red-950/40 hover:border-red-500/30 border border-transparent flex items-center justify-between text-left transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-black border border-neutral-800 group-hover:border-red-500/40 transition-colors">
                    {act.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white group-hover:text-red-400 transition-colors flex items-center gap-1.5">
                      <span>{act.title}</span>
                    </h4>
                    <p className="text-[11px] text-neutral-400 mt-0.5">{act.subtitle}</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-red-400 group-hover:translate-x-1 transition-all" />
              </button>
            ))
          )}
        </div>

        {/* Command Footer */}
        <div className="px-4 py-2.5 bg-black border-t border-red-900/30 text-[10px] text-neutral-400 flex items-center justify-between font-mono">
          <span className="flex items-center gap-1">
            <Command className="w-3 h-3 text-red-500" /> Press <strong className="text-neutral-200">Ctrl + K</strong> anytime to trigger
          </span>
          <span className="text-red-400/80">Gemini 3.6 Flash Engine Active</span>
        </div>
      </div>
    </div>
  );
};
