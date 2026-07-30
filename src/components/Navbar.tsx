import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole, UserProfile } from '../types';
import {
  LayoutDashboard,
  Brain,
  Briefcase,
  FileText,
  User,
  Mic,
  Calendar,
  Bot,
  BarChart3,
  FolderGit2,
  Star,
  BookOpen,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  Bell,
  Sun,
  Moon,
  Shield,
  Building2,
  CheckCircle2,
  Sparkles,
  Command,
  PanelLeftClose,
  PanelLeftOpen,
  Zap,
  Activity,
  LogOut,
  ChevronDown,
  Globe,
  Sliders,
  Send,
  UserCheck
} from 'lucide-react';

interface NavbarProps {
  user: UserProfile;
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: () => void;
  onOpenCareerCoach: () => void;
  onOpenCommandPalette?: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (val: boolean) => void;
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  category: 'core' | 'interviews' | 'analytics';
  badge?: string;
  roleRequired?: UserRole[];
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeRole,
  onRoleChange,
  activeTab,
  setActiveTab,
  onOpenAuth,
  onOpenCareerCoach,
  onOpenCommandPalette,
  darkMode,
  setDarkMode,
  isSidebarOpen,
  setIsSidebarOpen
}) => {
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  // Horizontal scroll ref & state
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll positions for edge gradient & arrow button states
  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 240;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
      setTimeout(checkScroll, 300);
    }
  };

  // Nav Items definition matching exact user requirements
  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, category: 'core', badge: 'Live' },
    { id: 'neural_os', label: 'Neural OS', icon: <Brain className="w-4 h-4" />, category: 'core', badge: 'v3.6' },
    { id: 'explore', label: 'Jobs & AI Match', icon: <Briefcase className="w-4 h-4" />, category: 'core', badge: '94%' },
    { id: 'resume', label: 'ATS Resume', icon: <FileText className="w-4 h-4" />, category: 'core' },
    
    { id: 'candidate_hud', label: 'Candidate HUD', icon: <User className="w-4 h-4" />, category: 'interviews' },
    { id: 'interview', label: 'Mock Interview', icon: <Mic className="w-4 h-4" />, category: 'interviews', badge: 'AI Voice' },
    { id: 'calendar', label: 'Interview Calendar', icon: <Calendar className="w-4 h-4" />, category: 'interviews' },
    { id: 'coach', label: 'AI Career Coach', icon: <Bot className="w-4 h-4" />, category: 'interviews' },
    
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" />, category: 'analytics' },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 className="w-4 h-4" />, category: 'analytics' },
    { id: 'saved_jobs', label: 'Saved Jobs', icon: <Star className="w-4 h-4" />, category: 'analytics' },
    { id: 'learning', label: 'Learning', icon: <BookOpen className="w-4 h-4" />, category: 'analytics' },
    { id: 'messages', label: 'Messages', icon: <MessageSquare className="w-4 h-4" />, category: 'analytics', badge: '3' },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" />, category: 'analytics' },
  ];

  const rolesList: { role: UserRole; label: string; icon: React.ReactNode; desc: string }[] = [
    { role: 'candidate', label: 'Candidate OS', icon: <User className="w-4 h-4 text-emerald-400" />, desc: 'AI Vector matching, ATS resume, Mock Interview' },
    { role: 'recruiter', label: 'Recruiter Hub', icon: <Building2 className="w-4 h-4 text-[#ff1d3d]" />, desc: 'Shortlisting, candidate pipeline, AI job builder' },
    { role: 'hr_manager', label: 'HR Manager', icon: <Briefcase className="w-4 h-4 text-purple-400" />, desc: 'Talent analytics & hiring workflows' },
    { role: 'admin', label: 'Platform Admin', icon: <Shield className="w-4 h-4 text-amber-400" />, desc: 'Telemetry, API security logs, revenue analytics' },
    { role: 'guest', label: 'Guest Mode', icon: <Sparkles className="w-4 h-4 text-neutral-400" />, desc: 'Public platform overview' },
  ];

  return (
    <>
      {/* FULL WIDTH STICKY ENTERPRISE TOP HEADER (Height 86px, Glassmorphism #080808, 20px Blur, Red #ff1d3d Accent) */}
      <header className="sticky top-0 z-40 w-full h-[86px] bg-[#080808]/90 backdrop-blur-[20px] border-b border-red-950/40 shadow-2xl transition-all font-sans px-4 sm:px-7 flex items-center justify-between gap-6">
        
        {/* LEFT SECTION: Logo, Subtitle & Sidebar Toggle */}
        <div className="flex items-center gap-5 shrink-0">
          {/* Collapsible Sidebar Toggle Button */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-neutral-800 hover:border-red-600/50 text-neutral-300 hover:text-white transition-all shadow-md group relative"
            title={isSidebarOpen ? "Collapse Navigation Sidebar" : "Expand Navigation Sidebar"}
            aria-label="Toggle Navigation Sidebar"
          >
            {isSidebarOpen ? (
              <PanelLeftClose className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
            ) : (
              <PanelLeftOpen className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
            )}
          </button>

          {/* AQENIX.AI Logo & Tagline */}
          <div
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#ff1d3d] via-red-600 to-rose-700 p-[1px] shadow-lg shadow-red-600/30 group-hover:shadow-red-500/50 transition-all">
              <div className="w-full h-full bg-[#080808] rounded-[15px] flex items-center justify-center">
                <Brain className="w-6 h-6 text-[#ff1d3d] animate-pulse" />
              </div>
            </div>

            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-red-400 transition-colors font-mono">
                  AQENIX<span className="text-[#ff1d3d]">.AI</span>
                </span>
                <span className="px-2.5 py-0.5 text-[9px] font-extrabold tracking-widest uppercase rounded-full bg-red-950/80 text-red-400 border border-red-800/60 flex items-center gap-1 font-mono">
                  <Activity className="w-2.5 h-2.5 text-[#ff1d3d] animate-ping" /> NEURAL OS
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-mono mt-0.5">
                Next-Gen Career Operating System
              </p>
            </div>
          </div>
        </div>

        {/* CENTER SECTION: Global AI Search Bar */}
        <div className="hidden md:flex flex-1 max-w-xl mx-auto items-center">
          <div className="relative w-full group">
            <Search className="w-4 h-4 text-neutral-500 group-focus-within:text-[#ff1d3d] absolute left-4 top-1/2 -translate-y-1/2 transition-colors" />
            <input
              type="text"
              placeholder="Global AI Search (Jobs, Mock Topics, Candidates, Resume ATS...)"
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setActiveTab('explore');
                }
              }}
              className="w-full bg-[#111111] border border-neutral-800 focus:border-[#ff1d3d] rounded-2xl pl-11 pr-24 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-[#ff1d3d]/50 transition-all shadow-inner font-sans"
            />
            <button
              onClick={onOpenCommandPalette}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 rounded-lg bg-[#181818] border border-neutral-800 text-[10px] text-neutral-400 hover:text-white font-mono"
            >
              <Command className="w-3 h-3 text-[#ff1d3d]" />
              <span>⌘K</span>
            </button>
          </div>
        </div>

        {/* RIGHT SECTION: Actions (AI Coach, Messages, Notifications, Theme, Profile Dropdown) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* AI Career Coach Launcher */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenCareerCoach}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold bg-gradient-to-r from-red-950 via-[#18080b] to-red-950 text-red-400 border border-red-700/60 hover:border-[#ff1d3d] shadow-lg shadow-red-950/40 hover:shadow-[#ff1d3d]/20 transition-all font-mono"
          >
            <Bot className="w-4 h-4 text-[#ff1d3d] animate-bounce" />
            <span>AI Assistant</span>
          </motion.button>

          {/* Messages Center Button */}
          <button
            onClick={() => {
              setActiveTab('messages');
              setMessagesOpen(!messagesOpen);
            }}
            className="relative p-2.5 rounded-2xl bg-[#111111] hover:bg-[#1a1a1a] border border-neutral-800 hover:border-red-900/40 text-neutral-300 hover:text-white transition-all"
            aria-label="Messages"
            title="Messages & Mentors"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ff1d3d]" />
          </button>

          {/* Notifications Center */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2.5 rounded-2xl bg-[#111111] hover:bg-[#1a1a1a] border border-neutral-800 hover:border-red-900/40 text-neutral-300 hover:text-white transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#ff1d3d] animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#ff1d3d]" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-[#0c0c0c] border border-red-900/40 shadow-2xl p-4 z-50 glass-panel-red font-mono">
                <div className="flex items-center justify-between pb-3 border-b border-red-900/30">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-[#ff1d3d]" /> System Notifications
                  </span>
                  <span
                    onClick={() => setNotificationsOpen(false)}
                    className="text-[10px] text-red-400 cursor-pointer hover:underline"
                  >
                    Clear All
                  </span>
                </div>
                <div className="space-y-2 mt-3 max-h-64 overflow-y-auto pr-1">
                  <div className="p-2.5 rounded-xl bg-black border border-red-900/30 text-xs">
                    <p className="text-white font-bold">Vertex AI Interview Scheduled</p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">Tomorrow, 10:00 AM PST • Technical Architecture</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-black border border-red-900/30 text-xs">
                    <p className="text-white font-bold">96% AI Fit Score Detected</p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">Senior Staff AI Systems Architect matched</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-2xl bg-[#111111] hover:bg-[#1a1a1a] border border-neutral-800 hover:border-red-900/40 text-neutral-300 hover:text-white transition-all"
            aria-label="Toggle Theme Mode"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-rose-400" />
            )}
          </button>

          {/* Role Switcher Pill */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#111111] hover:bg-[#1a1a1a] border border-neutral-800 transition-all font-mono text-xs"
            >
              <div className="w-5 h-5 rounded-lg bg-black flex items-center justify-center shrink-0">
                {rolesList.find((r) => r.role === activeRole)?.icon}
              </div>
              <span className="font-bold text-white leading-none">
                {rolesList.find((r) => r.role === activeRole)?.label}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </button>

            {roleMenuOpen && (
              <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-[#0c0c0c] border border-red-900/40 shadow-2xl p-2 z-50 glass-panel-red font-mono">
                <div className="px-3 py-2 border-b border-red-900/30">
                  <p className="text-[10px] font-bold text-red-400 uppercase tracking-wider">Switch Environment</p>
                </div>
                <div className="py-1 space-y-1">
                  {rolesList.map((r) => (
                    <button
                      key={r.role}
                      onClick={() => {
                        onRoleChange(r.role);
                        setRoleMenuOpen(false);
                      }}
                      className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition-colors ${
                        activeRole === r.role ? 'bg-red-950/60 border border-red-500/40' : 'hover:bg-neutral-900'
                      }`}
                    >
                      <div className="mt-0.5">{r.icon}</div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">{r.label}</span>
                          {activeRole === r.role && <CheckCircle2 className="w-3.5 h-3.5 text-[#ff1d3d]" />}
                        </div>
                        <p className="text-[10px] text-neutral-400 leading-tight mt-0.5">{r.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown Avatar Button */}
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-2.5 p-1 rounded-2xl bg-[#111111] border border-neutral-800 hover:border-red-600/50 transition-all"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-xl object-cover border border-[#ff1d3d]/50"
              />
              <span className="text-xs font-bold text-white pr-2 hidden md:inline font-mono">
                {user.name.split(' ')[0]}
              </span>
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-3 w-60 rounded-2xl bg-[#0c0c0c] border border-neutral-800 shadow-2xl p-3 z-50 font-mono space-y-2">
                <div className="flex items-center gap-3 p-2 border-b border-neutral-800 pb-3">
                  <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-xl object-cover border border-red-500" />
                  <div>
                    <h4 className="text-xs font-bold text-white">{user.name}</h4>
                    <p className="text-[10px] text-neutral-400 font-sans">{user.email}</p>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <button
                    onClick={() => {
                      setActiveTab('dashboard');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
                  >
                    <User className="w-4 h-4 text-red-500" />
                    <span>Candidate Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('resume');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <span>My ATS Resume</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('saved_jobs');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
                  >
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>Saved Jobs</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('settings');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-sky-400" />
                    <span>Settings & Security</span>
                  </button>
                  <div className="border-t border-neutral-800 pt-1">
                    <button
                      onClick={() => {
                        onOpenAuth();
                        setProfileMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 p-2 rounded-xl text-red-400 hover:bg-red-950/40 transition-colors font-bold"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Account Login / Out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Drawer Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden rounded-xl bg-[#111111] text-neutral-300 hover:text-white border border-neutral-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* HORIZONTAL SCROLLING ACTIVE TABS DOCK (With Mouse Wheel, Swipe, Left/Right Arrow Buttons & Edge Gradient Fade) */}
      <div className="relative w-full bg-[#080808]/95 border-b border-neutral-800/80 px-4 sm:px-7 py-2.5 backdrop-blur-md z-30 font-mono text-xs flex items-center gap-2">
        {/* Scroll Left Arrow Button */}
        {canScrollLeft && (
          <button
            onClick={() => handleScroll('left')}
            className="p-1.5 rounded-xl bg-[#141414] hover:bg-[#202020] border border-neutral-800 text-neutral-300 hover:text-white shrink-0 z-10 shadow-lg"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}

        {/* Edge Gradient Left Fade */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#080808] to-transparent z-10" />

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth snap-x py-0.5 px-2 w-full"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`snap-start flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-bold transition-all shrink-0 border ${
                  isActive
                    ? 'bg-gradient-to-r from-[#ff1d3d] to-rose-700 text-white border-red-500 shadow-md shadow-red-950'
                    : 'bg-[#111111] text-neutral-400 border-neutral-800/80 hover:text-white hover:border-neutral-700'
                }`}
              >
                <span className={isActive ? 'text-white' : 'text-neutral-400'}>{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-extrabold ${
                    isActive ? 'bg-black/40 text-white' : 'bg-red-950 text-red-400 border border-red-900/50'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Edge Gradient Right Fade */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#080808] to-transparent z-10" />

        {/* Scroll Right Arrow Button */}
        {canScrollRight && (
          <button
            onClick={() => handleScroll('right')}
            className="p-1.5 rounded-xl bg-[#141414] hover:bg-[#202020] border border-neutral-800 text-neutral-300 hover:text-white shrink-0 z-10 shadow-lg"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* COLLAPSIBLE ANIMATED LEFT SIDEBAR (Width: 260px expanded, 72px collapsed) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-[86px] left-0 bottom-0 w-64 bg-[#080808]/98 border-r border-red-950/40 backdrop-blur-2xl z-30 flex flex-col justify-between p-4 font-mono shadow-2xl overflow-y-auto"
          >
            {/* Sidebar Categories & Navigation Links */}
            <div className="space-y-6">
              {/* Core Section */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-3 block">
                  Core OS Modules
                </span>
                {navItems
                  .filter((i) => i.category === 'core')
                  .map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-bold transition-all border text-xs ${
                          isActive
                            ? 'bg-gradient-to-r from-[#ff1d3d] to-rose-700 text-white border-red-500 shadow-lg shadow-red-950'
                            : 'bg-transparent text-neutral-400 border-transparent hover:text-white hover:bg-[#121212] hover:border-neutral-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={isActive ? 'text-white' : 'text-neutral-400'}>{item.icon}</span>
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`px-2 py-0.5 rounded-full text-[9px] ${
                            isActive ? 'bg-black/40 text-white' : 'bg-red-950 text-red-400 border border-red-900/50'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>

              {/* Interviews Section */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-3 block">
                  Interviews & Coaching
                </span>
                {navItems
                  .filter((i) => i.category === 'interviews')
                  .map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-bold transition-all border text-xs ${
                          isActive
                            ? 'bg-gradient-to-r from-[#ff1d3d] to-rose-700 text-white border-red-500 shadow-lg shadow-red-950'
                            : 'bg-transparent text-neutral-400 border-transparent hover:text-white hover:bg-[#121212] hover:border-neutral-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={isActive ? 'text-white' : 'text-neutral-400'}>{item.icon}</span>
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`px-2 py-0.5 rounded-full text-[9px] ${
                            isActive ? 'bg-black/40 text-white' : 'bg-red-950 text-red-400 border border-red-900/50'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>

              {/* Analytics & Tools Section */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-3 block">
                  Analytics & Workspace
                </span>
                {navItems
                  .filter((i) => i.category === 'analytics')
                  .map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-bold transition-all border text-xs ${
                          isActive
                            ? 'bg-gradient-to-r from-[#ff1d3d] to-rose-700 text-white border-red-500 shadow-lg shadow-red-950'
                            : 'bg-transparent text-neutral-400 border-transparent hover:text-white hover:bg-[#121212] hover:border-neutral-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={isActive ? 'text-white' : 'text-neutral-400'}>{item.icon}</span>
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className={`px-2 py-0.5 rounded-full text-[9px] ${
                            isActive ? 'bg-black/40 text-white' : 'bg-red-950 text-red-400 border border-red-900/50'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Sidebar Bottom Status Card */}
            <div className="p-3.5 rounded-2xl bg-[#0d0d0d] border border-neutral-800 space-y-2 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-neutral-400 font-bold uppercase">System Health</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </div>
              <p className="text-[11px] text-neutral-300 font-sans">
                Neural Vector Match Engine running at <strong className="text-emerald-400">99.8% precision</strong>.
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* MOBILE DRAWER OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[86px] z-50 bg-black/95 backdrop-blur-xl p-6 font-mono space-y-4 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <span className="text-xs font-bold text-[#ff1d3d] uppercase">Navigation Drawer</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-neutral-400">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs border ${
                    activeTab === item.id
                      ? 'bg-[#ff1d3d] text-white border-red-500'
                      : 'bg-[#111111] text-neutral-300 border-neutral-800'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {item.badge && <span className="text-[10px] opacity-80">{item.badge}</span>}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
