import React, { useState } from 'react';
import { UserRole, UserProfile, Job, Application } from './types';
import {
  INITIAL_USER,
  RECRUITER_USER,
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  RECOMMENDED_COURSES
} from './data/mockData';

import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { HeroLanding } from './components/HeroLanding';
import { JobBoard } from './components/JobBoard';
import { JobDetailModal } from './components/JobDetailModal';
import { ResumeEngine } from './components/ResumeEngine';
import { CandidateDashboard } from './components/CandidateDashboard';
import { RecruiterDashboard } from './components/RecruiterDashboard';
import { InterviewCoach } from './components/InterviewCoach';
import { InterviewCalendarView } from './components/InterviewCalendarView';
import { CareerCoachDrawer } from './components/CareerCoachDrawer';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { LoginPage } from './components/LoginPage';
import { ParticleNetwork } from './components/ParticleNetwork';

export default function App() {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [activeRole, setActiveRole] = useState<UserRole>('candidate');
  // Default to the new Public Frontend Homepage
  const [activeTab, setActiveTab] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('aqenix_theme');
      return saved !== null ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  React.useEffect(() => {
    try {
      localStorage.setItem('aqenix_theme', darkMode ? 'dark' : 'light');
    } catch {}
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);

  // Data Collections
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);

  // Modals & Drawers State
  const [selectedJobModal, setSelectedJobModal] = useState<Job | null>(null);
  const [careerCoachOpen, setCareerCoachOpen] = useState<boolean>(false);
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');

  const handleRoleChange = (newRole: UserRole) => {
    setActiveRole(newRole);
    if (newRole === 'recruiter' || newRole === 'hr_manager') {
      setUser(RECRUITER_USER);
      setActiveTab('recruiter');
    } else if (newRole === 'admin') {
      setActiveTab('admin');
    } else {
      setUser(INITIAL_USER);
      setActiveTab('explore');
    }
  };

  const handleUpdateProfile = (updated: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...updated }));
  };

  const handleAddJob = (newJob: Job) => {
    setJobs((prev) => [newJob, ...prev]);
  };

  const handleUpdateAppStatus = (appId: string, status: Application['status']) => {
    setApplications((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              status,
              timeline: [...app.timeline, { status, date: new Date().toISOString().split('T')[0], note: `Moved to ${status}` }],
            }
          : app
      )
    );
  };

  const handleApplySuccess = (job: Job, coverLetter?: string) => {
    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      companyLogo: job.companyLogo,
      candidateId: user.id,
      candidateName: user.name,
      candidateTitle: user.title,
      candidateAvatar: user.avatar,
      candidateEmail: user.email,
      resumeFileName: user.resumeFileName || 'Alex_Mercer_Resume.pdf',
      status: 'Applied',
      matchScore: job.matchScore || 94,
      coverLetter,
      appliedAt: new Date().toISOString().split('T')[0],
      timeline: [{ status: 'Applied', date: new Date().toISOString().split('T')[0], note: '1-Click Easy Apply submitted' }],
    };

    setApplications((prev) => [newApp, ...prev]);
  };

  return (
    <div className={`min-h-screen font-sans antialiased relative overflow-x-hidden transition-colors duration-300 ${
      darkMode
        ? 'dark bg-[#060814] text-white selection:bg-blue-600 selection:text-white'
        : 'light bg-[#F6F8FC] text-slate-900 selection:bg-blue-500 selection:text-white'
    }`}>
      {/* Background Interactive Ambient Canvas */}
      <ParticleNetwork />

      {/* When activeTab is 'home', show the New Public Frontend Homepage full-width with its own dedicated single navbar */}
      {activeTab === 'home' ? (
        <LandingPage
          user={user}
          onOpenAuth={() => setAuthModalOpen(true)}
          onNavigateTab={(tab) => setActiveTab(tab)}
          onSelectRole={handleRoleChange}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      ) : (
        <>
          {/* Top Navbar Header & Collapsible Navigation System for OS Dashboard */}
          <Navbar
            user={user}
            activeRole={activeRole}
            onRoleChange={handleRoleChange}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenAuth={() => setAuthModalOpen(true)}
            onOpenCareerCoach={() => setCareerCoachOpen(true)}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            isSidebarOpen={isSidebarOpen}
            setIsSidebarOpen={setIsSidebarOpen}
          />

          {/* Hero Landing Banner (Visible when exploring jobs or guest) */}
          {activeTab === 'explore' && (
            <div className={`transition-all duration-300 ${isSidebarOpen ? 'md:pl-64' : 'pl-0'}`}>
              <HeroLanding
                onSearch={(query) => {
                  setGlobalSearchQuery(query);
                  setActiveTab('explore');
                }}
                onNavigateTab={(tab) => setActiveTab(tab)}
              />
            </div>
          )}

          {/* Main Tab Views */}
          <main className={`transition-all duration-300 relative z-10 pb-12 ${isSidebarOpen ? 'md:pl-64' : 'pl-0'}`}>
            {activeTab === 'explore' && (
              <JobBoard
                jobs={jobs}
                onSelectJob={(job) => setSelectedJobModal(job)}
                onApplyEasy={(job) => setSelectedJobModal(job)}
                externalSearchQuery={globalSearchQuery}
              />
            )}

            {activeTab === 'saved_jobs' && (
              <JobBoard
                jobs={jobs.filter((j) => j.matchScore && j.matchScore >= 90)}
                onSelectJob={(job) => setSelectedJobModal(job)}
                onApplyEasy={(job) => setSelectedJobModal(job)}
                externalSearchQuery={globalSearchQuery}
              />
            )}

            {activeTab === 'resume' && (
              <ResumeEngine
                candidate={user}
                onUpdateProfile={handleUpdateProfile}
                jobs={jobs}
                onNavigateTab={(tab) => setActiveTab(tab)}
              />
            )}

            {(activeTab === 'dashboard' || activeTab === 'candidate_hud' || activeTab === 'neural_os' || activeTab === 'analytics' || activeTab === 'projects' || activeTab === 'learning') && (
              <CandidateDashboard
                candidate={user}
                applications={applications}
                jobs={jobs}
                courses={RECOMMENDED_COURSES}
                onSelectJob={(job) => setSelectedJobModal(job)}
                onNavigateTab={(tab) => setActiveTab(tab)}
              />
            )}

            {activeTab === 'interview' && <InterviewCoach candidate={user} />}

            {activeTab === 'calendar' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <InterviewCalendarView candidate={user} applications={applications} onNavigateTab={(tab) => setActiveTab(tab)} />
              </div>
            )}

            {activeTab === 'coach' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="p-8 rounded-3xl bg-[#090d24] border border-cyan-500/30 glass-panel-cyan text-center space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-blue-950/80 border border-cyan-500/40 flex items-center justify-center mx-auto text-cyan-400">
                    <span className="text-2xl animate-bounce">🤖</span>
                  </div>
                  <h2 className="text-2xl font-black text-white font-mono">Gemini 3.6 Neural Career Assistant</h2>
                  <p className="text-xs text-neutral-300 max-w-xl mx-auto font-sans">
                    Interactive real-time career coach initialized. Asking intelligent interview questions, generating custom salary benchmarks, and providing vector strategy.
                  </p>
                  <button
                    onClick={() => setCareerCoachOpen(true)}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-xs shadow-xl shadow-cyan-900/40 hover:scale-105 transition-all"
                  >
                    Launch AI Career Assistant Drawer
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <InterviewCalendarView candidate={user} applications={applications} onNavigateTab={(tab) => setActiveTab(tab)} />
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <ResumeEngine
                  candidate={user}
                  onUpdateProfile={handleUpdateProfile}
                  jobs={jobs}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                />
              </div>
            )}

            {activeTab === 'recruiter' && (
              <RecruiterDashboard
                applications={applications}
                jobs={jobs}
                onAddJob={handleAddJob}
                onUpdateAppStatus={handleUpdateAppStatus}
              />
            )}

            {activeTab === 'admin' && <AdminDashboard />}

            {activeTab === 'login' && (
              <LoginPage
                user={user}
                onLoginSuccess={handleUpdateProfile}
                onNavigateTab={(tab) => setActiveTab(tab)}
              />
            )}
          </main>

          {/* Footer inside app views */}
          <footer className={`border-t border-blue-900/30 bg-[#04060f] py-8 text-center text-xs text-neutral-400 font-mono relative z-10 transition-all duration-300 ${isSidebarOpen ? 'md:pl-64' : 'pl-0'}`}>
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p>© 2026 AQENIX AI Career Operating System. All rights reserved.</p>
              <div className="flex items-center gap-4 text-neutral-400">
                <span onClick={() => setActiveTab('home')} className="hover:text-cyan-400 cursor-pointer transition-colors">
                  Public Home
                </span>
                <span className="hover:text-cyan-400 cursor-pointer transition-colors">Privacy Policy</span>
                <span className="hover:text-cyan-400 cursor-pointer transition-colors">Security & Compliance</span>
                <span className="hover:text-cyan-400 cursor-pointer transition-colors">API Documentation</span>
              </div>
            </div>
          </footer>
        </>
      )}

      {/* Job Details Modal */}
      <JobDetailModal
        job={selectedJobModal}
        candidate={user}
        onClose={() => setSelectedJobModal(null)}
        onApplySuccess={handleApplySuccess}
      />

      {/* Floating Gemini Career Coach Drawer */}
      <CareerCoachDrawer isOpen={careerCoachOpen} onClose={() => setCareerCoachOpen(false)} />

      {/* Auth & Identity Modal */}
      <AuthModal
        isOpen={authModalOpen}
        user={user}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(updated) => handleUpdateProfile(updated)}
      />
    </div>
  );
}
