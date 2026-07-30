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
  const [activeTab, setActiveTab] = useState<string>('explore');
  const [darkMode, setDarkMode] = useState<boolean>(true);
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
    <div className={`min-h-screen bg-[#050505] text-white font-sans antialiased selection:bg-red-600 selection:text-white relative overflow-x-hidden ${darkMode ? 'dark' : ''}`}>
      {/* Background Interactive Canvas */}
      <ParticleNetwork />

      {/* Top Navbar Header & Collapsible Sidebar System */}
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
          <ResumeEngine candidate={user} onUpdateProfile={handleUpdateProfile} />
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
            <div className="p-8 rounded-3xl bg-[#0a0a0a] border border-red-900/40 glass-panel-red text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-red-950/80 border border-red-800 flex items-center justify-center mx-auto text-red-500">
                <span className="text-2xl animate-bounce">🤖</span>
              </div>
              <h2 className="text-2xl font-black text-white font-mono">Gemini 3.6 Neural Career Assistant</h2>
              <p className="text-xs text-neutral-400 max-w-xl mx-auto font-sans">
                Interactive real-time career coach initialized. Asking intelligent interview questions, generating custom salary benchmarks, and providing vector strategy.
              </p>
              <button
                onClick={() => setCareerCoachOpen(true)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-xl shadow-red-900/40 hover:scale-105 transition-all"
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
            <ResumeEngine candidate={user} onUpdateProfile={handleUpdateProfile} />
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

      {/* Footer */}
      <footer className="border-t border-red-900/30 bg-[#050505] py-8 text-center text-xs text-neutral-400 font-mono relative z-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 AQENIX AI Job Matching Engine. All rights reserved.</p>
          <div className="flex items-center gap-4 text-neutral-400">
            <span className="hover:text-red-500 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-red-500 cursor-pointer transition-colors">Security & Compliance</span>
            <span className="hover:text-red-500 cursor-pointer transition-colors">API Documentation</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
