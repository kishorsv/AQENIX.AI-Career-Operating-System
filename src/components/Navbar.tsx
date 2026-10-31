import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserRole, UserProfile } from '../types';
import { AqenixLogo } from './AqenixLogo';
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
  Home,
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
  setIsSidebarOpen,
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

  // Check scroll positions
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
        behavior: 'smooth',
      });
      setTimeout(checkScroll, 300);
    }
  };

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
    { role: 'candidate', label: 'Candidate OS', icon: <User className="w-4 h-4 text-cyan-400" />, desc: 'AI Vector matching, ATS resume, Mock Interview' },
    { role: 'recruiter', label: 'Recruiter Hub', icon: <Building2 className="w-4 h-4 text-blue-400" />, desc: 'Shortlisting, candidate pipeline, AI job builder' },
    { role: 'hr_manager', label: 'HR Manager', icon: <Briefcase className="w-4 h-4 text-violet-400" />, desc: 'Talent analytics & hiring workflows' },
    { role: 'admin', label: 'Platform Admin', icon: <Shield className="w-4 h-4 text-amber-400" />, desc: 'Telemetry, API security logs, revenue analytics' },
    { role: 'guest', label: 'Guest Mode', icon: <Sparkles className="w-4 h-4 text-neutral-400" />, desc: 'Public platform overview' },
  ];

  return (
    <>
      {/* FULL WIDTH STICKY ENTERPRISE TOP HEADER */}
      <header className="sticky top-0 z-40 w-full h-[80px] bg-[#060814]/90 backdrop-blur-[20px] border-b border-blue-900/30 shadow-2xl transition-all font-sans px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* LEFT SECTION: Logo, Subtitle & Sidebar Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Collapsible Sidebar Toggle Button */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-xl bg-[#0b102b] hover:bg-[#111942] border border-blue-900/50 hover:border-cyan-500/60 text-neutral-300 hover:text-white transition-all shadow-md group relative"
            title={isSidebarOpen ? 'Collapse Navigation Sidebar' : 'Expand Navigation Sidebar'}
            aria-label="Toggle Navigation Sidebar"
          >
            {isSidebarOpen ? (
              <PanelLeftClose className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            ) : (
              <PanelLeftOpen className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            )}
          </button>

          {/* AQENIX.AI Logo */}
          <div
            onClick={() => setActiveTab('home')}
            className="cursor-pointer transition-transform hover:scale-105"
            title="Return to Public Homepage"
          >
            <AqenixLogo size="md" showText={true} showSubtitle={true} theme="dark" animated={true} />
          </div>

          {/* Home / Public Site Shortcut Button */}
          <button
            onClick={() => setActiveTab('home')}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              activeTab === 'home'
                ? 'bg-blue-600/30 text-cyan-300 border-cyan-500/50'
                : 'bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border-white/10'
            }`}
          >
            <Home className="w-3.5 h-3.5 text-cyan-400" />
            <span>Public Home</span>
          </button>
        </div>

        {/* CENTER SECTION: Global AI Search Bar */}
        <div className="hidden md:flex flex-1 max-w-lg mx-auto items-center">
          <div className="relative w-full group">
            <Search className="w-4 h-4 text-neutral-500 group-focus-within:text-cyan-400 absolute left-4 top-1/2 -translate-y-1/2 transition-colors" />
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
              className="w-full bg-[#090e26] border border-blue-900/40 focus:border-cyan-400/80 rounded-2xl pl-11 pr-20 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-cyan-500/40 transition-all shadow-inner font-sans"
            />
            <button
              onClick={onOpenCommandPalette}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-2 py-1 rounded-lg bg-[#0e163b] border border-blue-900/50 text-[10px] text-cyan-300 hover:text-white font-mono"
            >
              <Command className="w-3 h-3 text-cyan-400" />
              <span>⌘K</span>
            </button>
          </div>
        </div>

        {/* RIGHT SECTION: Actions (AI Coach, Messages, Notifications, Theme, Profile Dropdown) */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* AI Status Badge */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#090e26] border border-blue-900/40 text-neutral-300 font-mono text-[11px]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-[10px] font-bold text-neutral-300">GEMINI 3.6</span>
            <span className="text-neutral-600">|</span>
            <span className="text-[10px] text-emerald-400 font-bold">14ms</span>
          </div>

          {/* AI Career Coach Launcher */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenCareerCoach}
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-900/60 via-[#0e1538] to-violet-900/60 text-cyan-300 border border-blue-700/50 hover:border-cyan-400 shadow-lg shadow-blue-950/40 transition-all font-mono"
          >
            <Bot className="w-4 h-4 text-cyan-400" />
            <span>AI Coach</span>
          </motion.button>

          {/* Messages Center Button */}
          <button
            onClick={() => {
              setActiveTab('messages');
              setMessagesOpen(!messagesOpen);
            }}
            className="relative p-2 rounded-xl bg-[#090e26] hover:bg-[#111942] border border-blue-900/40 text-neutral-300 hover:text-white transition-all"
            aria-label="Messages"
            title="Messages & Mentors"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400" />
          </button>

          {/* Notifications Center */}
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-xl bg-[#090e26] hover:bg-[#111942] border border-blue-900/40 text-neutral-300 hover:text-white transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-violet-400" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-3 w-80 rounded-2xl bg-[#080d26] border border-blue-900/60 shadow-2xl p-4 z-50 font-mono">
                <div className="flex items-center justify-between pb-3 border-b border-blue-900/40">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-cyan-400" /> Notifications
                  </span>
                  <span
                    onClick={() => setNotificationsOpen(false)}
                    className="text-[10px] text-cyan-400 cursor-pointer hover:underline"
                  >
                    Dismiss
                  </span>
                </div>
                <div className="space-y-2 mt-3 max-h-64 overflow-y-auto pr-1">
                  <div className="p-2.5 rounded-xl bg-[#050819] border border-blue-900/40 text-xs">
                    <p className="text-white font-bold">Mock Interview Ready</p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">STAR Framework scoring updated • 9.4/10</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#050819] border border-blue-900/40 text-xs">
                    <p className="text-white font-bold">96% Semantic Match Found</p>
                    <p className="text-[11px] text-neutral-400 mt-0.5">Staff Distributed Systems Architect</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-[#090e26] hover:bg-[#111942] border border-blue-900/40 text-neutral-300 hover:text-white transition-all"
            aria-label="Toggle Theme Mode"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* Role Switcher */}
          <div className="relative hidden lg:block">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#090e26] hover:bg-[#111942] border border-blue-900/40 transition-all font-mono text-xs"
            >
              <div className="w-5 h-5 rounded-lg bg-black/40 flex items-center justify-center shrink-0">
                {rolesList.find((r) => r.role === activeRole)?.icon}
              </div>
              <span className="font-bold text-white leading-none">
                {rolesList.find((r) => r.role === activeRole)?.label}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
            </button>

            {roleMenuOpen && (
              <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-[#080d26] border border-blue-900/60 shadow-2xl p-2 z-50 font-mono">
                <div className="px-3 py-2 border-b border-blue-900/30">
                  <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Switch Environment</p>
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
                        activeRole === r.role ? 'bg-blue-950/80 border border-cyan-500/40' : 'hover:bg-white/5'
                      }`}
                    >
                      <div className="mt-0.5">{r.icon}</div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white">{r.label}</span>
                          {activeRole === r.role && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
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
              className="flex items-center gap-2 p-1 rounded-xl bg-[#090e26] border border-blue-900/40 hover:border-cyan-500/50 transition-all"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-lg object-cover border border-cyan-500/40"
              />
              <span className="text-xs font-bold text-white pr-2 hidden md:inline font-mono">
                {user.name.split(' ')[0]}
              </span>
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-3 w-60 rounded-2xl bg-[#080d26] border border-blue-900/60 shadow-2xl p-3 z-50 font-mono space-y-2">
                <div className="flex items-center gap-3 p-2 border-b border-blue-900/40 pb-3">
                  <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-xl object-cover border border-cyan-500" />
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
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <User className="w-4 h-4 text-cyan-400" />
                    <span>Candidate Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('resume');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-emerald-400" />
                    <span>My ATS Resume</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('saved_jobs');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Star className="w-4 h-4 text-amber-400" />
                    <span>Saved Jobs</span>
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('settings');
                      setProfileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Settings className="w-4 h-4 text-blue-400" />
                    <span>Settings & Security</span>
                  </button>
                  <div className="border-t border-blue-900/40 pt-1">
                    <button
                      onClick={() => {
                        onOpenAuth();
                        setProfileMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 p-2 rounded-xl text-cyan-300 hover:bg-cyan-950/40 transition-colors font-bold"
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
            className="p-2 md:hidden rounded-xl bg-[#090e26] text-neutral-300 hover:text-white border border-blue-900/40"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* HORIZONTAL SCROLLING ACTIVE TABS DOCK (When In App / Dashboard Tabs) */}
      {activeTab !== 'home' && (
        <div className="relative w-full bg-[#060814]/95 border-b border-blue-900/30 px-4 sm:px-6 py-2 backdrop-blur-md z-30 font-mono text-xs flex items-center gap-2">
          {canScrollLeft && (
            <button
              onClick={() => handleScroll('left')}
              className="p-1 rounded-xl bg-[#0b102b] hover:bg-[#111942] border border-blue-900/40 text-neutral-300 hover:text-white shrink-0 z-10 shadow-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}

          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#060814] to-transparent z-10" />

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
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-cyan-400 shadow-md shadow-cyan-900/40'
                      : 'bg-[#090e26] text-neutral-400 border-blue-900/30 hover:text-white hover:border-blue-700/60'
                  }`}
                >
                  <span className={isActive ? 'text-white' : 'text-neutral-400'}>{item.icon}</span>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-extrabold ${
                        isActive ? 'bg-black/40 text-white' : 'bg-blue-950 text-cyan-300 border border-blue-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#060814] to-transparent z-10" />

          {canScrollRight && (
            <button
              onClick={() => handleScroll('right')}
              className="p-1 rounded-xl bg-[#0b102b] hover:bg-[#111942] border border-blue-900/40 text-neutral-300 hover:text-white shrink-0 z-10 shadow-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* COLLAPSIBLE ANIMATED LEFT SIDEBAR (Only visible when inside OS/app tabs, not on landing page) */}
      <AnimatePresence>
        {isSidebarOpen && activeTab !== 'home' && (
          <motion.aside
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-[125px] left-0 bottom-0 w-64 bg-[#060814]/98 border-r border-blue-900/30 backdrop-blur-2xl z-30 flex flex-col justify-between p-4 font-mono shadow-2xl overflow-y-auto"
          >
            {/* Sidebar Categories & Navigation Links */}
            <div className="space-y-6">
              {(() => {
                const renderSidebarButton = (item: NavItem) => {
                  const isActive = activeTab === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      whileHover={{ x: 5, scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      className={`group relative w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all border ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.35)]'
                          : 'bg-[#090e26]/80 text-neutral-400 border-blue-950 hover:border-cyan-500/50 hover:bg-[#0e163b] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-white' : 'text-neutral-400 group-hover:text-cyan-400'}`}>
                          {item.icon}
                        </span>
                        <span className="tracking-wide">{item.label}</span>
                      </div>

                      {item.badge && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-extrabold ${
                            isActive
                              ? 'bg-black/40 text-white'
                              : 'bg-blue-950 text-cyan-300 border border-blue-800'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </motion.button>
                  );
                };

                return (
                  <>
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-3 block">
                        Core OS Modules
                      </span>
                      {navItems.filter((i) => i.category === 'core').map(renderSidebarButton)}
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-3 block">
                        Interviews & Coaching
                      </span>
                      {navItems.filter((i) => i.category === 'interviews').map(renderSidebarButton)}
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest px-3 block">
                        Analytics & Workspace
                      </span>
                      {navItems.filter((i) => i.category === 'analytics').map(renderSidebarButton)}
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Sidebar Bottom Status Card */}
            <div className="p-3.5 rounded-2xl bg-[#090e26] border border-blue-900/40 space-y-2 mt-6">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-neutral-400 font-bold uppercase">System Health</span>
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </div>
              <p className="text-[11px] text-neutral-300 font-sans">
                Neural Vector Match Engine running at <strong className="text-cyan-400">99.8% precision</strong>.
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
            className="fixed inset-0 top-[80px] z-50 bg-[#060814]/98 backdrop-blur-xl p-6 font-mono space-y-4 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-blue-900/40 pb-3">
              <span className="text-xs font-bold text-cyan-400 uppercase">Navigation Drawer</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-neutral-400">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => {
                  setActiveTab('home');
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs bg-blue-600 text-white"
              >
                <div className="flex items-center gap-3">
                  <Home className="w-4 h-4" />
                  <span>Public Homepage</span>
                </div>
              </button>

              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between p-3.5 rounded-2xl font-bold text-xs border ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-cyan-400'
                      : 'bg-[#090e26] text-neutral-300 border-blue-900/40'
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
