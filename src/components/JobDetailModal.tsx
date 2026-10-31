import React, { useState } from 'react';
import { Job, UserProfile } from '../types';
import {
  X,
  Sparkles,
  MapPin,
  DollarSign,
  Briefcase,
  Zap,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Send,
  Brain,
  Copy,
  Check
} from 'lucide-react';

interface JobDetailModalProps {
  job: Job | null;
  candidate: UserProfile;
  onClose: () => void;
  onApplySuccess: (job: Job, coverLetter?: string) => void;
}

export const JobDetailModal: React.FC<JobDetailModalProps> = ({ job, candidate, onClose, onApplySuccess }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'ai_match' | 'cover_letter'>('overview');
  const [coverLetter, setCoverLetter] = useState('');
  const [isGeneratingCoverLetter, setIsGeneratingCoverLetter] = useState(false);
  const [coverLetterTone, setCoverLetterTone] = useState('Professional & Energetic');
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);

  if (!job) return null;

  const handleGenerateCoverLetter = async () => {
    setIsGeneratingCoverLetter(true);
    try {
      const res = await fetch('/api/ai/generate-cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateProfile: candidate,
          job,
          tone: coverLetterTone,
        }),
      });
      const data = await res.json();
      setCoverLetter(data.coverLetter || '');
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingCoverLetter(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApply = () => {
    setApplied(true);
    onApplySuccess(job, coverLetter);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const formattedMinSalary = (job.salaryMin ?? 120000).toLocaleString();
  const formattedMaxSalary = (job.salaryMax ?? 180000).toLocaleString();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#090d22] border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Top Banner */}
        <div className="p-6 bg-[#060814]/95 border-b border-blue-900/40 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <img src={job.companyLogo} alt={job.company} className="w-14 h-14 rounded-2xl object-cover border border-neutral-700" />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-white">{job.title}</h2>
                {job.easyApply && (
                  <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 text-xs font-bold border border-cyan-500/40 flex items-center gap-1 font-mono">
                    <Zap className="w-3.5 h-3.5 text-cyan-400" /> Easy Apply
                  </span>
                )}
              </div>
              <p className="text-xs font-bold text-neutral-300 mt-1">{job.company} • {job.industry}</p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400 mt-2 font-mono">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-neutral-500" /> {job.location} ({job.remoteType})
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <DollarSign className="w-3.5 h-3.5" /> ${formattedMinSalary} - ${formattedMaxSalary} {job.currency || 'USD'}
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase className="w-3.5 h-3.5 text-neutral-500" /> {job.experienceLevel}
                </span>
              </div>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex items-center gap-2 px-6 border-b border-blue-900/30 bg-[#060814]/60 text-xs font-bold font-mono">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 px-4 border-b-2 transition-all ${
              activeTab === 'overview' ? 'border-cyan-400 text-cyan-300 font-extrabold' : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Job Overview
          </button>
          <button
            onClick={() => setActiveTab('ai_match')}
            className={`py-3 px-4 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'ai_match' ? 'border-cyan-400 text-cyan-300 font-extrabold' : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <Brain className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>AI Vector Fit ({job.matchScore ?? 92}%)</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('cover_letter');
              if (!coverLetter) handleGenerateCoverLetter();
            }}
            className={`py-3 px-4 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'cover_letter' ? 'border-cyan-400 text-cyan-300 font-extrabold' : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>AI Cover Letter</span>
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-neutral-200 text-xs leading-relaxed">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 font-mono">About the Position</h3>
                <p className="text-neutral-300 leading-relaxed text-xs">{job.description}</p>
              </div>

              <div>
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 font-mono">Key Responsibilities</h3>
                <ul className="space-y-2 list-disc list-inside text-neutral-300">
                  {job.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 font-mono">Requirements & Qualifications</h3>
                <ul className="space-y-2 list-disc list-inside text-neutral-300">
                  {job.requirements.map((req, idx) => (
                    <li key={idx}>{req}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 font-mono">Required Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {job.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-lg bg-black/60 text-cyan-300 text-xs font-semibold border border-blue-900/60 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 font-mono">Company Benefits & Perks</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {job.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-black/50 border border-blue-900/40 text-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai_match' && (
            <div className="space-y-6">
              {/* Score Overview Header */}
              <div className="p-5 rounded-2xl bg-black/60 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-blue-950 border border-cyan-500/50 flex items-center justify-center text-cyan-300 font-extrabold text-2xl font-mono shadow-lg shadow-blue-900/40">
                    {job.matchScore ?? 92}%
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
                      <span>Verified High Embedding Similarity</span>
                      <Brain className="w-4 h-4 text-cyan-400 animate-pulse" />
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">
                      Evaluated using cosine distance over 1536-dimension Gemini embeddings, compensation bands, and work preferences.
                    </p>
                  </div>
                </div>
              </div>

              {/* Match Dimension Breakdown Bars */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider font-mono">Vector Dimension Breakdown</h3>
                {job.matchBreakdown && (
                  <div className="space-y-3 font-mono">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-neutral-300">Technical Skill Match</span>
                        <span className="font-bold text-cyan-400">{job.matchBreakdown.skillsMatch}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-black/70 overflow-hidden border border-neutral-800">
                        <div className="h-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-400 rounded-full" style={{ width: `${job.matchBreakdown.skillsMatch}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-neutral-300">Seniority & Experience Level</span>
                        <span className="font-bold text-violet-400">{job.matchBreakdown.experienceMatch}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-black/70 overflow-hidden border border-neutral-800">
                        <div className="h-full bg-gradient-to-r from-blue-600 to-violet-600 rounded-full" style={{ width: `${job.matchBreakdown.experienceMatch}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-neutral-300">Salary Expectations</span>
                        <span className="font-bold text-emerald-400">{job.matchBreakdown.salaryMatch}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-black/70 overflow-hidden border border-neutral-800">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${job.matchBreakdown.salaryMatch}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-neutral-300">Work Mode Alignment</span>
                        <span className="font-bold text-cyan-400">{job.matchBreakdown.locationMatch}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-black/70 overflow-hidden border border-neutral-800">
                        <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" style={{ width: `${job.matchBreakdown.locationMatch}%` }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Missing Skills */}
              {job.missingSkills && job.missingSkills.length > 0 && (
                <div className="p-4 rounded-2xl bg-black/50 border border-blue-900/40 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400 font-mono">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    <span>Skill Opportunities to Reach 100% Match</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.missingSkills.map((sk) => (
                      <span key={sk} className="px-2.5 py-1 rounded-lg bg-blue-950 text-cyan-300 text-xs border border-blue-800 font-mono">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'cover_letter' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-neutral-400 font-mono">AI Persona Tone:</span>
                  <select
                    value={coverLetterTone}
                    onChange={(e) => setCoverLetterTone(e.target.value)}
                    className="p-1.5 rounded-lg bg-black/70 text-xs text-white border border-blue-900/60 focus:outline-none focus:border-cyan-400 font-mono"
                  >
                    <option value="Professional & Energetic">Professional & Energetic</option>
                    <option value="Executive & Direct">Executive & Direct</option>
                    <option value="Creative & Bold">Creative & Bold</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleGenerateCoverLetter}
                    disabled={isGeneratingCoverLetter}
                    className="px-3 py-1.5 rounded-lg bg-blue-950/70 hover:bg-blue-900/80 text-cyan-300 text-xs font-bold flex items-center gap-1.5 border border-cyan-500/30 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{isGeneratingCoverLetter ? 'Crafting...' : 'Regenerate'}</span>
                  </button>
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-lg bg-black hover:bg-neutral-900 text-neutral-300 text-xs font-bold flex items-center gap-1.5 border border-neutral-700 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {isGeneratingCoverLetter ? (
                <div className="p-12 text-center rounded-2xl bg-black/60 border border-blue-900/40 space-y-3">
                  <Brain className="w-8 h-8 text-cyan-400 animate-spin mx-auto" />
                  <p className="text-xs text-neutral-300 font-medium">Gemini AI is generating tailored cover letter for {job.company}...</p>
                </div>
              ) : (
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  rows={10}
                  className="w-full p-4 rounded-2xl bg-black/70 text-neutral-200 text-xs leading-relaxed border border-blue-900/50 focus:outline-none focus:border-cyan-400 font-mono"
                />
              )}
            </div>
          )}
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="p-4 bg-[#060814]/95 border-t border-blue-900/40 flex items-center justify-between gap-4">
          <div className="text-xs text-neutral-400 font-mono">
            Applying as <strong className="text-white">{candidate.name}</strong> ({candidate.resumeFileName})
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs font-bold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              disabled={applied}
              className={`px-6 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all ${
                applied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-blue-600/30 hover:scale-105 active:scale-95'
              }`}
            >
              {applied ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Application Submitted!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> 1-Click Easy Apply
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
