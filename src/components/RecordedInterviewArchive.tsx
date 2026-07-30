import React, { useState, useEffect, useRef } from 'react';
import { UserProfile } from '../types';
import {
  Video,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Clock,
  Award,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileText,
  Upload,
  Calendar,
  Zap,
  Activity,
  Mic,
  Eye,
  MessageSquare,
  BarChart2,
  Trash2,
  Bookmark,
  Tag,
  Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface RecordedSession {
  id: string;
  title: string;
  roleCategory: string;
  interviewType: 'System Design' | 'Technical Coding' | 'Behavioral STAR' | 'Live AI Mock' | string;
  dateRecorded: string;
  duration: string;
  overallScore: number;
  fillerWordRate: string; // e.g., "1.2/min"
  speechPacing: string; // e.g., "142 wpm (Optimal)"
  eyeContactScore: number; // e.g. 88
  technicalDepthScore: number; // e.g. 94
  videoUrl?: string; // fallback canvas simulation if not external video
  transcript: Array<{ time: string; seconds: number; speaker: 'Interviewer' | 'Candidate'; text: string }>;
  aiKeyInsights: string[];
  growthAreas: string[];
}

const SAMPLE_SESSIONS: RecordedSession[] = [
  {
    id: 'rec-1',
    title: 'Staff System Design: Distributed LLM Streaming & Cache Consistency',
    roleCategory: 'System Architecture',
    interviewType: 'System Design',
    dateRecorded: 'July 28, 2026',
    duration: '14:20',
    overallScore: 94,
    fillerWordRate: '0.8 per min (Excellent)',
    speechPacing: '145 WPM (Confident)',
    eyeContactScore: 92,
    technicalDepthScore: 96,
    transcript: [
      { time: '00:05', seconds: 5, speaker: 'Interviewer', text: 'How would you architect a fault-tolerant WebSocket gateway for streaming Gemini model tokens to 100k concurrent clients?' },
      { time: '00:22', seconds: 22, speaker: 'Candidate', text: 'I would decouple the ingress WebSocket connections from the upstream LLM worker pool using Redis Pub/Sub channels and backpressure rate limiters.' },
      { time: '01:10', seconds: 70, speaker: 'Interviewer', text: 'What happens when a single Redis shard experiences a network partition during peak generation?' },
      { time: '01:30', seconds: 90, speaker: 'Candidate', text: 'We utilize Sentinel failover clusters combined with exponential backoff on client reconnects, serving cached token prefixes from local memory buffers.' }
    ],
    aiKeyInsights: [
      'Outstanding backpressure explanation with clear decoupling boundaries.',
      'Maintained consistent 92% gaze alignment with webcam lens.',
      'Zero trailing pauses or filler phrases during high-complexity trade-off answers.'
    ],
    growthAreas: [
      'Could explicitly quantify memory cost estimates for Redis Sentinel buffers.'
    ]
  },
  {
    id: 'rec-2',
    title: 'Senior Frontend Architecture: Concurrent Rendering & Web Vitals',
    roleCategory: 'React & Frontend',
    interviewType: 'Technical Coding',
    dateRecorded: 'July 25, 2026',
    duration: '11:45',
    overallScore: 88,
    fillerWordRate: '1.8 per min (Good)',
    speechPacing: '158 WPM (Slightly Fast)',
    eyeContactScore: 85,
    technicalDepthScore: 90,
    transcript: [
      { time: '00:10', seconds: 10, speaker: 'Interviewer', text: 'Can you explain how React 19 startTransition optimizes Interaction to Next Paint (INP)?' },
      { time: '00:28', seconds: 28, speaker: 'Candidate', text: 'startTransition marks state updates as non-blocking transitions. If high-priority user input comes in, React yields execution back to the browser thread.' },
      { time: '01:15', seconds: 75, speaker: 'Interviewer', text: 'How do you prevent memory leaks when binding event listeners inside dynamic custom hooks?' },
      { time: '01:35', seconds: 95, speaker: 'Candidate', text: 'Always return a cleanup callback inside useEffect or useLayoutEffect to unbind the window listeners.' }
    ],
    aiKeyInsights: [
      'Strong grasp of fiber tree priorities and event loop execution context.',
      'Clear articulation of browser thread scheduling.'
    ],
    growthAreas: [
      'Slightly rapid speech pacing during the initial answer (158 WPM vs 140 WPM ideal target).'
    ]
  },
  {
    id: 'rec-3',
    title: 'Behavioral STAR Leadership: Managing Critical Outages & SLAs',
    roleCategory: 'Behavioral STAR',
    interviewType: 'Behavioral STAR',
    dateRecorded: 'July 21, 2026',
    duration: '09:15',
    overallScore: 91,
    fillerWordRate: '1.0 per min (Great)',
    speechPacing: '138 WPM (Paced)',
    eyeContactScore: 95,
    technicalDepthScore: 88,
    transcript: [
      { time: '00:08', seconds: 8, speaker: 'Interviewer', text: 'Tell me about a time you led a team through a major production incident under tight SLA pressure.' },
      { time: '00:25', seconds: 25, speaker: 'Candidate', text: 'Last year during a database failover incident, our payment gateway degraded by 40%. I immediately assumed Incident Commander, issued blameless triage roles, and rolled back the canary deployment.' }
    ],
    aiKeyInsights: [
      'Strict adherence to Situation-Task-Action-Result structure.',
      'Quantified business impact clearly (40% degradation turned into 99.99% SLA recovery within 12 minutes).'
    ],
    growthAreas: [
      'Elaborate more on post-incident automated prevention measures.'
    ]
  }
];

interface RecordedInterviewArchiveProps {
  candidate: UserProfile;
}

export const RecordedInterviewArchive: React.FC<RecordedInterviewArchiveProps> = ({ candidate }) => {
  const [sessions, setSessions] = useState<RecordedSession[]>(SAMPLE_SESSIONS);
  const [selectedSessionId, setSelectedSessionId] = useState<string>(SAMPLE_SESSIONS[0].id);
  const [selectedFilterType, setSelectedFilterType] = useState<string>('All');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // in seconds
  const [isMuted, setIsMuted] = useState(false);

  const filterTypes = ['All', 'System Design', 'Technical Coding', 'Behavioral STAR'];

  const filteredSessions = sessions.filter((s) => {
    if (selectedFilterType === 'All') return true;
    return s.interviewType === selectedFilterType;
  });

  const activeSession = sessions.find((s) => s.id === selectedSessionId) || filteredSessions[0] || sessions[0];

  // Canvas visualizer reference
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Playback timer simulation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 120) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Audio Waveform Canvas Animation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const renderWave = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      // Draw dark background grid lines
      ctx.strokeStyle = '#222222';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      if (isPlaying) {
        phase += 0.15;
        // Draw active sine audio waveform
        ctx.beginPath();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = '#dc2626';

        for (let x = 0; x < width; x += 4) {
          const y = centerY + Math.sin(x * 0.05 + phase) * (Math.random() * 20 + 10);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      } else {
        // Draw static baseline bars
        ctx.fillStyle = '#444444';
        for (let x = 10; x < width; x += 12) {
          const barHeight = (Math.sin(x * 0.1) + 1) * 12 + 4;
          ctx.fillRect(x, centerY - barHeight / 2, 4, barHeight);
        }
      }

      animId = requestAnimationFrame(renderWave);
    };

    renderWave();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div id="video-archive-section" className="bg-[#111111] border border-red-900/30 rounded-3xl p-6 sm:p-8 glass-panel-red space-y-6 font-mono">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-red-900/30">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-gradient-to-tr from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30">
            <Video className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white">Mock Interview Video & Audio Archive</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold">
                {sessions.length} Recorded Sessions
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-sans mt-0.5">
              Review past recorded mock interviews, live audio telemetry, filler word density, and AI feedback loops.
            </p>
          </div>
        </div>

        <button
          onClick={() => alert("Recording session initialized. Complete a session in Mock Interview tab to automatically populate here!")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-900/40 hover:from-red-500 transition-all self-start md:self-auto font-sans"
        >
          <Upload className="w-4 h-4" />
          <span>Record New Session</span>
        </button>
      </div>

      {/* Main Grid: Session Selector Sidebar & Video Player Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Session List Sidebar */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-neutral-400 uppercase tracking-wider block font-mono">
              Recorded Practice History
            </span>
            <span className="text-[10px] text-neutral-500 font-mono flex items-center gap-1">
              <Filter className="w-3 h-3 text-red-500" /> Filter
            </span>
          </div>

          {/* Interview Type Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] no-scrollbar">
            {filterTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedFilterType(type)}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all flex-shrink-0 border font-sans ${
                  selectedFilterType === type
                    ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-950'
                    : 'bg-black text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {filteredSessions.map((s) => {
              const isSelected = s.id === activeSession.id;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    setSelectedSessionId(s.id);
                    setCurrentTime(0);
                    setIsPlaying(false);
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                    isSelected
                      ? 'bg-gradient-to-br from-red-950/80 via-black to-neutral-900 border-red-500 shadow-xl shadow-red-950'
                      : 'bg-black/70 border-neutral-800 hover:border-neutral-700 hover:bg-black'
                  }`}
                >
                  {/* Categorical Badges: Interview Type & Date Recorded */}
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-red-950 text-red-300 border border-red-800/80 font-bold uppercase">
                      <Tag className="w-3 h-3 text-red-400" />
                      <span>{s.interviewType}</span>
                    </div>

                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-neutral-900 text-amber-300 border border-neutral-800 font-mono font-bold">
                      <Calendar className="w-3 h-3 text-amber-400" />
                      <span>Recorded: {s.dateRecorded}</span>
                    </div>
                  </div>

                  <h3 className="text-xs font-bold text-white leading-snug line-clamp-2">
                    {s.title}
                  </h3>

                  <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-neutral-900/80">
                    <span className="text-neutral-400 flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-neutral-500" /> {s.duration}
                    </span>

                    <span className="font-extrabold text-emerald-400 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      <span>{s.overallScore}% Score</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Video Player & Analytics Console */}
        <div className="lg:col-span-8 space-y-5">
          {/* Main Simulated Video Frame */}
          <div className="bg-black border border-neutral-800 rounded-2xl p-4 space-y-4 relative overflow-hidden shadow-2xl">
            {/* Top Video Overlay Bar with Badges */}
            <div className="flex flex-wrap items-center justify-between border-b border-neutral-900 pb-3 gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="font-bold text-white font-mono">{activeSession.title}</span>
              </div>

              {/* Active Session Date Recorded & Type Badges */}
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-red-950 text-red-300 border border-red-800/80 text-[10px] font-bold uppercase flex items-center gap-1 font-mono">
                  <Tag className="w-3 h-3 text-red-400" />
                  {activeSession.interviewType}
                </span>

                <span className="px-2.5 py-0.5 rounded-md bg-neutral-900 text-amber-300 border border-neutral-800 text-[10px] font-bold font-mono flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-amber-400" />
                  Recorded: {activeSession.dateRecorded}
                </span>
              </div>
            </div>

            {/* Video Screen Screen Canvas Display */}
            <div className="relative aspect-video bg-[#080808] rounded-xl border border-neutral-800 flex flex-col items-center justify-center p-6 text-center space-y-4 overflow-hidden group">
              {/* Simulated Candidate Video Avatar / Camera Feed */}
              <div className="relative w-28 h-28 rounded-full border-2 border-red-600/60 p-1 shadow-2xl shadow-red-950">
                <img
                  src={candidate.avatar}
                  alt={candidate.name}
                  className="w-full h-full rounded-full object-cover"
                />
                <div className="absolute bottom-0 right-0 p-1.5 rounded-full bg-red-600 text-white shadow-lg">
                  <Mic className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Animated Waveform Canvas */}
              <div className="w-full max-w-md h-12 bg-black/80 rounded-xl border border-neutral-800 p-1">
                <canvas ref={canvasRef} width={400} height={40} className="w-full h-full" />
              </div>

              {/* Playback Controls Overlay Bar */}
              <div className="w-full bg-black/90 border border-neutral-800 rounded-xl p-3 flex items-center justify-between gap-4 font-mono text-xs">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white hover:from-red-500 transition-all shadow-md shadow-red-950"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                </button>

                {/* Progress Bar Scrubber */}
                <div className="flex-1 space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={120}
                    value={currentTime}
                    onChange={(e) => setCurrentTime(Number(e.target.value))}
                    className="w-full accent-red-600 bg-neutral-800 rounded-lg cursor-pointer h-1.5"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-400">
                    <span>{formatSeconds(currentTime)}</span>
                    <span>{activeSession.duration}</span>
                  </div>
                </div>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Performance Metrics Dashboard Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-1">
              <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 text-center font-mono space-y-0.5">
                <span className="text-[10px] text-neutral-400 uppercase block">Filler Words</span>
                <span className="text-sm font-extrabold text-emerald-400">{activeSession.fillerWordRate}</span>
              </div>

              <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 text-center font-mono space-y-0.5">
                <span className="text-[10px] text-neutral-400 uppercase block">Speech Pacing</span>
                <span className="text-sm font-extrabold text-amber-400">{activeSession.speechPacing}</span>
              </div>

              <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 text-center font-mono space-y-0.5">
                <span className="text-[10px] text-neutral-400 uppercase block">Eye Contact</span>
                <span className="text-sm font-extrabold text-red-400">{activeSession.eyeContactScore}%</span>
              </div>

              <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 text-center font-mono space-y-0.5">
                <span className="text-[10px] text-neutral-400 uppercase block">Technical Depth</span>
                <span className="text-sm font-extrabold text-emerald-400">{activeSession.technicalDepthScore}/100</span>
              </div>
            </div>

            {/* AI Key Insights & Transcript Synced */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Transcript Sync Panel */}
              <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4 space-y-3">
                <span className="text-xs font-bold text-white flex items-center gap-1.5 font-sans">
                  <FileText className="w-3.5 h-3.5 text-red-500" /> Live Synchronized Transcript
                </span>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1 text-xs font-sans">
                  {activeSession.transcript.map((line, idx) => (
                    <div
                      key={idx}
                      className={`p-2.5 rounded-lg border transition-all ${
                        currentTime >= line.seconds && currentTime < line.seconds + 25
                          ? 'bg-red-950/60 border-red-600 text-white font-bold'
                          : 'bg-black/50 border-neutral-900 text-neutral-300'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className={line.speaker === 'Interviewer' ? 'text-amber-400 font-bold' : 'text-red-400 font-bold'}>
                          {line.speaker}
                        </span>
                        <span className="text-neutral-500">{line.time}</span>
                      </div>
                      <p className="text-[11px] leading-relaxed">{line.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Key Takeaways Panel */}
              <div className="bg-[#111111] border border-neutral-800 rounded-xl p-4 space-y-3">
                <span className="text-xs font-bold text-white flex items-center gap-1.5 font-sans">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Gemini Coach Feedback
                </span>
                <div className="space-y-2 text-xs font-sans">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-emerald-400 uppercase font-mono">Key Strengths</span>
                    {activeSession.aiKeyInsights.map((insight, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-neutral-200 text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{insight}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1 pt-2 border-t border-neutral-800">
                    <span className="text-[10px] font-bold text-red-400 uppercase font-mono">Growth Target</span>
                    {activeSession.growthAreas.map((area, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-neutral-300 text-[11px]">
                        <AlertCircle className="w-3.5 h-3.5 text-red-400 flex-shrink-0 mt-0.5" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
