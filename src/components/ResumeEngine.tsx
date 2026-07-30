import React, { useState } from 'react';
import { UserProfile } from '../types';
import {
  FileText,
  Upload,
  Brain,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Download,
  RefreshCw,
  Plus,
  Trash2,
  Zap
} from 'lucide-react';

interface ResumeEngineProps {
  candidate: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
}

export const ResumeEngine: React.FC<ResumeEngineProps> = ({ candidate, onUpdateProfile }) => {
  const [activeSubTab, setActiveSubTab] = useState<'analyzer' | 'builder' | 'versions'>('analyzer');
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
  const [targetRoleInput, setTargetRoleInput] = useState(candidate.title);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>({
    atsScore: candidate.atsScore || 92,
    formattingScore: 95,
    keywordDensityScore: 88,
    missingKeywords: ['Kubernetes', 'Redis', 'CI/CD Pipelines'],
    strengths: [
      'Quantified impact with specific metrics (% performance improvements, system uptime)',
      'Clear, modern tech stack alignment with senior software roles',
      'Clean section structure and strong action verbs',
    ],
    improvements: [
      'Incorporate cloud infrastructure terms like Kubernetes and Redis to maximize ATS keyword density.',
      'Add certifications or continuous learning credentials in machine learning.',
      'Ensure contact details include LinkedIn and GitHub portfolio links at the top.',
    ],
  });

  // Builder State
  const [builderSummary, setBuilderSummary] = useState(candidate.bio || '');
  const [builderSkills, setBuilderSkills] = useState<string[]>(candidate.skills || []);
  const [newSkillInput, setNewSkillInput] = useState('');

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-[#050505]">
      {/* Top Banner Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#111111] p-5 rounded-2xl border border-red-900/30 glass-panel-red shadow-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-red-500 animate-pulse" />
            <span>AI Resume Diagnostic & ATS Optimizer</span>
          </h1>
          <p className="text-xs text-neutral-400 mt-1 font-mono">
            Analyze ATS scanner compatibility, keyword density, and generate high-impact bullet points.
          </p>
        </div>

        {/* Subtab Toggle Buttons */}
        <div className="flex items-center gap-2 bg-black p-1 rounded-xl border border-neutral-800">
          <button
            onClick={() => setActiveSubTab('analyzer')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'analyzer'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            ATS Diagnostic
          </button>
          <button
            onClick={() => setActiveSubTab('builder')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeSubTab === 'builder'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            Skill Manager
          </button>
        </div>
      </div>

      {activeSubTab === 'analyzer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Raw Resume Text Input */}
          <div className="lg:col-span-7 space-y-4 bg-[#111111] p-5 rounded-2xl border border-red-900/30 glass-panel-red">
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300 font-mono">
                Resume Content Text
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={targetRoleInput}
                  onChange={(e) => setTargetRoleInput(e.target.value)}
                  placeholder="Target Role (e.g. Senior Staff AI Engineer)"
                  className="px-3 py-1 rounded-lg bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
                />
              </div>
            </div>

            <textarea
              value={resumeInput}
              onChange={(e) => setResumeInput(e.target.value)}
              rows={16}
              className="w-full p-4 rounded-xl bg-black text-xs text-neutral-200 leading-relaxed border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
              placeholder="Paste your raw resume text here..."
            />

            <div className="flex items-center justify-between">
              <span className="text-[11px] text-neutral-500 font-mono">
                {resumeInput.split(' ').length} words • {resumeInput.length} characters
              </span>

              <button
                onClick={handleAnalyzeResume}
                disabled={isAnalyzing}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing Keywords...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    <span>Run Gemini ATS Audit</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: ATS Score Gauge & Feedback */}
          <div className="lg:col-span-5 space-y-5">
            {/* ATS Score Radial Card */}
            <div className="p-6 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red text-center space-y-4">
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-neutral-400 font-mono">
                ATS Compatibility Score
              </h3>

              <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-black"
                    strokeWidth="3"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-red-500 transition-all duration-1000 ease-out"
                    strokeDasharray={`${analysisResult.atsScore || 92}, 100`}
                    strokeWidth="3"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute text-center">
                  <span className="text-3xl font-extrabold text-white font-mono text-glow-red">
                    {analysisResult.atsScore || 92}
                  </span>
                  <span className="text-[10px] text-neutral-400 block font-mono">/ 100</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left font-mono">
                <div className="p-3 rounded-xl bg-black border border-neutral-800">
                  <p className="text-[10px] text-neutral-400 uppercase">Formatting Score</p>
                  <p className="text-sm font-bold text-white">{analysisResult.formattingScore}%</p>
                </div>
                <div className="p-3 rounded-xl bg-black border border-neutral-800">
                  <p className="text-[10px] text-neutral-400 uppercase">Keyword Density</p>
                  <p className="text-sm font-bold text-red-400">{analysisResult.keywordDensityScore}%</p>
                </div>
              </div>
            </div>

            {/* Missing Keywords Box */}
            {analysisResult.missingKeywords && (
              <div className="p-5 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-red-400 font-mono">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span>Recommended Missing Keywords</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {analysisResult.missingKeywords.map((kw: string) => (
                    <span
                      key={kw}
                      className="px-2.5 py-1 rounded-md bg-black text-red-300 text-xs font-semibold border border-red-900/40"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Strengths & Action Items */}
            <div className="p-5 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Actionable Improvements</h4>
              <ul className="space-y-2 text-xs text-neutral-300">
                {analysisResult.improvements?.map((imp: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'builder' && (
        <div className="p-6 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red space-y-6">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-red-500" />
            <span>Profile Skill Stack Manager</span>
          </h3>

          <div className="space-y-3">
            <label className="text-xs font-bold text-neutral-300 uppercase font-mono block">Add New Technical Skill</label>
            <div className="flex gap-2 max-w-md">
              <input
                type="text"
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                placeholder="e.g. PyTorch, WebGPU, Kubernetes"
                className="flex-1 px-3 py-2 rounded-xl bg-black text-xs text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
              />
              <button
                onClick={handleAddSkill}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-md"
              >
                Add
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-neutral-300 uppercase font-mono block">Current Active Skills ({builderSkills.length})</label>
            <div className="flex flex-wrap gap-2">
              {builderSkills.map((sk) => (
                <span
                  key={sk}
                  className="px-3 py-1.5 rounded-xl bg-black text-xs text-neutral-200 border border-neutral-800 flex items-center gap-2"
                >
                  <span>{sk}</span>
                  <button onClick={() => handleRemoveSkill(sk)} className="text-neutral-500 hover:text-red-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
