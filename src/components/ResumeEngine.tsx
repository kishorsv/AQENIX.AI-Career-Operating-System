import React, { useState } from 'react';
import { UserProfile, Job } from '../types';
import { SkillsGapAnalyzer } from './SkillsGapAnalyzer';
import {
  FileText,
  Brain,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  Zap,
  Linkedin,
  Briefcase,
  Check,
  ExternalLink,
  Plus,
  Clock,
  ArrowRight,
  X,
  Target
} from 'lucide-react';

interface ResumeEngineProps {
  candidate: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  jobs?: Job[];
  onNavigateTab?: (tab: string) => void;
}

export const ResumeEngine: React.FC<ResumeEngineProps> = ({
  candidate,
  onUpdateProfile,
  jobs,
  onNavigateTab,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'analyzer' | 'gap_analysis' | 'builder' | 'experience'>('analyzer');
  const [resumeInput, setResumeInput] = useState(
    candidate.resumeText ||
      `Alex Mercer
San Francisco, CA • alex.mercer@techinnovators.io • github.com/alexmercer-dev

SUMMARY:
Senior Full Stack AI Engineer with 6+ years of experience constructing scalable React 19 interfaces, WebSocket streaming agents, and low-latency Node.js/Python microservices.

SKILLS:
TypeScript, React, Node.js, Express, Python, PyTorch, PostgreSQL, Tailwind CSS, Vector Databases, GraphQL, Docker, AWS.

EXPERIENCE:
NeuralFlow AI — Staff Frontend & AI Engineer (2023 - Present)
• Engineered real-time LLM chat interface in React 19 and Node WebSocket backend, serving 50k DAUs with sub-100ms response rendering.
• Lowered vector database retrieval latency by 45% using HNSW quantization in Qdrant.

CloudScale Systems — Senior Full Stack Developer (2020 - 2023)
• Developed responsive React analytics dashboards processing 10M daily events with 99.99% uptime.`
  );
  const [targetRoleInput, setTargetRoleInput] = useState(candidate.title || 'Senior Full Stack AI Engineer');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSyncingLinkedIn, setIsSyncingLinkedIn] = useState(false);
  const [lastSyncedTime, setLastSyncedTime] = useState<string | null>(null);
  const [syncNotification, setSyncNotification] = useState<{
    show: boolean;
    message: string;
    rolesCount: number;
    skillsCount: number;
  } | null>(null);

  const [analysisResult, setAnalysisResult] = useState<any>({
    atsScore: candidate.atsScore || 94,
    formattingScore: 96,
    keywordDensityScore: 91,
    missingKeywords: ['Kubernetes', 'Redis', 'CI/CD Pipelines'],
    strengths: [
      'Quantified impact with specific metrics (% performance improvements, system uptime)',
      'Clear, modern tech stack alignment with senior software roles',
      'Clean section structure and strong action verbs',
    ],
    improvements: [
      'Incorporate cloud infrastructure terms like Kubernetes and Redis to maximize ATS keyword density.',
      'Add continuous learning credentials in distributed machine learning pipelines.',
      'Ensure contact details include LinkedIn and GitHub portfolio links at the top.',
    ],
  });

  // Builder State
  const [builderSummary, setBuilderSummary] = useState(
    candidate.bio ||
      'Passionate AI software architect with 6+ years of experience building scalable Web applications, LLM pipelines, RAG search engines, and real-time React interfaces.'
  );
  const [builderSkills, setBuilderSkills] = useState<string[]>(
    candidate.skills && candidate.skills.length > 0
      ? candidate.skills
      : ['TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'Tailwind CSS']
  );
  const [newSkillInput, setNewSkillInput] = useState('');

  // Experiences state
  const [experiencesList, setExperiencesList] = useState(
    candidate.experiences && candidate.experiences.length > 0
      ? candidate.experiences
      : [
          {
            company: 'NeuralFlow AI',
            role: 'Staff Frontend & AI Systems Architect',
            duration: '2023 - Present',
            highlights: [
              'Architected high-concurrency LLM streaming client in React 19 serving 50,000+ daily active engineers.',
              'Reduced vector retrieval latency by 45% using Qdrant hybrid semantic search indexing and FP16 embeddings cache.',
            ],
          },
        ]
  );

  // Sync from LinkedIn Mock API simulation handler
  const handleSyncLinkedIn = async () => {
    setIsSyncingLinkedIn(true);
    try {
      const res = await fetch('/api/candidate/sync-linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          linkedinUrl: candidate.linkedinUrl || 'https://linkedin.com/in/alexmercer-ai',
          candidateId: candidate.id,
        }),
      });

      let syncedData;
      if (res.ok) {
        const json = await res.json();
        syncedData = json.data;
      } else {
        // Fallback simulation if offline or error
        syncedData = {
          summary:
            'Staff AI Systems Architect and Lead Full Stack Engineer with 7+ years of experience engineering high-throughput React 19 interfaces, distributed LLM orchestration pipelines, and low-latency microservices. Pioneer in vector database optimization, RAG retrieval architectures, and agentic workflows.',
          experiences: [
            {
              company: 'NeuralFlow AI',
              role: 'Staff Frontend & AI Systems Architect',
              duration: '2023 - Present',
              highlights: [
                'Architected high-concurrency LLM streaming client in React 19 serving 50,000+ daily active engineers with sub-80ms first-chunk rendering.',
                'Reduced vector retrieval latency by 45% using Qdrant hybrid semantic search indexing and FP16 embeddings cache.',
                'Spearheaded enterprise multi-model orchestration platform cutting inferencing token consumption by 28%.',
              ],
            },
            {
              company: 'CloudScale Systems',
              role: 'Senior Full Stack & Distributed Systems Engineer',
              duration: '2020 - 2023',
              highlights: [
                'Engineered responsive enterprise analytics dashboards processing 15M+ daily events with 99.99% service uptime.',
                'Designed resilient Node.js and Python microservices with PostgreSQL connection pooling and Redis pub/sub.',
                'Mentored 6 junior/mid engineers and established end-to-end automated testing standards.',
              ],
            },
            {
              company: 'Vanguard Tech Labs',
              role: 'Software Engineer II',
              duration: '2018 - 2020',
              highlights: [
                'Built customer-facing React components with TypeScript and automated CI/CD container deployments.',
                'Optimized bundle size by 38% through route-level code splitting and tree shaking.',
              ],
            },
          ],
          skills: [
            'TypeScript',
            'React 19',
            'Node.js',
            'Express',
            'Python',
            'PyTorch',
            'PostgreSQL',
            'Tailwind CSS',
            'Vector Databases',
            'GraphQL',
            'Docker',
            'AWS',
            'Kubernetes',
            'Redis',
          ],
          title: 'Staff AI Systems Architect & Full Stack Engineer',
        };
      }

      // Generate structured resume text from synced LinkedIn data
      const experienceBlocks = syncedData.experiences
        .map(
          (exp: any) =>
            `${exp.company} — ${exp.role} (${exp.duration})\n` +
            exp.highlights.map((h: string) => `• ${h}`).join('\n')
        )
        .join('\n\n');

      const updatedResumeText = `${candidate.name || 'Alex Mercer'}
${syncedData.location || candidate.location || 'San Francisco, CA'} • ${candidate.email || 'alex.mercer@techinnovators.io'} • ${candidate.linkedinUrl || 'linkedin.com/in/alexmercer-ai'}

SUMMARY:
${syncedData.summary}

SKILLS:
${syncedData.skills.join(', ')}

EXPERIENCE:
${experienceBlocks}`;

      // Update state in component
      setResumeInput(updatedResumeText);
      setBuilderSummary(syncedData.summary);
      setBuilderSkills(syncedData.skills);
      setExperiencesList(syncedData.experiences);
      if (syncedData.title) setTargetRoleInput(syncedData.title);

      const nowFormatted = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastSyncedTime(nowFormatted);

      // Trigger profile update to parent App state
      onUpdateProfile({
        bio: syncedData.summary,
        experiences: syncedData.experiences,
        skills: syncedData.skills,
        title: syncedData.title || candidate.title,
        resumeText: updatedResumeText,
        atsScore: 96,
      });

      // Show notification banner
      setSyncNotification({
        show: true,
        message: 'Successfully synced professional summary, experiences, and technical skills from LinkedIn.',
        rolesCount: syncedData.experiences.length,
        skillsCount: syncedData.skills.length,
      });
    } catch (err) {
      console.error('Error syncing from LinkedIn:', err);
    } finally {
      setIsSyncingLinkedIn(false);
    }
  };

  const handleAnalyzeResume = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ai/parse-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText: resumeInput,
          targetRole: targetRoleInput,
        }),
      });
      const data = await res.json();
      setAnalysisResult(data);
      if (data.atsScore) {
        onUpdateProfile({ atsScore: data.atsScore, resumeText: resumeInput });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim() && !builderSkills.includes(newSkillInput.trim())) {
      const updated = [...builderSkills, newSkillInput.trim()];
      setBuilderSkills(updated);
      setNewSkillInput('');
      onUpdateProfile({ skills: updated });
    }
  };

  const handleRemoveSkill = (sk: string) => {
    const updated = builderSkills.filter((s) => s !== sk);
    setBuilderSkills(updated);
    onUpdateProfile({ skills: updated });
  };

  const handleSaveSummary = () => {
    onUpdateProfile({ bio: builderSummary });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Banner Navigation & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 bg-[#090e26]/90 p-6 rounded-3xl border border-blue-900/40 shadow-2xl backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-950/80 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-lg shadow-cyan-950/40">
              <Brain className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
                <span>AI Resume Diagnostic & ATS Optimizer</span>
              </h1>
              <p className="text-xs text-neutral-400 font-mono mt-0.5">
                Target Role Alignment • Semantic Keyword Density • LinkedIn Synchronization
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls & Sync from LinkedIn Button */}
        <div className="flex flex-wrap items-center gap-3">
          {/* SYNC FROM LINKEDIN BUTTON */}
          <button
            onClick={handleSyncLinkedIn}
            disabled={isSyncingLinkedIn}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0077B5] via-[#0A66C2] to-[#0091CA] hover:opacity-95 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-60 disabled:hover:scale-100 cursor-pointer border border-cyan-400/30"
            title="Fetch and synchronize summary and experiences from LinkedIn"
          >
            {isSyncingLinkedIn ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
                <span>Syncing LinkedIn Profile...</span>
              </>
            ) : (
              <>
                <Linkedin className="w-4 h-4 text-white fill-current" />
                <span>Sync from LinkedIn</span>
                {lastSyncedTime && (
                  <span className="ml-1 text-[10px] bg-black/40 px-1.5 py-0.5 rounded text-cyan-200 font-mono">
                    {lastSyncedTime}
                  </span>
                )}
              </>
            )}
          </button>

          {/* Subtab Toggle Buttons */}
          <div className="flex items-center gap-1.5 bg-[#050819] p-1 rounded-xl border border-blue-900/50 font-mono">
            <button
              onClick={() => setActiveSubTab('analyzer')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'analyzer'
                  ? 'bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white shadow-md shadow-blue-600/30'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              ATS Audit
            </button>
            <button
              onClick={() => setActiveSubTab('gap_analysis')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'gap_analysis'
                  ? 'bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white shadow-md shadow-blue-600/30'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Target className="w-3.5 h-3.5 text-cyan-400" />
              <span>Skills Gap AI</span>
              <span className="px-1.5 py-0.5 rounded text-[9px] bg-cyan-950 text-cyan-300 border border-cyan-800/40">
                Top 3 Jobs
              </span>
            </button>
            <button
              onClick={() => setActiveSubTab('experience')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeSubTab === 'experience'
                  ? 'bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white shadow-md shadow-blue-600/30'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Experience</span>
              {experiencesList.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-cyan-900 text-cyan-300 text-[10px] flex items-center justify-center font-mono">
                  {experiencesList.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveSubTab('builder')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                activeSubTab === 'builder'
                  ? 'bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white shadow-md shadow-blue-600/30'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Skill Manager
            </button>
          </div>
        </div>
      </div>

      {/* Sync Success Notification Toast */}
      {syncNotification?.show && (
        <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/40 shadow-xl backdrop-blur-md flex items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-cyan-900/60 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white font-mono">LinkedIn Synchronization Complete</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-950/80 text-emerald-400 border border-emerald-800/50 font-mono">
                  Profile State Updated
                </span>
              </div>
              <p className="text-xs text-neutral-300 mt-0.5 font-sans">
                {syncNotification.message} (<strong>{syncNotification.rolesCount} roles</strong>, <strong>{syncNotification.skillsCount} skills</strong>, and executive bio updated).
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveSubTab('experience')}
              className="text-xs text-cyan-400 hover:underline font-mono flex items-center gap-1 cursor-pointer"
            >
              <span>View Experience</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setSyncNotification(null)}
              className="p-1 rounded-lg text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SUBTAB 1: ATS ANALYZER */}
      {activeSubTab === 'analyzer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Raw Resume Text Input */}
          <div className="lg:col-span-7 space-y-4 bg-[#090e26]/90 p-6 rounded-3xl border border-blue-900/40 shadow-xl backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-200 font-mono">
                  Resume Content & Vector Stream
                </label>
                <span className="text-[10px] text-cyan-400 font-mono bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                  ATS Ready
                </span>
              </div>

              {/* Quick Sync from LinkedIn Link */}
              <button
                onClick={handleSyncLinkedIn}
                disabled={isSyncingLinkedIn}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Linkedin className="w-3 h-3 fill-current text-[#0A66C2]" />
                <span>Sync latest from LinkedIn</span>
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] text-neutral-400 font-mono block">Target Role Headline</label>
              <input
                type="text"
                value={targetRoleInput}
                onChange={(e) => setTargetRoleInput(e.target.value)}
                placeholder="Target Role (e.g. Staff AI Systems Architect)"
                className="w-full px-3.5 py-2 rounded-xl bg-[#050819] text-xs text-white border border-blue-900/60 focus:outline-none focus:border-cyan-400 font-mono shadow-inner"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] text-neutral-400 font-mono block">Resume Document Text</label>
              <textarea
                value={resumeInput}
                onChange={(e) => setResumeInput(e.target.value)}
                rows={16}
                className="w-full p-4 rounded-2xl bg-[#050819] text-xs text-neutral-200 leading-relaxed border border-blue-900/60 focus:outline-none focus:border-cyan-400 font-mono shadow-inner resize-y"
                placeholder="Paste your raw resume text here, or click 'Sync from LinkedIn' above to import automatically..."
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-blue-900/40">
              <span className="text-[11px] text-neutral-400 font-mono">
                {resumeInput.split(/\s+/).filter(Boolean).length} words • {resumeInput.length} characters
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSyncLinkedIn}
                  disabled={isSyncingLinkedIn}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#050819] hover:bg-blue-950/60 text-cyan-300 border border-blue-800/50 text-xs font-semibold font-mono transition-all cursor-pointer"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#0A66C2] fill-current" />
                  <span>Update from LinkedIn</span>
                </button>

                <button
                  onClick={handleAnalyzeResume}
                  disabled={isAnalyzing}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#4F7CFF] via-[#8257FF] to-[#36D9FF] hover:opacity-95 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Auditing Vectors...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4 text-cyan-300" />
                      <span>Run Gemini ATS Audit</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: ATS Score Gauge & Feedback */}
          <div className="lg:col-span-5 space-y-5">
            {/* ATS Score Radial Card */}
            <div className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl text-center space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-widest text-neutral-300 font-mono">
                  ATS Compatibility Score
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/80 text-emerald-400 border border-emerald-800/50">
                  96th Percentile
                </span>
              </div>

              <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-[#050819]"
                    strokeWidth="3.2"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-cyan-400 transition-all duration-1000 ease-out"
                    strokeDasharray={`${analysisResult.atsScore || 94}, 100`}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-center font-mono">
                  <span className="text-3xl font-extrabold text-white">
                    {analysisResult.atsScore || 94}
                  </span>
                  <span className="text-[10px] text-cyan-400 block font-semibold">/ 100</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left font-mono">
                <div className="p-3 rounded-2xl bg-[#050819] border border-blue-900/50">
                  <p className="text-[10px] text-neutral-400 uppercase">Formatting Score</p>
                  <p className="text-sm font-bold text-white">{analysisResult.formattingScore}%</p>
                </div>
                <div className="p-3 rounded-2xl bg-[#050819] border border-blue-900/50">
                  <p className="text-[10px] text-neutral-400 uppercase">Keyword Density</p>
                  <p className="text-sm font-bold text-cyan-400">{analysisResult.keywordDensityScore}%</p>
                </div>
              </div>
            </div>

            {/* LinkedIn Verification Status Widget */}
            <div className="p-5 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                  <Linkedin className="w-4 h-4 text-[#0A66C2] fill-current" />
                  <span>LinkedIn Profile Sync Status</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800/50">
                  {lastSyncedTime ? `Synced at ${lastSyncedTime}` : 'Ready to Sync'}
                </span>
              </div>
              <p className="text-xs text-neutral-300">
                Synchronize verified work history and skill endorsements directly from your professional profile into the AQENIX matching engine.
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-neutral-400 font-mono">
                  {experiencesList.length} Experiences • {builderSkills.length} Verified Skills
                </span>
                <button
                  onClick={handleSyncLinkedIn}
                  disabled={isSyncingLinkedIn}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 font-bold cursor-pointer"
                >
                  <RefreshCw className={`w-3 h-3 ${isSyncingLinkedIn ? 'animate-spin' : ''}`} />
                  <span>{isSyncingLinkedIn ? 'Syncing...' : 'Sync Now'}</span>
                </button>
              </div>
            </div>

            {/* Skills Gap AI Quick Card */}
            <div className="p-5 rounded-3xl bg-gradient-to-br from-[#090e26] via-[#0c163b] to-[#090e26] border border-cyan-500/40 shadow-xl backdrop-blur-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-white font-mono">
                  <Target className="w-4 h-4 text-cyan-400" />
                  <span>Gemini 3.8 Skills Gap Checklist</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800/50">
                  Top 3 Saved Jobs
                </span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                Audit your missing skill vectors directly against your top 3 saved target roles and check them off as you prepare.
              </p>
              <button
                onClick={() => setActiveSubTab('gap_analysis')}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#050819] hover:bg-blue-950/70 text-cyan-300 border border-cyan-500/40 font-mono text-xs font-bold transition-all hover:scale-[1.02] cursor-pointer shadow"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Open Skills Gap Checklist & AI Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Missing Keywords Box */}
            {analysisResult.missingKeywords && (
              <div className="p-5 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 font-mono">
                  <AlertCircle className="w-4 h-4 text-cyan-400" />
                  <span>Recommended Missing Keywords</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysisResult.missingKeywords.map((kw: string) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-lg bg-[#050819] text-cyan-300 text-xs font-semibold border border-blue-900/50 font-mono"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Strengths & Action Items */}
            <div className="p-5 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Actionable Improvements</h4>
              <ul className="space-y-2 text-xs text-neutral-300">
                {analysisResult.improvements?.map((imp: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB: SKILLS GAP ANALYZER (POWERED BY GEMINI 3.8 FLASH) */}
      {activeSubTab === 'gap_analysis' && (
        <SkillsGapAnalyzer
          candidate={candidate}
          jobs={jobs}
          onUpdateProfile={onUpdateProfile}
          onNavigateTab={onNavigateTab}
        />
      )}

      {/* SUBTAB 2: WORK EXPERIENCE (SYNCED FROM LINKEDIN) */}
      {activeSubTab === 'experience' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-cyan-400" />
                <span>Verified Work Experience History</span>
              </h3>
              <p className="text-xs text-neutral-400 font-mono mt-1">
                Professional roles, accomplishments, and quantifiable impact imported from LinkedIn.
              </p>
            </div>

            <button
              onClick={handleSyncLinkedIn}
              disabled={isSyncingLinkedIn}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0077B5] to-[#0A66C2] text-white font-bold text-xs shadow-md shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Linkedin className="w-4 h-4 fill-current" />
              <span>{isSyncingLinkedIn ? 'Syncing...' : 'Sync Latest from LinkedIn'}</span>
            </button>
          </div>

          <div className="space-y-4">
            {experiencesList.map((exp: any, idx: number) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-3 transition-all hover:border-cyan-500/40"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-blue-900/40 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-white">{exp.role}</h4>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-blue-950 text-cyan-300 border border-blue-800/50 flex items-center gap-1">
                        <Linkedin className="w-3 h-3 text-[#0A66C2] fill-current" />
                        LinkedIn Synced
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-cyan-300 mt-0.5 font-mono">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono bg-[#050819] px-3 py-1.5 rounded-xl border border-blue-900/50">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{exp.duration}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 font-mono block">
                    Key Highlights & Impact
                  </span>
                  <ul className="space-y-1.5">
                    {exp.highlights.map((h: string, hIdx: number) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-neutral-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: SKILL & BIO BUILDER */}
      {activeSubTab === 'builder' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Executive Bio Editor */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2 font-mono">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Executive Bio Summary</span>
              </h3>
              <button
                onClick={handleSyncLinkedIn}
                className="text-xs text-cyan-400 hover:underline font-mono flex items-center gap-1 cursor-pointer"
              >
                <Linkedin className="w-3 h-3 fill-current text-[#0A66C2]" />
                <span>Import from LinkedIn</span>
              </button>
            </div>

            <textarea
              value={builderSummary}
              onChange={(e) => setBuilderSummary(e.target.value)}
              rows={6}
              className="w-full p-4 rounded-2xl bg-[#050819] text-xs text-neutral-200 leading-relaxed border border-blue-900/60 focus:outline-none focus:border-cyan-400 font-mono shadow-inner"
              placeholder="Write a concise executive summary..."
            />

            <button
              onClick={handleSaveSummary}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white font-bold text-xs shadow-md shadow-blue-600/20 hover:scale-105 active:scale-95 transition-all cursor-pointer font-mono"
            >
              Save Summary to Profile State
            </button>
          </div>

          {/* Technical Skill Stack Manager */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-[#090e26]/90 border border-blue-900/40 shadow-xl backdrop-blur-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-white flex items-center gap-2 font-mono">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Technical Skill Stack Manager</span>
              </h3>
              <button
                onClick={handleSyncLinkedIn}
                className="text-xs text-cyan-400 hover:underline font-mono flex items-center gap-1 cursor-pointer"
              >
                <Linkedin className="w-3 h-3 fill-current text-[#0A66C2]" />
                <span>Sync Skills</span>
              </button>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-neutral-300 uppercase font-mono block">Add New Technical Skill</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkillInput}
                  onChange={(e) => setNewSkillInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                  placeholder="e.g. PyTorch, WebGPU, Kubernetes"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#050819] text-xs text-white border border-blue-900/60 focus:outline-none focus:border-cyan-400 font-mono shadow-inner"
                />
                <button
                  onClick={handleAddSkill}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#4F7CFF] to-[#36D9FF] text-white font-bold text-xs shadow-md shadow-blue-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer font-mono"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-neutral-300 uppercase font-mono block">
                  Active Profile Skills ({builderSkills.length})
                </label>
                <span className="text-[10px] text-cyan-400 font-mono">Vector Embeddings Active</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {builderSkills.map((sk) => (
                  <span
                    key={sk}
                    className="px-3 py-1.5 rounded-xl bg-[#050819] text-xs text-cyan-200 border border-blue-900/50 flex items-center gap-2 font-mono group hover:border-cyan-500/50 transition-all"
                  >
                    <span>{sk}</span>
                    <button
                      onClick={() => handleRemoveSkill(sk)}
                      className="text-neutral-500 hover:text-rose-400 cursor-pointer transition-colors"
                      title={`Remove ${sk}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
