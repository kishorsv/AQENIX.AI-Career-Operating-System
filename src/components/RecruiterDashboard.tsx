import React, { useState } from 'react';
import { Application, Job } from '../types';
import {
  Users,
  Briefcase,
  Sparkles,
  Plus,
  Send,
  Brain,
  MessageSquare,
  X,
  Zap,
  CheckCircle2
} from 'lucide-react';

interface RecruiterDashboardProps {
  applications: Application[];
  jobs: Job[];
  onAddJob: (newJob: Job) => void;
  onUpdateAppStatus: (appId: string, status: Application['status']) => void;
}

export const RecruiterDashboard: React.FC<RecruiterDashboardProps> = ({
  applications,
  jobs,
  onAddJob,
  onUpdateAppStatus,
}) => {
  const [activeTab, setActiveTab] = useState<'pipeline' | 'post_job' | 'candidates'>('pipeline');
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [messagingApp, setMessagingApp] = useState<Application | null>(null);
  const [messageText, setMessageText] = useState('');

  // Job Posting State
  const [newTitle, setNewTitle] = useState('');
  const [newCompany, setNewCompany] = useState('Vertex AI Labs');
  const [newLocation, setNewLocation] = useState('San Francisco, CA');
  const [newRemoteType, setNewRemoteType] = useState<'Remote' | 'Hybrid' | 'Onsite'>('Hybrid');
  const [newSalaryMin, setNewSalaryMin] = useState(180000);
  const [newSalaryMax, setNewSalaryMax] = useState(230000);
  const [newTechStack, setNewTechStack] = useState('Python, TypeScript, React, PyTorch, Vector DB');
  const [newDescription, setNewDescription] = useState('');
  const [isGeneratingJobDesc, setIsGeneratingJobDesc] = useState(false);

  const filteredApps = selectedJobId === 'all' ? applications : applications.filter((a) => a.jobId === selectedJobId);

  const handleGenerateJobDesc = async () => {
    if (!newTitle) return;
    setIsGeneratingJobDesc(true);
    setTimeout(() => {
      setNewDescription(
        `We are seeking a visionary ${newTitle} to join our high-impact engineering team at ${newCompany}. You will architect core AI systems, scale low-latency full-stack applications, and collaborate with machine learning scientists.`
      );
      setIsGeneratingJobDesc(false);
    }, 1000);
  };

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    const created: Job = {
      id: `job-${Date.now()}`,
      title: newTitle || 'Senior AI Engineer',
      company: newCompany,
      companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=120',
      companySize: '250-500 employees',
      industry: 'Artificial Intelligence',
      location: newLocation,
      remoteType: newRemoteType,
      salaryMin: newSalaryMin,
      salaryMax: newSalaryMax,
      currency: 'USD',
      experienceLevel: 'Senior Level',
      techStack: newTechStack.split(',').map((s) => s.trim()),
      description: newDescription || 'Building next-gen AI systems.',
      responsibilities: ['Architect scalable services', 'Drive vector search optimization', 'Mentor junior developers'],
      requirements: ['4+ years full stack experience', 'Strong proficiency in TypeScript and Python'],
      benefits: ['Competitive salary', 'Full healthcare', 'Flexible remote setup'],
      postedDate: 'Just now',
      easyApply: true,
      applicantsCount: 0,
      matchScore: 95,
      interviewDifficulty: 'Challenging',
    };
    onAddJob(created);
    setActiveTab('pipeline');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-[#050505]">
      {/* Recruiter Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#111111] p-5 rounded-2xl border border-red-900/30 glass-panel-red shadow-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-red-500 animate-pulse" />
            <span>Recruiter Candidate Sourcing & Pipeline</span>
          </h1>
          <p className="text-xs text-neutral-400 mt-1 font-mono">
            AI candidate vector ranking, pipeline stage management, and job requisition builder.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-black p-1 rounded-xl border border-neutral-800">
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'pipeline'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Candidate Pipeline
          </button>
          <button
            onClick={() => setActiveTab('post_job')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'post_job'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post Requisition</span>
          </button>
        </div>
      </div>

      {activeTab === 'pipeline' && (
        <div className="space-y-6">
          {/* Job Selection Filter */}
          <div className="flex items-center gap-3 bg-[#111111] p-3.5 rounded-2xl border border-red-900/30 glass-panel-red font-mono">
            <span className="text-xs font-bold text-neutral-400 uppercase">Filter Position:</span>
            <select
              value={selectedJobId}
              onChange={(e) => setSelectedJobId(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500"
            >
              <option value="all">All Requisitions ({jobs.length})</option>
              {jobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({j.company})
                </option>
              ))}
            </select>
          </div>

          {/* Kanban Board Stages */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {['Applied', 'Screening', 'Interview', 'Offer'].map((stage) => {
              const stageApps = filteredApps.filter((a) => a.status === stage);
              return (
                <div key={stage} className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-red-900/30 font-mono">
                    <span className="text-xs font-bold text-white uppercase">{stage}</span>
                    <span className="px-2 py-0.5 rounded-full bg-black text-[10px] text-red-400 border border-neutral-800">
                      {stageApps.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {stageApps.map((app) => (
                      <div key={app.id} className="p-3.5 rounded-xl bg-black border border-neutral-800 space-y-2">
                        <div className="flex items-start justify-between">
                          <h4 className="text-xs font-extrabold text-white">{app.candidateName}</h4>
                          <span className="px-2 py-0.5 rounded bg-red-950 text-red-400 text-[10px] font-bold font-mono">
                            {app.matchScore}% Vector
                          </span>
                        </div>

                        <p className="text-[11px] text-neutral-400">{app.jobTitle}</p>

                        <div className="pt-2 flex items-center justify-between border-t border-neutral-900">
                          <button
                            onClick={() => setMessagingApp(app)}
                            className="text-[11px] font-bold text-red-400 hover:underline flex items-center gap-1 font-mono"
                          >
                            <MessageSquare className="w-3 h-3" /> Outreach
                          </button>

                          <select
                            value={app.status}
                            onChange={(e) => onUpdateAppStatus(app.id, e.target.value as Application['status'])}
                            className="p-1 rounded bg-[#111111] text-[10px] text-neutral-300 border border-neutral-800 focus:outline-none font-mono"
                          >
                            <option value="Applied">Applied</option>
                            <option value="Screening">Screening</option>
                            <option value="Interview">Interview</option>
                            <option value="Offer">Offer</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'post_job' && (
        <form onSubmit={handleCreateJob} className="p-6 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red space-y-5">
          <h2 className="text-base font-extrabold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-red-500" />
            <span>Publish AI Job Requisition</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-neutral-300 font-mono">Job Title</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Lead AI Infrastructure Engineer"
                className="w-full p-2.5 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-neutral-300 font-mono">Company Name</label>
              <input
                type="text"
                value={newCompany}
                onChange={(e) => setNewCompany(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
            <div>
              <label className="text-xs font-bold text-neutral-300">Location</label>
              <input
                type="text"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-neutral-300">Work Mode</label>
              <select
                value={newRemoteType}
                onChange={(e) => setNewRemoteType(e.target.value as any)}
                className="w-full p-2.5 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-neutral-300">Target Tech Stack</label>
              <input
                type="text"
                value={newTechStack}
                onChange={(e) => setNewTechStack(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-neutral-300 font-mono">Job Description</label>
              <button
                type="button"
                onClick={handleGenerateJobDesc}
                disabled={isGeneratingJobDesc}
                className="text-xs font-bold text-red-400 hover:underline flex items-center gap-1 font-mono"
              >
                <Brain className="w-3.5 h-3.5 text-red-500" />
                <span>{isGeneratingJobDesc ? 'Generating...' : 'Auto-Author with Gemini'}</span>
              </button>
            </div>
            <textarea
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={6}
              className="w-full p-3 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
              placeholder="Describe the job duties and qualifications..."
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-600/30"
          >
            Publish Job Requisition
          </button>
        </form>
      )}

      {/* Outreach Drawer Modal */}
      {messagingApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
          <div className="w-full max-w-lg bg-[#111111] border border-red-900/40 rounded-2xl p-6 glass-panel-red space-y-4">
            <div className="flex items-center justify-between border-b border-red-900/30 pb-3">
              <h3 className="text-sm font-extrabold text-white">Direct Outreach to {messagingApp.candidateName}</h3>
              <button onClick={() => setMessagingApp(null)} className="text-neutral-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={5}
              placeholder={`Hi ${messagingApp.candidateName}, we loved your profile for ${messagingApp.jobTitle}. Let's schedule an initial interview!`}
              className="w-full p-3 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
            />

            <button
              onClick={() => {
                alert(`Outreach message sent to ${messagingApp.candidateName}!`);
                setMessagingApp(null);
                setMessageText('');
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Send Outreach Message
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
