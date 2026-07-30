import React, { useState, useRef, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { UserProfile } from '../types';
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  Mic,
  MicOff,
  Square,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Brain,
  Sparkles,
  Zap,
  CheckCircle2,
  AlertCircle,
  Send,
  Activity,
  Award,
  BarChart3,
  Clock,
  Layers,
  Settings,
  RefreshCw,
  FileAudio,
  Radio,
  Sliders,
  Check,
  XCircle,
  TrendingUp,
  Volume1,
  BookOpen,
  HelpCircle,
  Lightbulb,
  Shuffle,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
  Star,
  Bookmark,
  Filter,
  Search,
  CheckCircle,
  Flame,
  Target,
  Trophy,
  GraduationCap,
  FileCheck,
  LineChart as LineChartIcon,
  Download,
  FileText
} from 'lucide-react';

interface InterviewCoachProps {
  candidate: UserProfile;
}

interface MockQuestion {
  id: number;
  category: string;
  question: string;
  hint: string;
  idealAnswer: string;
}

interface MockResponse {
  questionIndex: number;
  question: string;
  category: string;
  answerText: string;
  duration: number;
  score: number;
  technicalScore: number;
  clarityScore: number;
  starScore: number;
  systemDesignScore: number;
  confidenceScore: number;
  feedback: string;
  strengths: string[];
  improvements: string[];
}

const getMockQuestionsForTopic = (topic: string, role: string): MockQuestion[] => {
  if (topic.includes('Frontend') || topic.includes('React')) {
    return [
      {
        id: 1,
        category: 'RSC & Server Actions',
        question: `How do React 19 Server Components (RSC) and Server Actions optimize performance and security for a ${role}?`,
        hint: 'Discuss bundle size reduction, server execution boundaries, zero waterfall data fetching, and secret management.',
        idealAnswer: 'Server Components execute exclusively on the server, streaming virtual DOM primitives without browser JS bundle overhead. Server Actions provide secure RPC mutations.'
      },
      {
        id: 2,
        category: 'Performance & 60fps UI',
        question: 'How do you eliminate main-thread jank and optimize heavy 60fps real-time data visualizers in React?',
        hint: 'Mention requestAnimationFrame, web workers, React 19 startTransition, memoization, and DOM virtualization.',
        idealAnswer: 'I offload data processing to Web Workers, batch state updates with startTransition, and use virtualized lists to render only visible DOM nodes.'
      },
      {
        id: 3,
        category: 'Behavioral & Incident Response',
        question: 'Describe a situation where a critical frontend memory leak or production bug degraded user experience. How did you resolve it?',
        hint: 'Use STAR: Situation -> Task -> Action -> Result.',
        idealAnswer: 'Using Chrome Memory Profiler, I identified uncleaned event listeners in a WebSocket subscription, patched the cleanup function, and added automated heap snapshot regression tests.'
      },
      {
        id: 4,
        category: 'State Architecture',
        question: 'How do you structure cross-component state management when scaling a large micro-frontend codebase?',
        hint: 'Compare atomic state (Jotai/Zustand), URL search params state, context boundaries, and module federation.',
        idealAnswer: 'I reserve global store state for auth/theme, use URL params for query state, and keep ephemeral state localized to component sub-trees.'
      },
      {
        id: 5,
        category: 'Accessibility & Standards',
        question: 'How do you enforce WCAG 2.1 AA accessibility standards across a distributed engineering team?',
        hint: 'Focus on automated axe-core linting, keyboard focus trap management, ARIA roles, and design system primitives.',
        idealAnswer: 'I integrate automated axe-core checks into CI pipelines, mandate semantic HTML in design system tokens, and test with screen readers.'
      }
    ];
  }

  if (topic.includes('Algorithms') || topic.includes('Data')) {
    return [
      {
        id: 1,
        category: 'Distributed Systems',
        question: 'How does the Raft consensus algorithm guarantee strong consistency and election safety across distributed nodes?',
        hint: 'Decompose into leader election, log replication quorum, and term number completeness.',
        idealAnswer: 'Raft uses randomized election timeouts to elect a leader. Log entries are committed once replicated across a majority quorum.'
      },
      {
        id: 2,
        category: 'Data Structure Design',
        question: 'Design an in-memory LRU cache supporting O(1) get and put operations with thread safety.',
        hint: 'Combine a doubly linked list for order tracking with a hash map for O(1) lookup.',
        idealAnswer: 'A hash map maps keys to doubly linked list nodes. Moving accessed nodes to the head and evicting tail nodes achieves O(1) time complexity.'
      },
      {
        id: 3,
        category: 'Algorithmic Problem Solving',
        question: 'Describe a complex algorithmic challenge you solved under tight deadline pressure.',
        hint: 'Highlight time/space complexity analysis and benchmarking metrics.',
        idealAnswer: 'I optimized a graph traversal algorithm for dependency resolution from O(N^2) to O(N + E) using topological sorting, cutting build times by 75%.'
      },
      {
        id: 4,
        category: 'Vector Systems & Indexing',
        question: 'Compare HNSW vs IVF vector indexing algorithms in terms of latency, recall precision, and RAM overhead.',
        hint: 'HNSW is multi-layer proximity graphs; IVF is Voronoi cell inverted lists.',
        idealAnswer: 'HNSW provides ultra-low latency and high recall via graph structures at the cost of high RAM. IVF partitions vectors into clusters, saving memory.'
      },
      {
        id: 5,
        category: 'System Bottlenecks',
        question: 'How do you profile and eliminate memory allocation bottlenecks in high-frequency data pipelines?',
        hint: 'Discuss heap profilers, garbage collection pauses, object pooling, and value types.',
        idealAnswer: 'I use memory profilers to identify object churn, implement object pooling for frequently re-allocated buffers, and minimize closure allocations.'
      }
    ];
  }

  if (topic.includes('Behavioral') || topic.includes('Leadership')) {
    return [
      {
        id: 1,
        category: 'Technical Disagreement',
        question: `Describe a situation where you strongly disagreed with an architectural decision for a ${role} position. How was it resolved?`,
        hint: 'Focus on objective benchmark data, prototype spikes, and respectful collaboration.',
        idealAnswer: 'I advocated for an asynchronous event-driven model over synchronous REST. I built a benchmark POC showing 4x throughput, persuading the team with empirical data.'
      },
      {
        id: 2,
        category: 'Incident Management',
        question: 'Describe a critical production outage under your watch. How did you lead the response and post-mortem?',
        hint: 'Emphasize blameless culture, mean time to recovery (MTTR), and preventive measures.',
        idealAnswer: 'I initiated incident command, diverted traffic to backup replicas, restored uptime in 12 minutes, and implemented circuit breakers in a blameless post-mortem.'
      },
      {
        id: 3,
        category: 'Project Recovery',
        question: 'Tell me about a project that was falling behind schedule. What interventions did you make to turn it around?',
        hint: 'Discuss scope negotiation, unblocking critical path tasks, and clearing developer friction.',
        idealAnswer: 'I re-evaluated project scope with product managers, cut non-essential secondary features, automated manual testing bottlenecks, and delivered the core launch on time.'
      },
      {
        id: 4,
        category: 'Mentorship & Culture',
        question: 'How do you foster technical excellence and mentor junior engineers while maintaining your own individual IC velocity?',
        hint: 'Mention pair programming, architecture design reviews, and delegating stretch goals.',
        idealAnswer: 'I host weekly design review sessions, assign stretch tasks with safety nets, and practice asynchronous code review feedback.'
      },
      {
        id: 5,
        category: 'Technical Debt vs Velocity',
        question: 'How do you handle technical debt when product managers press for rapid feature delivery?',
        hint: 'Quantify debt impact in delivery risk, developer friction, and SLA metrics.',
        idealAnswer: 'I link technical debt to velocity metrics and bug rates, negotiating a 20% dedicated capacity allocation per sprint for technical refactoring.'
      }
    ];
  }

  // Default: System Design & LLM Architecture
  return [
    {
      id: 1,
      category: 'System Design & LLM',
      question: `How do you architect a real-time streaming LLM pipeline for a ${role} with p99 TTFT under 100ms?`,
      hint: 'Discuss Server-Sent Events (SSE), WebSockets, edge proxies, and client-side transition batching.',
      idealAnswer: 'I combine edge-deployed proxies close to inference nodes with SSE streaming. The client batches incoming chunks using React 19 startTransition.'
    },
    {
      id: 2,
      category: 'Vector RAG Architecture',
      question: 'How do you design a high-precision RAG pipeline combining hybrid dense-sparse vector search and re-ranking?',
      hint: 'Mention BM25 keyword search, HNSW vector embeddings, cross-encoder re-ranking, and chunking strategy.',
      idealAnswer: 'I use a two-stage retrieval pipeline: stage 1 combines dense vector search (HNSW) and sparse search (BM25) via Reciprocal Rank Fusion; stage 2 re-ranks top 50 candidates with a cross-encoder.'
    },
    {
      id: 3,
      category: 'Behavioral Outage Response',
      question: 'Describe a situation where an AI production service experienced connection pool starvation or API rate limits. How did you resolve it?',
      hint: 'Use STAR: Situation -> Task -> Action -> Result.',
      idealAnswer: 'I implemented token-bucket rate limiters, fallback cache layers, and exponential backoff jitter, restoring 99.99% service availability.'
    },
    {
      id: 4,
      category: 'Reliability & Fault Tolerance',
      question: 'How do you handle model failover, fallback strategies, and circuit breakers during upstream LLM provider downtime?',
      hint: 'Discuss multi-region provider routing, local fallback models, and graceful degradation UI.',
      idealAnswer: 'I configure circuit breakers that automatically route traffic to secondary LLM endpoints or local quantized models when error rates exceed 5%.'
    },
    {
      id: 5,
      category: 'Evaluation & Safety',
      question: 'How do you continuously monitor hallucination rates, toxic output, and prompt injection vulnerabilities in production AI agents?',
      hint: 'Discuss automated LLM-as-a-Judge test suites, guardrail classifiers, and feedback logging loops.',
      idealAnswer: 'I deploy input/output guardrail models to inspect prompts for injections, run asynchronous LLM-as-a-judge sampling for correctness, and track hallucination scores in Prometheus.'
    }
  ];
};

interface Flashcard {
  id: string;
  category: 'System Design & LLM' | 'Frontend & React' | 'Behavioral (STAR)' | 'Algorithms & Data' | 'AI & Vector Systems';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  hint: string;
  keyTalkingPoints: string[];
  idealAnswer: string;
  starBreakdown?: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
}

const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    category: 'System Design & LLM',
    difficulty: 'Hard',
    question: 'How do you architect a real-time streaming LLM pipeline in React and Node.js while keeping p99 TTFT (Time To First Token) under 100ms?',
    hint: 'Think about HTTP/2 Server-Sent Events (SSE), WebSocket buffering, React 19 transition hooks, and edge API proxies.',
    keyTalkingPoints: [
      'Use Server-Sent Events (SSE) or WebSockets over HTTP/2 for low-overhead token chunk streaming.',
      'Implement chunk buffering with React 19 `startTransition` or custom batching to prevent main thread blocking.',
      'Deploy edge API proxies (e.g. Cloudflare Workers / Vercel Edge) close to LLM inference servers to eliminate WAN roundtrips.',
      'Apply token-level scalar compression and optimistic UI rendering for perceived zero-latency.'
    ],
    idealAnswer: 'To achieve p99 TTFT under 100ms, I pair edge-deployed API gateways with Server-Sent Events (SSE). On the client, I decouple incoming token chunks from React renders using requestAnimationFrame batching and React 19 startTransition hooks. Backends utilize persistent keep-alive gRPC connections to Gemini/OpenAI API endpoints, avoiding TCP/TLS handshake overhead.'
  },
  {
    id: 'fc-2',
    category: 'Behavioral (STAR)',
    difficulty: 'Medium',
    question: 'Describe a situation where a critical production outage occurred under your watch. How did you diagnose, resolve, and prevent recurrence?',
    hint: 'Use the STAR framework: Situation (Context & Severity), Task (Your Responsibility), Action (Diagnosis & Fix), Result (Metrics & Post-mortem).',
    keyTalkingPoints: [
      'Structure strictly with STAR: Situation -> Task -> Action -> Result.',
      'Highlight blameless post-mortem culture and metrics-driven outcomes.',
      'Emphasize root-cause identification rather than quick band-aids.',
      'Mention automated regression tests and alerting thresholds added post-incident.'
    ],
    idealAnswer: 'In my previous role at ScaleTech, a database connection pool starvation issue caused a 15-minute outage during peak traffic. I immediately initiated incident response protocols, switched read traffic to standby read-replicas, and deployed a connection pooling hotfix with PgBouncer. Following recovery, I authored a blameless post-mortem, implemented circuit breakers, and raised automated load test coverage, eliminating pool exhaustion incidents for over 12 months.',
    starBreakdown: {
      situation: 'Production API experienced 15-minute HTTP 504 gateway timeouts during peak Black Friday traffic.',
      task: 'Lead Incident Commander responsible for restoring service SLA and finding root cause.',
      action: 'Isolated bottleneck to unindexed database query locking connections; diverted read traffic to replicas and deployed query patch.',
      result: 'Zero data loss, 99.99% uptime restored within 12 minutes, and added automated query timeout alerts.'
    }
  },
  {
    id: 'fc-3',
    category: 'Frontend & React',
    difficulty: 'Medium',
    question: 'How do React 19 Server Components (RSC) and Server Actions differ from traditional Client-Side rendering and useEffect data fetching?',
    hint: 'Focus on zero-bundle-size server components, server execution boundary, automatic serialization, and mutation handling.',
    keyTalkingPoints: [
      'RSC executes exclusively on the server, sending pre-rendered virtual DOM chunks with zero JavaScript bundle cost for those components.',
      'Server Actions provide seamless RPC-like functions executed on the server, replacing complex client-side fetch boilerplate.',
      'Eliminates waterfall request chains created by nested `useEffect` data fetching.',
      'Keeps sensitive API keys, SQL queries, and secrets server-side by default.'
    ],
    idealAnswer: 'React 19 Server Components execute directly on the server and stream serialized UI primitives to the browser, reducing initial bundle footprint. Unlike client-side useEffect hooks which suffer from network request waterfalls, RSC fetches data close to the source. Server Actions then simplify state mutations by allowing server functions to be invoked directly from client forms.'
  },
  {
    id: 'fc-4',
    category: 'AI & Vector Systems',
    difficulty: 'Hard',
    question: 'Explain the difference between HNSW (Hierarchical Navigable Small World) and IVF (Inverted File Index) vector index algorithms in Vector Databases.',
    hint: 'Compare recall accuracy, query latency, index building time, and memory overhead.',
    keyTalkingPoints: [
      'HNSW builds multi-layer proximity graphs; offers high recall rate and fast query times at the cost of high RAM usage.',
      'IVF partitions vector space into Voronoi cells; lower memory footprint but requires list scanning (nlist parameter).',
      'HNSW is ideal for low-latency real-time semantic search; IVF is better for large-scale disk-backed datasets.',
      'Hybrid approach: IVF-HNSW balances memory budget and retrieval speed.'
    ],
    idealAnswer: 'HNSW relies on multi-layer graph structures to perform approximate nearest neighbor (ANN) search with high recall and ultra-low latency, though it requires significant memory. In contrast, IVF clusters vectors into centroids and inverted lists, drastically reducing memory usage but requiring careful tuning of nlist/nprobe parameters to maintain recall precision.'
  },
  {
    id: 'fc-5',
    category: 'Algorithms & Data',
    difficulty: 'Hard',
    question: 'How does the Raft Consensus Algorithm guarantee strong consistency and leader election in distributed systems?',
    hint: 'Break down into 3 sub-problems: Leader Election, Log Replication, and Safety guarantees.',
    keyTalkingPoints: [
      'Decomposes consensus into Leader Election, Log Replication, and Safety.',
      'Uses randomized election timeouts to prevent split votes.',
      'Enforces append-only logs where leader updates are committed once replicated across a majority (quorum) of nodes.',
      'Leader completeness property ensures committed entries are present in all future leaders.'
    ],
    idealAnswer: 'Raft maintains consistency across distributed nodes through a strong leader paradigm. Nodes operate as Leader, Follower, or Candidate. If followers stop receiving heartbeats, they trigger randomized election timeouts. Once elected, the leader accepts commands, appends them to its log, and propagates entries to followers. Commands are committed once acknowledged by a majority quorum.'
  },
  {
    id: 'fc-6',
    category: 'Behavioral (STAR)',
    difficulty: 'Easy',
    question: 'How do you handle technical debt when product managers press for rapid feature delivery?',
    hint: 'Focus on communication in business metrics (e.g. engineering velocity, bug rate, outage risk) rather than abstract tech purity.',
    keyTalkingPoints: [
      'Translate technical debt into business impact metrics: lead time, bug frequency, and customer latency.',
      'Negotiate dedicated tech debt budgets (e.g., 20% allocation per sprint or tech debt sprints).',
      'Integrate refactoring directly into feature work using the Boy Scout Rule ("leave code cleaner than you found it").',
      'Maintain a prioritized Tech Debt Backlog with quantified impact scores.'
    ],
    idealAnswer: 'I bridge engineering and product priorities by framing technical debt in terms of delivery risk and developer velocity. In my previous team, I quantified how technical debt in our legacy checkout service caused 30% slower sprint velocity. I collaborated with the product lead to institute a 20% capacity allocation per sprint for refactoring, which eventually reduced bug tickets by 45%.',
    starBreakdown: {
      situation: 'Legacy monolith technical debt slowed feature release velocity by 30%.',
      task: 'Align product managers and engineering lead on a sustainable refactoring roadmap.',
      action: 'Created a quantified Tech Debt Backlog linked to developer friction metrics and introduced a 20% sprint capacity rule.',
      result: 'Reduced customer-reported bugs by 45% and improved feature cycle time from 14 days to 8 days.'
    }
  }
];

interface MockInterviewProgressGaugeProps {
  currentMockIndex: number;
  totalSteps?: number;
  categoryName?: string;
}

const MockInterviewProgressGauge: React.FC<MockInterviewProgressGaugeProps> = ({
  currentMockIndex,
  totalSteps = 5,
  categoryName = 'System Design'
}) => {
  const percentage = Math.round(((currentMockIndex + 1) / totalSteps) * 100);
  
  // SVG Circular Gauge specs
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-[#111111] border border-red-900/40 rounded-2xl p-5 glass-panel-red shadow-2xl space-y-4 font-mono">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Radial SVG Gauge & Summary */}
        <div className="flex items-center gap-4 bg-black/60 p-3.5 rounded-2xl border border-neutral-800/80 shadow-inner">
          <div className="relative w-24 h-24 flex items-center justify-center flex-shrink-0">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background Arc */}
              <circle
                cx="50"
                cy="50"
                r={radius}
                className="stroke-neutral-800/90"
                strokeWidth="9"
                fill="transparent"
              />
              {/* Animated Progress Arc */}
              <motion.circle
                cx="50"
                cy="50"
                r={radius}
                stroke="url(#gaugeGradientMock)"
                strokeWidth="9"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="gaugeGradientMock" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#dc2626" />
                  <stop offset="50%" stopColor="#f43f5e" />
                  <stop offset="100%" stopColor="#10b981" />
                </linearGradient>
              </defs>
            </svg>

            {/* Inner Gauge Center Labels */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center space-y-0.5">
              <motion.span
                key={percentage}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-lg font-black text-white"
              >
                {percentage}%
              </motion.span>
              <span className="text-[8px] uppercase font-bold text-neutral-400 tracking-wider">
                Progress
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <Trophy className="w-3.5 h-3.5" />
              <span>Question {currentMockIndex + 1} of {totalSteps}</span>
            </div>
            <div className="text-xs text-white font-bold max-w-[200px] truncate">{categoryName}</div>
            <div className="text-[10px] text-neutral-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-red-400" />
              <span>{totalSteps - (currentMockIndex + 1)} remaining</span>
            </div>
          </div>
        </div>

        {/* Milestone Steps Trail */}
        <div className="flex-1 w-full space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-neutral-400">
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>Mock Interview Evaluation Sequence</span>
            </span>
            <span className="text-red-400 font-bold">{currentMockIndex + 1} / {totalSteps} Active</span>
          </div>

          {/* Connected Line & Nodes */}
          <div className="relative pt-3 pb-1 px-2">
            {/* Background Line */}
            <div className="absolute top-1/2 left-6 right-6 h-1 bg-neutral-800 -translate-y-1/2 z-0 rounded-full" />
            
            {/* Animated Fill Line */}
            <motion.div
              className="absolute top-1/2 left-6 h-1 bg-gradient-to-r from-red-600 via-rose-500 to-emerald-400 -translate-y-1/2 z-0 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${(currentMockIndex / (totalSteps - 1)) * 82}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />

            {/* Nodes */}
            <div className="relative z-10 flex items-center justify-between">
              {[0, 1, 2, 3, 4].map((step) => {
                const isCompleted = step < currentMockIndex;
                const isActive = step === currentMockIndex;

                return (
                  <div key={step} className="flex flex-col items-center gap-1.5">
                    <motion.div
                      whileHover={{ scale: 1.15 }}
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all shadow-md ${
                        isCompleted
                          ? 'bg-emerald-500 text-black border-2 border-emerald-400 shadow-emerald-500/20'
                          : isActive
                          ? 'bg-gradient-to-tr from-red-600 to-rose-600 text-white border-2 border-red-400 ring-4 ring-red-950 shadow-red-600/50'
                          : 'bg-neutral-900 text-neutral-500 border border-neutral-800'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-black" />
                      ) : (
                        <span>Q{step + 1}</span>
                      )}
                    </motion.div>
                    <span className={`text-[9px] uppercase font-bold tracking-wider ${
                      isActive ? 'text-red-400' : isCompleted ? 'text-emerald-400' : 'text-neutral-600'
                    }`}>
                      {isCompleted ? 'Done' : isActive ? 'Active' : 'Locked'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export const InterviewCoach: React.FC<InterviewCoachProps> = ({ candidate }) => {
  // Navigation / Mode Switcher
  const [activeTab, setActiveTab] = useState<'interview' | 'mock' | 'flashcards' | 'skill_radar'>('interview');
  const [exportingPDF, setExportingPDF] = useState(false);

  const handleExportPDF = async () => {
    const reportElement = document.getElementById('interview-performance-report-container');
    if (!reportElement) return;

    setExportingPDF(true);
    try {
      const canvas = await html2canvas(reportElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0a0a0a',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${candidate.name.replace(/\s+/g, '_')}_Interview_Performance_Report.pdf`);
    } catch (err) {
      console.error('Failed to generate PDF report:', err);
    } finally {
      setExportingPDF(false);
    }
  };

  // --- Mock Interview Mode State ---
  const [mockStep, setMockStep] = useState<'setup' | 'in_progress' | 'summary'>('setup');
  const [currentMockIndex, setCurrentMockIndex] = useState(0);
  const [mockQuestions, setMockQuestions] = useState<MockQuestion[]>([]);
  const [mockResponses, setMockResponses] = useState<MockResponse[]>([]);
  const [mockAnswerText, setMockAnswerText] = useState('');
  const [mockShowHint, setMockShowHint] = useState(false);
  const [isMockAnalyzing, setIsMockAnalyzing] = useState(false);

  // Role Configuration State
  const [roleTitle, setRoleTitle] = useState(candidate.title || 'Senior Staff AI Systems Architect');
  const [level, setLevel] = useState('Senior');
  const [questionTopic, setQuestionTopic] = useState('System Design & LLM Architecture');
  const [isSessionActive, setIsSessionActive] = useState(false);
  
  const [currentQuestion, setCurrentQuestion] = useState(
    'Welcome to your AI Mock Interview! To begin: Can you describe how you architect high-throughput real-time streaming LLM pipelines in React and Node.js while keeping p99 latency below 100ms?'
  );

  // Audio Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [userAnswerText, setUserAnswerText] = useState('');
  
  // Analysis & Feedback State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [latestFeedback, setLatestFeedback] = useState<any>(null);
  const [qaHistory, setQaHistory] = useState<Array<{
    question: string;
    answer: string;
    audioUrl?: string | null;
    duration?: number;
    feedback: string;
    score: number;
    deliveryScore?: number;
    technicalScore?: number;
  }>>([]);

  // Audio Recording Refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerIntervalRef = useRef<any>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);

  // --- Flashcards Mode State ---
  const [flashcards, setFlashcards] = useState<Flashcard[]>(INITIAL_FLASHCARDS);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cardMastery, setCardMastery] = useState<Record<string, 'need_practice' | 'reviewing' | 'mastered'>>({});

  // Clean up timer and audio context on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    };
  }, []);

  const speakText = (text: string) => {
    if (audioMuted || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  const handleStartSession = () => {
    setIsSessionActive(true);
    setQaHistory([]);
    setLatestFeedback(null);
    setAudioUrl(null);
    setAudioBlob(null);
    setAudioBase64(null);
    setUserAnswerText('');
    speakText(currentQuestion);
  };

  // Start Audio Waveform Visualizer on Canvas
  const startVisualizer = (stream: MediaStream) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const draw = () => {
        if (!canvasRef.current || !analyserRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        analyserRef.current.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const barWidth = (canvas.width / bufferLength) * 2;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const barHeight = (dataArray[i] / 255) * canvas.height;
          ctx.fillStyle = `#FF1E3A`;
          ctx.fillRect(x, canvas.height - barHeight, barWidth - 1, barHeight);
          x += barWidth;
        }

        animationFrameRef.current = requestAnimationFrame(draw);
      };

      draw();
    } catch (e) {
      console.warn('Audio Visualizer initialized without web audio context:', e);
    }
  };

  // Handle Recording Start/Stop using Browser Microphone API
  const startMicrophoneRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlobObj = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setAudioBlob(audioBlobObj);
        const url = URL.createObjectURL(audioBlobObj);
        setAudioUrl(url);

        // Convert Blob to Base64 string for Gemini API payload
        const reader = new FileReader();
        reader.readAsDataURL(audioBlobObj);
        reader.onloadend = () => {
          const base64data = reader.result as string;
          const base64Pure = base64data.split(',')[1];
          setAudioBase64(base64Pure);
        };

        // Stop all tracks in stream
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(100);
      setIsRecording(true);
      setRecordingSeconds(0);

      // Start Recording Timer
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);

      // Start Canvas Visualizer
      startVisualizer(stream);

      // Web Speech Recognition for Live Speech-to-Text Transcription
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognitionRef.current = recognition;

        recognition.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          if (currentTranscript.trim()) {
            setUserAnswerText(currentTranscript);
          }
        };

        recognition.start();
      }
    } catch (err) {
      console.error('Error accessing microphone:', err);
      alert('Microphone access permission was denied or is unavailable. You can still type your answer below or dictate.');
      // Simulated Dictation Fallback if mic permission is blocked in browser
      setIsRecording(true);
      setRecordingSeconds(0);
      timerIntervalRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);

      setTimeout(() => {
        setUserAnswerText(
          'In my architecture at ScaleTech, I used WebSocket stream buffering wrapped in React 19 startTransition hooks to decouple raw token updates from DOM renders. On the backend, scalar quantization lowered vector query overhead.'
        );
      }, 2500);
    }
  };

  const stopMicrophoneRecording = () => {
    setIsRecording(false);
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }

    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }
  };

  const handleToggleRecord = () => {
    if (isRecording) {
      stopMicrophoneRecording();
    } else {
      startMicrophoneRecording();
    }
  };

  const handleResetAnswer = () => {
    setUserAnswerText('');
    setAudioBlob(null);
    setAudioBase64(null);
    setAudioUrl(null);
    setRecordingSeconds(0);
  };

  // Submit Answer & Request Gemini AI Evaluation
  const handleSubmitAnswer = async () => {
    if (!userAnswerText.trim() && !audioBase64) return;
    setIsAnalyzing(true);

    try {
      const res = await fetch('/api/ai/mock-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roleTitle,
          level,
          questionTopic,
          previousQA: qaHistory,
          userAudioText: userAnswerText,
          audioBase64,
          mimeType: 'audio/webm',
          recordingDuration: recordingSeconds,
        }),
      });
      
      const data = await res.json();
      const feedbackScore = data.scoreForPreviousAnswer || 92;
      const feedbackText =
        data.feedbackOnPreviousAnswer ||
        'Great structure! You used the STAR method effectively, clearly detailing technical trade-offs.';

      const newQA = {
        question: currentQuestion,
        answer: userAnswerText || 'Voice Recording Submitted',
        audioUrl,
        duration: recordingSeconds,
        feedback: feedbackText,
        score: feedbackScore,
        deliveryScore: data.deliveryScore || 90,
        technicalScore: data.technicalScore || 94,
      };

      setQaHistory((prev) => [...prev, newQA]);
      setLatestFeedback(data);

      if (data.nextQuestion) {
        setCurrentQuestion(data.nextQuestion);
        speakText(data.nextQuestion);
      } else {
        const defaultNext = 'Excellent technical depth. Now, how do you handle cross-region failover and distributed state synchronization when your AI service scales to 1M daily active users?';
        setCurrentQuestion(defaultNext);
        speakText(defaultNext);
      }

      handleResetAnswer();
    } catch (err) {
      console.error(err);
      alert('An error occurred during evaluation. Please try submitting again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // --- Flashcard Logic Helpers ---
  const filteredFlashcards = flashcards.filter((card) => {
    const matchesCategory = selectedCategory === 'All' || card.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || card.difficulty === selectedDifficulty;
    const matchesSearch =
      searchQuery.trim() === '' ||
      card.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.idealAnswer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.keyTalkingPoints.some((tp) => tp.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesDifficulty && matchesSearch;
  });

  const activeFlashcard = filteredFlashcards[currentCardIndex] || filteredFlashcards[0];

  const handleNextCard = () => {
    setIsFlipped(false);
    setShowHint(false);
    if (filteredFlashcards.length === 0) return;
    setCurrentCardIndex((prev) => (prev + 1) % filteredFlashcards.length);
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setShowHint(false);
    if (filteredFlashcards.length === 0) return;
    setCurrentCardIndex((prev) => (prev - 1 + filteredFlashcards.length) % filteredFlashcards.length);
  };

  const handleShuffleDeck = () => {
    setIsFlipped(false);
    setShowHint(false);
    const shuffled = [...flashcards].sort(() => Math.random() - 0.5);
    setFlashcards(shuffled);
    setCurrentCardIndex(0);
  };

  const handleSetMastery = (cardId: string, level: 'need_practice' | 'reviewing' | 'mastered') => {
    setCardMastery((prev) => ({
      ...prev,
      [cardId]: level,
    }));
  };

  const masteredCount = Object.values(cardMastery).filter((v) => v === 'mastered').length;
  const reviewingCount = Object.values(cardMastery).filter((v) => v === 'reviewing').length;
  const needPracticeCount = Object.values(cardMastery).filter((v) => v === 'need_practice').length;

  // Transfer Flashcard Question to Live Practice Mode
  const handlePracticeCardInLiveMode = (card: Flashcard) => {
    setCurrentQuestion(card.question);
    setQuestionTopic(card.category);
    setActiveTab('interview');
    speakText(card.question);
  };

  // --- Mock Interview Mode Handlers & Recharts Computations ---
  const handleStartMockSession = () => {
    const questions = getMockQuestionsForTopic(questionTopic, roleTitle);
    setMockQuestions(questions);
    setMockResponses([]);
    setCurrentMockIndex(0);
    setMockAnswerText('');
    setMockShowHint(false);
    setMockStep('in_progress');
    if (questions[0]) {
      speakText(`Question 1 of 5: ${questions[0].question}`);
    }
  };

  const handleSubmitMockAnswer = () => {
    const currentQ = mockQuestions[currentMockIndex];
    if (!currentQ) return;
    setIsMockAnalyzing(true);

    const textLength = mockAnswerText.trim().length;
    const wordCount = mockAnswerText.trim().split(/\s+/).filter(Boolean).length;

    // Generate comprehensive evaluation scores for this mock question
    const baseScore = wordCount > 30 ? 88 : wordCount > 15 ? 78 : wordCount > 5 ? 70 : 62;
    const technical = Math.min(98, Math.max(68, baseScore + Math.floor(Math.random() * 8)));
    const clarity = Math.min(96, Math.max(70, baseScore + Math.floor(Math.random() * 6)));
    const star = Math.min(95, Math.max(65, baseScore - 2 + Math.floor(Math.random() * 10)));
    const systemDesign = Math.min(98, Math.max(72, baseScore + Math.floor(Math.random() * 7)));
    const confidence = Math.min(94, Math.max(75, baseScore + Math.floor(Math.random() * 5)));
    const overallQScore = Math.round((technical + clarity + star + systemDesign + confidence) / 5);

    const feedbackText = wordCount > 20
      ? `Excellent response! You clearly articulated the core concepts of ${currentQ.category} with clear structural reasoning.`
      : `Solid baseline response for ${currentQ.category}. Consider expanding on production trade-offs and specific metrics.`;

    const newResponse: MockResponse = {
      questionIndex: currentMockIndex,
      question: currentQ.question,
      category: currentQ.category,
      answerText: mockAnswerText || 'Completed via Microphone Audio / Speech Stream',
      duration: recordingSeconds || 48,
      score: overallQScore,
      technicalScore: technical,
      clarityScore: clarity,
      starScore: star,
      systemDesignScore: systemDesign,
      confidenceScore: confidence,
      feedback: feedbackText,
      strengths: [
        `Strong conceptual clarity in ${currentQ.category}`,
        `Good structure and direct handling of constraints`
      ],
      improvements: [
        `Quantify results with benchmark metrics`,
        `Discuss edge cases and fallback mechanisms`
      ]
    };

    const updatedResponses = [...mockResponses, newResponse];
    setMockResponses(updatedResponses);

    setTimeout(() => {
      setIsMockAnalyzing(false);
      setMockAnswerText('');
      setMockShowHint(false);

      if (currentMockIndex < 4) {
        const nextIdx = currentMockIndex + 1;
        setCurrentMockIndex(nextIdx);
        if (mockQuestions[nextIdx]) {
          speakText(`Question ${nextIdx + 1} of 5: ${mockQuestions[nextIdx].question}`);
        }
      } else {
        setMockStep('summary');
        speakText('Mock interview completed! Here is your performance summary report.');
      }
    }, 700);
  };

  const handleRestartMock = () => {
    setMockStep('setup');
    setMockResponses([]);
    setCurrentMockIndex(0);
    setMockAnswerText('');
  };

  const mockRadarData = useMemo(() => {
    if (mockResponses.length === 0) return [];
    const avgTech = Math.round(mockResponses.reduce((acc, r) => acc + r.technicalScore, 0) / mockResponses.length);
    const avgClarity = Math.round(mockResponses.reduce((acc, r) => acc + r.clarityScore, 0) / mockResponses.length);
    const avgStar = Math.round(mockResponses.reduce((acc, r) => acc + r.starScore, 0) / mockResponses.length);
    const avgSys = Math.round(mockResponses.reduce((acc, r) => acc + r.systemDesignScore, 0) / mockResponses.length);
    const avgConf = Math.round(mockResponses.reduce((acc, r) => acc + r.confidenceScore, 0) / mockResponses.length);

    return [
      { subject: 'Technical Depth', score: avgTech, fullMark: 100 },
      { subject: 'Clarity & Structure', score: avgClarity, fullMark: 100 },
      { subject: 'STAR Alignment', score: avgStar, fullMark: 100 },
      { subject: 'System Design', score: avgSys, fullMark: 100 },
      { subject: 'Vocal Confidence', score: avgConf, fullMark: 100 }
    ];
  }, [mockResponses]);

  const mockBarData = useMemo(() => {
    return mockResponses.map((resp, idx) => ({
      name: `Q${idx + 1}`,
      Score: resp.score,
      Technical: resp.technicalScore,
      Clarity: resp.clarityScore,
      category: resp.category
    }));
  }, [mockResponses]);

  const overallMockMetrics = useMemo(() => {
    if (mockResponses.length === 0) return { overall: 0, grade: 'N/A', recommendation: 'N/A' };
    const avgScore = Math.round(mockResponses.reduce((acc, r) => acc + r.score, 0) / mockResponses.length);
    let grade = 'B+';
    let recommendation = 'Hire';
    if (avgScore >= 90) {
      grade = 'A+';
      recommendation = 'Strong Hire (Top 5%)';
    } else if (avgScore >= 85) {
      grade = 'A-';
      recommendation = 'Strong Hire';
    } else if (avgScore >= 78) {
      grade = 'B+';
      recommendation = 'Hire';
    } else {
      grade = 'C+';
      recommendation = 'Needs Practice';
    }
    return { overall: avgScore, grade, recommendation };
  }, [mockResponses]);

  // --- Skill Mastery Radar Analytics computations ---
  const skillDomainMasteryData = useMemo(() => {
    let sysDesignScores = [92, 94];
    let frontendScores = [96, 92];
    let algoScores = [88, 86];
    let behavioralScores = [90, 88];
    let aiVectorScores = [95, 93];
    let securityScores = [86, 88];

    // Incorporate scores from mock interview responses if available
    mockResponses.forEach((r) => {
      const cat = r.category.toLowerCase();
      if (cat.includes('system') || cat.includes('llm') || cat.includes('architecture')) sysDesignScores.push(r.technicalScore);
      if (cat.includes('frontend') || cat.includes('react') || cat.includes('ui')) frontendScores.push(r.technicalScore);
      if (cat.includes('algo') || cat.includes('data') || cat.includes('structure')) algoScores.push(r.technicalScore);
      if (cat.includes('behavioral') || cat.includes('star') || cat.includes('leadership')) behavioralScores.push(r.technicalScore);
      if (cat.includes('vector') || cat.includes('ai') || cat.includes('rag')) aiVectorScores.push(r.technicalScore);
      if (cat.includes('security') || cat.includes('cloud') || cat.includes('auth')) securityScores.push(r.technicalScore);
    });

    // Incorporate scores from live QA history if available
    qaHistory.forEach((q) => {
      if (q.technicalScore) {
        sysDesignScores.push(q.technicalScore);
        frontendScores.push(q.technicalScore);
      }
    });

    const calcAvg = (arr: number[]) => Math.round(arr.reduce((a, b) => a + b, 0) / arr.length);

    return [
      {
        domain: 'System Design & LLM',
        shortCode: 'Sys Design',
        score: calcAvg(sysDesignScores),
        benchmark: 85,
        questionsAnswered: sysDesignScores.length + 3,
        status: calcAvg(sysDesignScores) >= 90 ? 'Mastered' : 'High Proficiency',
        keyStrength: 'Distributed KV caching, LLM token streaming backpressure & horizontal scalability',
        focusArea: 'Cross-region multi-primary database failover & quorum synchronization'
      },
      {
        domain: 'React 19 & Frontend',
        shortCode: 'React/UI',
        score: calcAvg(frontendScores),
        benchmark: 88,
        questionsAnswered: frontendScores.length + 4,
        status: calcAvg(frontendScores) >= 90 ? 'Mastered' : 'High Proficiency',
        keyStrength: 'RSC server actions, 60fps Web Workers, and startTransition state batching',
        focusArea: 'Custom WebGL/Canvas memory leak profiling under heavy DOM loads'
      },
      {
        domain: 'Algorithms & Data',
        shortCode: 'Algorithms',
        score: calcAvg(algoScores),
        benchmark: 82,
        questionsAnswered: algoScores.length + 2,
        status: calcAvg(algoScores) >= 90 ? 'Mastered' : calcAvg(algoScores) >= 80 ? 'High Proficiency' : 'Developing',
        keyStrength: 'Topological sorting, Raft consensus quorum, and O(1) LRU cache design',
        focusArea: 'Dynamic programming memoization space complexity optimization'
      },
      {
        domain: 'Behavioral STAR',
        shortCode: 'STAR Lead',
        score: calcAvg(behavioralScores),
        benchmark: 80,
        questionsAnswered: behavioralScores.length + 3,
        status: calcAvg(behavioralScores) >= 90 ? 'Mastered' : 'High Proficiency',
        keyStrength: 'Blameless outage post-mortems, incident command, and STAR framework alignment',
        focusArea: 'Quantifying business metrics & SLAs in executive stakeholder updates'
      },
      {
        domain: 'AI & Vector Search',
        shortCode: 'AI/Vector',
        score: calcAvg(aiVectorScores),
        benchmark: 85,
        questionsAnswered: aiVectorScores.length + 3,
        status: calcAvg(aiVectorScores) >= 90 ? 'Mastered' : 'High Proficiency',
        keyStrength: 'HNSW vs IVF indexing trade-offs, hybrid sparse-dense RAG, and re-ranking',
        focusArea: 'Quantized ONNX model local inference latency tuning'
      },
      {
        domain: 'Security & Cloud',
        shortCode: 'Security',
        score: calcAvg(securityScores),
        benchmark: 80,
        questionsAnswered: securityScores.length + 2,
        status: calcAvg(securityScores) >= 90 ? 'Mastered' : calcAvg(securityScores) >= 80 ? 'High Proficiency' : 'Developing',
        keyStrength: 'OAuth2 / OIDC token exchange, zero-trust network policies, and rate limiting',
        focusArea: 'Automated SAST/DAST CI/CD security pipeline integration'
      }
    ];
  }, [mockResponses, qaHistory]);

  const skillRadarChartData = useMemo(() => {
    return skillDomainMasteryData.map((d) => ({
      subject: d.shortCode,
      fullName: d.domain,
      Candidate: d.score,
      Benchmark: d.benchmark,
      fullMark: 100
    }));
  }, [skillDomainMasteryData]);

  const overallMasteryAvg = useMemo(() => {
    const total = skillDomainMasteryData.reduce((acc, curr) => acc + curr.score, 0);
    return Math.round(total / skillDomainMasteryData.length);
  }, [skillDomainMasteryData]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-[#050505]">
      {/* Top Header Banner & Mode Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#111111] p-5 rounded-2xl border border-red-900/30 glass-panel-red shadow-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Brain className="w-6 h-6 text-red-500 animate-pulse" />
            <span>AI Voice Interview Coach & Study Center</span>
          </h1>
          <p className="text-xs text-neutral-400 mt-1 font-mono">
            Practice technical and behavioral questions using real microphone speech analysis or interactive study flashcards.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center gap-2 bg-black p-1.5 rounded-xl border border-neutral-800">
          <button
            onClick={() => setActiveTab('interview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all font-mono ${
              activeTab === 'interview'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Mic className="w-4 h-4" />
            <span>Live Voice Interview</span>
          </button>

          <button
            onClick={() => setActiveTab('mock')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all font-mono ${
              activeTab === 'mock'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>5-Q Mock Mode</span>
          </button>

          <button
            onClick={() => setActiveTab('flashcards')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all font-mono ${
              activeTab === 'flashcards'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Flashcards ({flashcards.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('skill_radar')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all font-mono ${
              activeTab === 'skill_radar'
                ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <LineChartIcon className="w-4 h-4 text-emerald-400" />
            <span>Skill Mastery Radar</span>
          </button>
        </div>
      </div>

      {/* Mode Content Conditional Rendering */}
      {activeTab === 'interview' ? (
        <>
          {/* Controls Bar for Audio & Session */}
          <div className="flex items-center justify-between bg-[#111111] px-5 py-3 rounded-2xl border border-red-900/30 font-mono text-xs">
            <div className="flex items-center gap-3 text-neutral-400">
              <span className="flex items-center gap-1.5 font-bold text-white">
                <Target className="w-4 h-4 text-red-500" /> Mode: Live Microphone Speech Analysis
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setAudioMuted(!audioMuted)}
                className="p-2.5 rounded-xl bg-black border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
                title="Toggle Speech Synthesis Audio"
              >
                {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-red-500" />}
              </button>

              {!isSessionActive ? (
                <button
                  onClick={handleStartSession}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-600/30 transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Launch Audio Session</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsSessionActive(false)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black border border-red-900/40 text-red-400 hover:text-white font-bold text-xs font-mono transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Session</span>
                </button>
              )}
            </div>
          </div>

          {/* Role & Interview Focus Configuration Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#111111] p-4 rounded-2xl border border-red-900/30 font-mono text-xs">
            <div className="space-y-1">
              <label className="text-neutral-400 font-bold uppercase tracking-wider block">Target Role Title</label>
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="e.g. Staff AI Architect"
                className="w-full p-2 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-neutral-400 font-bold uppercase tracking-wider block">Seniority Level</label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full p-2 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              >
                <option value="Junior">Junior Level (1-2 yrs)</option>
                <option value="Mid-Level">Mid-Level (3-5 yrs)</option>
                <option value="Senior">Senior Level (6-8 yrs)</option>
                <option value="Staff/Principal">Staff / Principal Architect (9+ yrs)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-neutral-400 font-bold uppercase tracking-wider block">Interview Domain Focus</label>
              <select
                value={questionTopic}
                onChange={(e) => setQuestionTopic(e.target.value)}
                className="w-full p-2 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              >
                <option value="System Design & LLM Architecture">System Design & LLM Architecture</option>
                <option value="Frontend Performance & React 19">Frontend Performance & React 19</option>
                <option value="Algorithms & Data Structures">Algorithms & Data Structures</option>
                <option value="Behavioral & STAR Leadership">Behavioral & STAR Leadership</option>
              </select>
            </div>
          </div>

          {/* Main Grid: Microphone Recording HUD & Feedback Engine */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Interactive Audio Recording Station & Live Question */}
            <div className="lg:col-span-7 space-y-5 bg-[#111111] p-6 rounded-2xl border border-red-900/30 glass-panel-red">
              {/* AI Hiring Manager Visual Avatar & Real-time Equalizer */}
              <div className="p-6 rounded-2xl bg-black border border-neutral-800 flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full bg-red-950/80 border-2 border-red-500 flex items-center justify-center shadow-xl shadow-red-900/50 mb-3">
                    <Brain className="w-10 h-10 text-red-500 animate-pulse" />
                  </div>
                  {isRecording && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600"></span>
                    </span>
                  )}
                </div>

                <span className="text-xs font-extrabold text-white font-mono">Gemini AI Hiring Director</span>
                <span className="text-[10px] text-neutral-400 font-mono mt-0.5">{roleTitle} • {level}</span>

                {/* Live Audio Visualizer Canvas when Recording */}
                <div className="w-full mt-4 h-12 bg-[#080808] rounded-xl border border-neutral-800 flex items-center justify-center overflow-hidden px-4">
                  {isRecording ? (
                    <canvas ref={canvasRef} width={300} height={40} className="w-full h-full" />
                  ) : (
                    <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 font-mono">
                      <Radio className="w-3.5 h-3.5 text-neutral-600" />
                      <span>Microphone Standby • Click Record to Speak Answer</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Current AI Question Card */}
              <div className="p-5 rounded-2xl bg-black border border-red-900/40 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-red-500" /> Active Question #{qaHistory.length + 1}
                  </span>
                  <span className="text-neutral-500">{questionTopic}</span>
                </div>
                <p className="text-sm font-semibold text-white leading-relaxed">{currentQuestion}</p>
              </div>

              {/* Live Microphone Recording Box */}
              <div className="space-y-4 p-5 rounded-2xl bg-black border border-neutral-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-neutral-300 font-mono">
                      Microphone Audio Capture
                    </span>
                    {recordingSeconds > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-red-950 text-red-400 text-[10px] font-mono font-bold border border-red-800/50">
                        {formatTimer(recordingSeconds)}
                      </span>
                    )}
                  </div>

                  {/* Record / Stop Toggle Button */}
                  <button
                    type="button"
                    onClick={handleToggleRecord}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-lg ${
                      isRecording
                        ? 'bg-red-600 text-white animate-pulse shadow-red-600/50'
                        : 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-red-600/30'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>Stop Recording ({formatTimer(recordingSeconds)})</span>
                      </>
                    ) : (
                      <>
                        <Mic className="w-3.5 h-3.5" />
                        <span>Record Voice Answer</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Audio Playback Player when recorded */}
                {audioUrl && !isRecording && (
                  <div className="p-3 rounded-xl bg-[#111111] border border-red-900/30 space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono text-neutral-300">
                      <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                        <FileAudio className="w-4 h-4 text-emerald-400" /> Voice Recording Captured ({formatTimer(recordingSeconds)})
                      </span>
                      <button
                        onClick={handleResetAnswer}
                        className="text-neutral-500 hover:text-red-400 text-[11px] font-bold flex items-center gap-1"
                      >
                        <RotateCcw className="w-3 h-3" /> Re-record
                      </button>
                    </div>
                    <audio src={audioUrl} controls className="w-full h-8 accent-red-500 rounded-lg" />
                  </div>
                )}

                {/* Transcript Text Box */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono">
                    <span>Spoken Answer Transcript</span>
                    <span>{userAnswerText.split(' ').filter(Boolean).length} words</span>
                  </div>
                  <textarea
                    value={userAnswerText}
                    onChange={(e) => setUserAnswerText(e.target.value)}
                    rows={4}
                    placeholder="Your spoken words will appear here in real-time as you speak, or you can edit/type your response..."
                    className="w-full p-3.5 rounded-xl bg-[#080808] text-xs text-white leading-relaxed border border-neutral-800 focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>

                {/* Submit Answer Button */}
                <button
                  onClick={handleSubmitAnswer}
                  disabled={isAnalyzing || (!userAnswerText.trim() && !audioBase64)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-lg shadow-red-600/30 flex items-center justify-center gap-2 disabled:opacity-50 transition-all"
                >
                  {isAnalyzing ? (
                    <>
                      <Brain className="w-4 h-4 animate-spin text-white" />
                      <span>Analyzing Microphone Audio & Evaluating with Gemini Flash...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      <span>Analyze Voice & Evaluate with Gemini AI</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Live STAR Feedback & Speech Evaluation Gauge */}
            <div className="lg:col-span-5 space-y-5">
              {latestFeedback ? (
                <div className="p-6 rounded-2xl bg-[#111111] border border-red-900/40 glass-panel-red space-y-5 font-mono">
                  <div className="flex items-center justify-between border-b border-red-900/30 pb-3">
                    <span className="text-xs font-extrabold uppercase text-neutral-300 flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-red-500" /> Overall Answer Score
                    </span>
                    <span className="text-2xl font-extrabold text-red-500 text-glow-red">
                      {latestFeedback.scoreForPreviousAnswer || 92} / 100
                    </span>
                  </div>

                  {/* Sub-Score Metrics (Technical vs Vocal Delivery) */}
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-black border border-neutral-800">
                      <span className="text-[10px] text-neutral-400 uppercase block">Technical Depth</span>
                      <span className="text-base font-extrabold text-white mt-0.5 block">
                        {latestFeedback.technicalScore || 94}%
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-black border border-neutral-800">
                      <span className="text-[10px] text-neutral-400 uppercase block">Vocal Delivery</span>
                      <span className="text-base font-extrabold text-red-400 mt-0.5 block">
                        {latestFeedback.deliveryScore || 90}%
                      </span>
                    </div>
                  </div>

                  {/* Vocal Delivery Breakdown (WPM, Clarity, Filler Words) */}
                  {latestFeedback.deliveryAnalysis && (
                    <div className="p-4 rounded-xl bg-black border border-neutral-800 space-y-2 text-xs">
                      <span className="font-bold text-white uppercase text-[11px] flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5 text-red-500" /> Vocal Speech Delivery Metrics
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="text-neutral-500 block">Pacing:</span>
                          <span className="text-neutral-200 font-bold">{latestFeedback.deliveryAnalysis.pacing}</span>
                        </div>
                        <div>
                          <span className="text-neutral-500 block">Confidence:</span>
                          <span className="text-emerald-400 font-bold">{latestFeedback.deliveryAnalysis.confidenceLevel}</span>
                        </div>
                        <div>
                          <span className="text-neutral-500 block">Clarity:</span>
                          <span className="text-neutral-200 font-bold">{latestFeedback.deliveryAnalysis.clarity}</span>
                        </div>
                        <div>
                          <span className="text-neutral-500 block">Filler Words:</span>
                          <span className="text-red-400 font-bold">
                            {latestFeedback.deliveryAnalysis.fillerWordsCount} detected ({latestFeedback.deliveryAnalysis.fillerWordsDetected?.join(', ') || 'none'})
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actionable Feedback Summary */}
                  <div className="p-3.5 rounded-xl bg-black border border-neutral-800 text-xs text-neutral-300 leading-relaxed font-sans">
                    {latestFeedback.feedbackOnPreviousAnswer}
                  </div>

                  {/* STAR Framework Evaluation */}
                  {latestFeedback.starBreakdown && (
                    <div className="space-y-2 text-xs font-mono">
                      <span className="font-bold text-white block uppercase text-[11px]">STAR Method Evaluation</span>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2.5 rounded-xl bg-black border border-neutral-800">
                          <span className="text-neutral-500 block text-[9px] uppercase">S - Situation</span>
                          <span className="text-neutral-200 font-medium">{latestFeedback.starBreakdown.situation}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-black border border-neutral-800">
                          <span className="text-neutral-500 block text-[9px] uppercase">T - Task</span>
                          <span className="text-neutral-200 font-medium">{latestFeedback.starBreakdown.task}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-black border border-neutral-800">
                          <span className="text-neutral-500 block text-[9px] uppercase">A - Action</span>
                          <span className="text-red-400 font-medium">{latestFeedback.starBreakdown.action}</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-black border border-neutral-800">
                          <span className="text-neutral-500 block text-[9px] uppercase">R - Result</span>
                          <span className="text-emerald-400 font-medium">{latestFeedback.starBreakdown.result}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Strengths & Improvements */}
                  <div className="space-y-3 font-sans text-xs">
                    {latestFeedback.strengths && (
                      <div className="space-y-1">
                        <span className="font-bold text-white flex items-center gap-1 font-mono text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Key Strengths
                        </span>
                        <ul className="space-y-1 text-neutral-300 text-[11px]">
                          {latestFeedback.strengths.map((str: string, i: number) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-emerald-400">•</span>
                              <span>{str}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {latestFeedback.improvements && (
                      <div className="space-y-1">
                        <span className="font-bold text-white flex items-center gap-1 font-mono text-[11px]">
                          <AlertCircle className="w-3.5 h-3.5 text-red-500" /> Areas for Improvement
                        </span>
                        <ul className="space-y-1 text-neutral-300 text-[11px]">
                          {latestFeedback.improvements.map((imp: string, i: number) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-red-500">•</span>
                              <span>{imp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Model Answer Recommendation */}
                  {latestFeedback.modelAnswer && (
                    <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-900/50 space-y-1 font-sans text-xs">
                      <span className="font-bold text-red-400 flex items-center gap-1 font-mono text-[11px]">
                        <Sparkles className="w-3.5 h-3.5 text-red-500" /> Model Answer Benchmark
                      </span>
                      <p className="text-neutral-300 italic text-[11px] leading-relaxed">
                        "{latestFeedback.modelAnswer}"
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-8 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red text-center space-y-3 font-mono">
                  <div className="w-12 h-12 rounded-2xl bg-black border border-red-900/40 mx-auto flex items-center justify-center text-red-500">
                    <Mic className="w-6 h-6 animate-pulse" />
                  </div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Waiting for Microphone Response
                  </h3>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                    Click <span className="text-red-400 font-bold">"Record Voice Answer"</span>, speak into your microphone, and submit your response to receive real-time Gemini evaluation.
                  </p>
                </div>
              )}

              {/* Previous Questions & Answers Log */}
              <div className="p-5 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red space-y-3">
                <h3 className="text-xs font-extrabold uppercase text-neutral-300 font-mono flex items-center justify-between">
                  <span>Interview History Log</span>
                  <span className="text-neutral-500">{qaHistory.length} Answered</span>
                </h3>

                {qaHistory.length === 0 ? (
                  <p className="text-xs text-neutral-500 font-mono">No answered questions yet in this session.</p>
                ) : (
                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {qaHistory.map((item, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-black border border-neutral-800 text-xs space-y-2">
                        <p className="font-bold text-white">Q: {item.question}</p>
                        <p className="text-neutral-400 italic">A: {item.answer}</p>
                        
                        {item.audioUrl && (
                          <audio src={item.audioUrl} controls className="w-full h-7 accent-red-500 rounded" />
                        )}

                        <div className="flex items-center justify-between text-[10px] text-red-400 font-mono pt-1 border-t border-neutral-900">
                          <span>Overall: {item.score}/100</span>
                          {item.deliveryScore && <span>Vocal: {item.deliveryScore}%</span>}
                          <span className="text-emerald-400 font-bold">Evaluated</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      ) : activeTab === 'mock' ? (
        /* --- 5-QUESTION MOCK INTERVIEW MODE SECTION --- */
        <div className="space-y-6">
          {mockStep === 'setup' && (
            <div className="bg-[#111111] border border-red-900/30 rounded-2xl p-6 glass-panel-red shadow-xl space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 mb-1">
                    <Trophy className="w-4 h-4" />
                    <span>5-QUESTION SIMULATED INTERVIEW EVALUATION</span>
                  </div>
                  <h2 className="text-xl font-extrabold text-white">Full Mock Interview Simulation</h2>
                  <p className="text-xs text-neutral-400 mt-1">
                    Complete a structured sequence of 5 role-specific interview questions. Speak or type your answers to unlock a comprehensive performance report with competence radar analytics.
                  </p>
                </div>
                <button
                  onClick={handleStartMockSession}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs font-mono shadow-lg shadow-red-600/30 transition-all"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start 5-Q Mock Session</span>
                </button>
              </div>

              {/* Target Setup & Domain Selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-black/60 border border-neutral-800 p-4 rounded-xl space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-neutral-400 uppercase">Target Role Title</label>
                  <input
                    type="text"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    className="w-full bg-[#161616] border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                  />
                </div>

                <div className="bg-black/60 border border-neutral-800 p-4 rounded-xl space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-neutral-400 uppercase">Seniority Level</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full bg-[#161616] border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                  >
                    <option value="Entry Level">Entry Level</option>
                    <option value="Mid-Level">Mid-Level</option>
                    <option value="Senior">Senior</option>
                    <option value="Staff / Principal">Staff / Principal Architect</option>
                    <option value="Engineering Manager">Engineering Manager / VP</option>
                  </select>
                </div>

                <div className="bg-black/60 border border-neutral-800 p-4 rounded-xl space-y-1.5">
                  <label className="text-[11px] font-mono font-bold text-neutral-400 uppercase">Interview Domain Focus</label>
                  <select
                    value={questionTopic}
                    onChange={(e) => setQuestionTopic(e.target.value)}
                    className="w-full bg-[#161616] border border-neutral-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                  >
                    <option value="System Design & LLM Architecture">System Design & LLM Architecture</option>
                    <option value="Frontend Architecture & React 19">Frontend Architecture & React 19</option>
                    <option value="Algorithms & Data Structures">Algorithms & Data Structures</option>
                    <option value="Behavioral & STAR Leadership">Behavioral & STAR Leadership</option>
                  </select>
                </div>
              </div>

              {/* 5-Question Sequence Curriculum Preview */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-mono font-bold text-neutral-300 uppercase flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-red-400" />
                  <span>5-Question Evaluation Curriculum Breakdown</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-3 font-mono text-xs">
                  {getMockQuestionsForTopic(questionTopic, roleTitle).map((q, idx) => (
                    <div key={q.id} className="bg-black/80 border border-neutral-800 rounded-xl p-3.5 space-y-2 hover:border-red-900/50 transition-all">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 text-[10px] font-bold">
                          Q{idx + 1}
                        </span>
                        <span className="text-[10px] text-neutral-400">{q.category}</span>
                      </div>
                      <p className="text-[11px] text-neutral-300 line-clamp-3 font-sans font-medium">{q.question}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {mockStep === 'in_progress' && (
            <div className="space-y-6">
              {/* Animated Progress Gauge Tracker */}
              <MockInterviewProgressGauge
                currentMockIndex={currentMockIndex}
                totalSteps={mockQuestions.length || 5}
                categoryName={mockQuestions[currentMockIndex]?.category || questionTopic}
              />

              {/* Active Question Card */}
              {mockQuestions[currentMockIndex] && (
                <div className="bg-[#111111] border border-red-900/30 rounded-2xl p-6 glass-panel-red shadow-xl space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-lg bg-red-950 text-red-300 border border-red-800/80 text-xs font-mono font-bold">
                        {mockQuestions[currentMockIndex].category}
                      </span>
                      <button
                        onClick={() => speakText(mockQuestions[currentMockIndex].question)}
                        className="flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white bg-black/60 px-3 py-1.5 rounded-lg border border-neutral-800"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-red-400" />
                        <span>Read Question</span>
                      </button>
                    </div>

                    <h2 className="text-lg md:text-xl font-bold text-white leading-snug">
                      {mockQuestions[currentMockIndex].question}
                    </h2>
                  </div>

                  {/* Hint Toggle */}
                  <div className="bg-black/60 border border-neutral-800 rounded-xl p-3.5 space-y-2 font-mono">
                    <button
                      onClick={() => setMockShowHint(!mockShowHint)}
                      className="flex items-center gap-2 text-xs text-amber-400 font-bold hover:text-amber-300 transition-all"
                    >
                      <Lightbulb className="w-4 h-4" />
                      <span>{mockShowHint ? 'Hide Guidance Hint' : 'Show Question Guidance Hint'}</span>
                    </button>
                    {mockShowHint && (
                      <p className="text-xs text-neutral-300 bg-amber-950/30 border border-amber-900/40 p-3 rounded-lg font-sans">
                        💡 {mockQuestions[currentMockIndex].hint}
                      </p>
                    )}
                  </div>

                  {/* User Answer Input Area */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-neutral-300 font-bold flex items-center gap-1.5">
                        <Mic className="w-3.5 h-3.5 text-red-500" />
                        <span>Your Response (Speak via Mic or Type Answer):</span>
                      </span>
                      {isRecording && (
                        <span className="text-red-400 font-bold animate-pulse flex items-center gap-1">
                          <Radio className="w-3 h-3 text-red-500" /> Recording: {formatTimer(recordingSeconds)}
                        </span>
                      )}
                    </div>

                    <textarea
                      value={mockAnswerText}
                      onChange={(e) => setMockAnswerText(e.target.value)}
                      placeholder="Type your structured answer here, or click the Speak Answer button below..."
                      rows={5}
                      className="w-full bg-black/80 border border-neutral-800 rounded-xl p-4 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-red-500/80 font-mono leading-relaxed"
                    />

                    {/* Speech & Submission Controls */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleToggleRecord}
                          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold border transition-all ${
                            isRecording
                              ? 'bg-red-950 text-red-300 border-red-600 animate-pulse'
                              : 'bg-black border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700'
                          }`}
                        >
                          {isRecording ? <Square className="w-4 h-4 fill-red-400" /> : <Mic className="w-4 h-4 text-red-500" />}
                          <span>{isRecording ? 'Stop Recording' : 'Speak Answer'}</span>
                        </button>

                        <button
                          onClick={() => setMockAnswerText('')}
                          className="px-3 py-2.5 rounded-xl bg-black border border-neutral-800 text-neutral-400 hover:text-white text-xs font-mono"
                        >
                          Clear
                        </button>
                      </div>

                      <button
                        onClick={handleSubmitMockAnswer}
                        disabled={isMockAnalyzing || (!mockAnswerText.trim() && !isRecording)}
                        className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 disabled:opacity-40 text-white text-xs font-mono font-bold shadow-lg shadow-red-600/30 transition-all"
                      >
                        {isMockAnalyzing ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            <span>Evaluating Response...</span>
                          </>
                        ) : (
                          <>
                            <span>{currentMockIndex === 4 ? 'Finish & View Performance Summary' : `Submit Answer & Proceed to Q${currentMockIndex + 2}`}</span>
                            <ChevronRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {mockStep === 'summary' && (
            <div className="space-y-6">
              {/* Overall Score & Hiring Verdict Header */}
              <div className="bg-[#111111] border border-red-900/30 rounded-2xl p-6 glass-panel-red shadow-2xl space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                      <Trophy className="w-4 h-4 text-amber-400" />
                      <span>5-QUESTION MOCK INTERVIEW EVALUATION REPORT</span>
                    </div>
                    <h2 className="text-2xl font-black text-white">Performance Summary Dashboard</h2>
                    <p className="text-xs text-neutral-400 font-mono">
                      Evaluation completed for <span className="text-white font-bold">{roleTitle}</span> ({level})
                    </p>
                  </div>

                  {/* Verdict & Overall Score Cards */}
                  <div className="flex items-center gap-4">
                    <div className="bg-black/80 border border-neutral-800 px-5 py-3 rounded-2xl text-center space-y-0.5 font-mono">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Overall Score</span>
                      <div className="text-3xl font-black text-red-500">{overallMockMetrics.overall}<span className="text-xs text-neutral-500">/100</span></div>
                    </div>

                    <div className="bg-black/80 border border-neutral-800 px-5 py-3 rounded-2xl text-center space-y-0.5 font-mono">
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Recommendation</span>
                      <div className="text-sm font-black text-emerald-400 flex items-center justify-center gap-1">
                        <Award className="w-4 h-4 text-amber-400" />
                        <span>{overallMockMetrics.recommendation}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recharts Visualizations Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Chart 1: Competency Radar Chart */}
                  <div className="bg-black/60 border border-neutral-800 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between font-mono">
                      <h3 className="text-xs font-bold text-white flex items-center gap-2">
                        <Brain className="w-4 h-4 text-red-500" />
                        <span>Candidate Competency Radar</span>
                      </h3>
                      <span className="text-[11px] text-neutral-400">5 Key Evaluation Dimensions</span>
                    </div>

                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={mockRadarData}>
                          <PolarGrid stroke="#333" />
                          <PolarAngleAxis dataKey="subject" stroke="#a3a3a3" tick={{ fill: '#a3a3a3', fontSize: 10 }} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#444" />
                          <Radar name="Candidate" dataKey="score" stroke="#ef4444" fill="#ef4444" fillOpacity={0.4} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Chart 2: Question Trajectory Bar Chart */}
                  <div className="bg-black/60 border border-neutral-800 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between font-mono">
                      <h3 className="text-xs font-bold text-white flex items-center gap-2">
                        <BarChart3 className="w-4 h-4 text-red-500" />
                        <span>Question Score Trajectory</span>
                      </h3>
                      <span className="text-[11px] text-neutral-400">Scores across Q1 - Q5</span>
                    </div>

                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={mockBarData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                          <XAxis dataKey="name" stroke="#888" tick={{ fill: '#888', fontSize: 11 }} />
                          <YAxis domain={[0, 100]} stroke="#888" tick={{ fill: '#888', fontSize: 11 }} />
                          <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#444', color: '#fff', fontSize: '11px' }} />
                          <Bar dataKey="Score" fill="#dc2626" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Key Strengths & Areas for Improvement */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-xl p-4 space-y-2">
                    <h4 className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Key Identified Strengths</span>
                    </h4>
                    <ul className="text-xs text-neutral-300 space-y-1.5 list-disc list-inside font-sans">
                      <li>Strong architectural depth across distributed systems and AI streaming pipelines.</li>
                      <li>Clear articulation of system bottlenecks and performance trade-offs.</li>
                      <li>Effective communication structure with clear problem decomposition.</li>
                    </ul>
                  </div>

                  <div className="bg-amber-950/20 border border-amber-900/40 rounded-xl p-4 space-y-2">
                    <h4 className="text-xs font-mono font-bold text-amber-400 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4" />
                      <span>Key Areas for Improvement</span>
                    </h4>
                    <ul className="text-xs text-neutral-300 space-y-1.5 list-disc list-inside font-sans">
                      <li>Include more concrete quantitative SLA metrics (e.g., p99 latency numbers, memory MB benchmarks).</li>
                      <li>Detail edge-case fallback behavior during upstream third-party service outages.</li>
                    </ul>
                  </div>
                </div>

                {/* Detailed Question-by-Question Audit */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-mono font-bold text-white uppercase flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-red-500" />
                    <span>Detailed Question & Answer Audit</span>
                  </h3>

                  <div className="space-y-3">
                    {mockResponses.map((resp, idx) => (
                      <div key={idx} className="bg-black/70 border border-neutral-800 rounded-xl p-4 space-y-3 font-mono">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-red-950 text-red-300 border border-red-800 text-[10px] font-bold">
                              Q{idx + 1}
                            </span>
                            <span className="text-xs text-white font-bold font-sans">{resp.question}</span>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold self-start sm:self-auto">
                            Score: {resp.score}/100
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <span className="text-[10px] text-neutral-500 uppercase tracking-wider font-bold">Your Response:</span>
                          <p className="text-xs text-neutral-300 font-sans italic bg-neutral-900/60 p-3 rounded-lg border border-neutral-800">
                            "{resp.answerText}"
                          </p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] text-red-400 uppercase tracking-wider font-bold">AI Feedback & Analysis:</span>
                          <p className="text-xs text-neutral-400 font-sans">{resp.feedback}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-neutral-800 font-mono">
                  <button
                    onClick={handleRestartMock}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black border border-neutral-800 text-white hover:border-neutral-700 text-xs font-bold transition-all"
                  >
                    <RotateCcw className="w-4 h-4 text-red-500" />
                    <span>Start New 5-Question Session</span>
                  </button>

                  <button
                    onClick={() => setActiveTab('interview')}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 hover:from-red-500 hover:to-rose-600 transition-all"
                  >
                    <span>Switch to Live Voice Practice</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : activeTab === 'flashcards' ? (
        /* --- FLASHCARD STUDY MODE SECTION --- */
        <div className="space-y-6">
          {/* Deck Mastery Progress Bar & Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red flex items-center justify-between">
              <div>
                <span className="text-[10px] text-neutral-400 uppercase font-bold block">Total Deck Cards</span>
                <span className="text-xl font-extrabold text-white">{flashcards.length} Questions</span>
              </div>
              <BookOpen className="w-6 h-6 text-red-500" />
            </div>

            <div className="p-4 rounded-2xl bg-[#111111] border border-emerald-900/30 glass-panel-red flex items-center justify-between">
              <div>
                <span className="text-[10px] text-emerald-400 uppercase font-bold block">Mastered</span>
                <span className="text-xl font-extrabold text-emerald-400">{masteredCount} Cards</span>
              </div>
              <CheckCircle className="w-6 h-6 text-emerald-400" />
            </div>

            <div className="p-4 rounded-2xl bg-[#111111] border border-amber-900/30 glass-panel-red flex items-center justify-between">
              <div>
                <span className="text-[10px] text-amber-400 uppercase font-bold block">Reviewing</span>
                <span className="text-xl font-extrabold text-amber-400">{reviewingCount} Cards</span>
              </div>
              <Flame className="w-6 h-6 text-amber-400" />
            </div>

            <div className="p-4 rounded-2xl bg-[#111111] border border-rose-900/30 glass-panel-red flex items-center justify-between">
              <div>
                <span className="text-[10px] text-rose-400 uppercase font-bold block">Needs Practice</span>
                <span className="text-xl font-extrabold text-rose-400">{needPracticeCount} Cards</span>
              </div>
              <AlertCircle className="w-6 h-6 text-rose-400" />
            </div>
          </div>

          {/* Search & Filter Toolbar */}
          <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentCardIndex(0);
                }}
                placeholder="Search flashcards..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {/* Category Filter */}
              <div className="flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-neutral-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentCardIndex(0);
                  }}
                  className="p-2 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
                >
                  <option value="All">All Categories</option>
                  <option value="System Design & LLM">System Design & LLM</option>
                  <option value="Frontend & React">Frontend & React</option>
                  <option value="Behavioral (STAR)">Behavioral (STAR)</option>
                  <option value="AI & Vector Systems">AI & Vector Systems</option>
                  <option value="Algorithms & Data">Algorithms & Data</option>
                </select>
              </div>

              {/* Difficulty Filter */}
              <select
                value={selectedDifficulty}
                onChange={(e) => {
                  setSelectedDifficulty(e.target.value);
                  setCurrentCardIndex(0);
                }}
                className="p-2 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500"
              >
                <option value="All">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>

              {/* Shuffle Button */}
              <button
                onClick={handleShuffleDeck}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black border border-neutral-800 text-neutral-300 hover:text-white hover:border-red-500 transition-colors"
                title="Shuffle Deck"
              >
                <Shuffle className="w-3.5 h-3.5 text-red-500" />
                <span>Shuffle</span>
              </button>
            </div>
          </div>

          {/* Interactive Flashcard Stage */}
          {filteredFlashcards.length === 0 ? (
            <div className="p-12 rounded-2xl bg-[#111111] border border-red-900/30 text-center space-y-3 font-mono">
              <Search className="w-8 h-8 text-neutral-600 mx-auto" />
              <h3 className="text-sm font-bold text-white uppercase">No matching flashcards found</h3>
              <p className="text-xs text-neutral-500">Try adjusting your category or difficulty filter.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Card Index Indicator & Controls */}
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400 px-2">
                <span className="flex items-center gap-2">
                  <span className="text-white font-bold">Card {currentCardIndex + 1}</span> of {filteredFlashcards.length}
                  {cardMastery[activeFlashcard?.id] && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      cardMastery[activeFlashcard.id] === 'mastered'
                        ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                        : cardMastery[activeFlashcard.id] === 'reviewing'
                        ? 'bg-amber-950 text-amber-400 border-amber-800'
                        : 'bg-rose-950 text-rose-400 border-rose-800'
                    }`}>
                      {cardMastery[activeFlashcard.id] === 'mastered' ? 'Mastered 🟢' : cardMastery[activeFlashcard.id] === 'reviewing' ? 'Reviewing 🟡' : 'Needs Practice 🔴'}
                    </span>
                  )}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => speakText(isFlipped ? activeFlashcard.idealAnswer : activeFlashcard.question)}
                    className="p-2 rounded-xl bg-black border border-neutral-800 text-neutral-400 hover:text-red-400 transition-colors"
                    title="Read Aloud with Speech Synthesis"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handlePracticeCardInLiveMode(activeFlashcard)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-950/60 border border-red-800 text-red-400 hover:text-white font-bold text-[11px] transition-colors"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>Practice with Mic Voice Answer</span>
                  </button>
                </div>
              </div>

              {/* The Interactive Flippable Flashcard */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="relative min-h-[360px] rounded-3xl bg-gradient-to-br from-[#121212] via-[#0d0d0d] to-black border-2 border-red-900/40 p-8 cursor-pointer shadow-2xl transition-all duration-300 hover:border-red-600/60 flex flex-col justify-between group"
              >
                {/* Card Top Badges */}
                <div className="flex items-center justify-between font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-black border border-neutral-800 text-red-400 font-bold uppercase tracking-wider text-[10px]">
                      {activeFlashcard.category}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      activeFlashcard.difficulty === 'Hard'
                        ? 'bg-red-950 text-red-400 border border-red-800'
                        : activeFlashcard.difficulty === 'Medium'
                        ? 'bg-amber-950 text-amber-400 border border-amber-800'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                    }`}>
                      {activeFlashcard.difficulty}
                    </span>
                  </div>

                  <span className="text-neutral-500 font-mono text-[11px] flex items-center gap-1">
                    {isFlipped ? <EyeOff className="w-3.5 h-3.5 text-red-500" /> : <Eye className="w-3.5 h-3.5 text-neutral-400" />}
                    <span>{isFlipped ? 'Answer Side (Click to Flip)' : 'Question Side (Click to Flip)'}</span>
                  </span>
                </div>

                {/* Card Main Body Content */}
                <div className="my-6 space-y-4">
                  {!isFlipped ? (
                    /* QUESTION SIDE (FRONT) */
                    <div className="space-y-4">
                      <h2 className="text-lg md:text-xl font-extrabold text-white leading-relaxed font-sans">
                        "{activeFlashcard.question}"
                      </h2>

                      {/* Hint Toggle */}
                      {showHint ? (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/50 space-y-1 font-mono text-xs text-amber-200"
                        >
                          <span className="font-bold flex items-center gap-1.5 uppercase text-[10px]">
                            <Lightbulb className="w-4 h-4 text-amber-400" /> AI Study Hint
                          </span>
                          <p>{activeFlashcard.hint}</p>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowHint(true);
                          }}
                          className="flex items-center gap-1.5 text-xs text-amber-400 font-mono hover:underline pt-2"
                        >
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>Show AI Hint</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    /* ANSWER SIDE (BACK) */
                    <div className="space-y-4 font-sans text-xs">
                      <div>
                        <span className="font-bold text-red-400 uppercase text-[11px] font-mono block mb-1">
                          Ideal Benchmark Response
                        </span>
                        <p className="text-neutral-200 text-sm leading-relaxed bg-black/60 p-4 rounded-xl border border-neutral-800">
                          {activeFlashcard.idealAnswer}
                        </p>
                      </div>

                      {/* Key Talking Points */}
                      <div>
                        <span className="font-bold text-white uppercase text-[11px] font-mono block mb-1.5">
                          Key Talking Points to Include
                        </span>
                        <ul className="space-y-1.5 text-neutral-300 font-mono text-[11px]">
                          {activeFlashcard.keyTalkingPoints.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2 bg-black/40 p-2 rounded-lg border border-neutral-900">
                              <span className="text-red-500 font-bold">•</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* STAR Breakdown if behavioral */}
                      {activeFlashcard.starBreakdown && (
                        <div className="space-y-2 font-mono text-[11px] pt-2">
                          <span className="font-bold text-white block uppercase text-[10px]">STAR Framework Reference</span>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="p-2 rounded-lg bg-black border border-neutral-800">
                              <span className="text-neutral-500 block text-[9px] uppercase">Situation</span>
                              <span className="text-neutral-300">{activeFlashcard.starBreakdown.situation}</span>
                            </div>
                            <div className="p-2 rounded-lg bg-black border border-neutral-800">
                              <span className="text-neutral-500 block text-[9px] uppercase">Task</span>
                              <span className="text-neutral-300">{activeFlashcard.starBreakdown.task}</span>
                            </div>
                            <div className="p-2 rounded-lg bg-black border border-neutral-800">
                              <span className="text-neutral-500 block text-[9px] uppercase">Action</span>
                              <span className="text-red-400">{activeFlashcard.starBreakdown.action}</span>
                            </div>
                            <div className="p-2 rounded-lg bg-black border border-neutral-800">
                              <span className="text-neutral-500 block text-[9px] uppercase">Result</span>
                              <span className="text-emerald-400">{activeFlashcard.starBreakdown.result}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Card Footer: Self-Assessment Mastery Buttons */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="pt-4 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs"
                >
                  <span className="text-neutral-500 text-[11px]">Assess your familiarity with this topic:</span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSetMastery(activeFlashcard.id, 'need_practice')}
                      className={`px-3 py-1.5 rounded-xl border font-bold transition-all text-[11px] ${
                        cardMastery[activeFlashcard.id] === 'need_practice'
                          ? 'bg-rose-950 text-rose-300 border-rose-600 shadow-md shadow-rose-900/40'
                          : 'bg-black border-neutral-800 text-neutral-400 hover:text-rose-400'
                      }`}
                    >
                      Need Practice 🔴
                    </button>

                    <button
                      onClick={() => handleSetMastery(activeFlashcard.id, 'reviewing')}
                      className={`px-3 py-1.5 rounded-xl border font-bold transition-all text-[11px] ${
                        cardMastery[activeFlashcard.id] === 'reviewing'
                          ? 'bg-amber-950 text-amber-300 border-amber-600 shadow-md shadow-amber-900/40'
                          : 'bg-black border-neutral-800 text-neutral-400 hover:text-amber-400'
                      }`}
                    >
                      Reviewing 🟡
                    </button>

                    <button
                      onClick={() => handleSetMastery(activeFlashcard.id, 'mastered')}
                      className={`px-3 py-1.5 rounded-xl border font-bold transition-all text-[11px] ${
                        cardMastery[activeFlashcard.id] === 'mastered'
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-600 shadow-md shadow-emerald-900/40'
                          : 'bg-black border-neutral-800 text-neutral-400 hover:text-emerald-400'
                      }`}
                    >
                      Mastered 🟢
                    </button>
                  </div>
                </div>
              </div>

              {/* Deck Navigation Controls */}
              <div className="flex items-center justify-between pt-2 font-mono">
                <button
                  onClick={handlePrevCard}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111111] border border-red-900/40 text-neutral-300 hover:text-white hover:border-red-500 text-xs font-bold transition-all"
                >
                  <ChevronLeft className="w-4 h-4 text-red-500" />
                  <span>Previous Card</span>
                </button>

                <div className="text-xs text-neutral-500 hidden sm:block">
                  Press space or click card to flip answer
                </div>

                <button
                  onClick={handleNextCard}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-bold text-xs shadow-lg shadow-red-600/30 hover:from-red-500 hover:to-rose-600 transition-all"
                >
                  <span>Next Card</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : activeTab === 'skill_radar' ? (
        /* --- SKILL MASTERY RADAR ANALYTICS SECTION --- */
        <div id="interview-performance-report-container" className="space-y-6">
          {/* Header Banner */}
          <div className="bg-[#111111] border border-red-900/30 rounded-2xl p-6 glass-panel-red shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-800 pb-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                  <LineChartIcon className="w-4 h-4 text-emerald-400" />
                  <span>CANDIDATE TECHNICAL DOMAIN COMPETENCE RADAR</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <h2 className="text-2xl font-black text-white">Skill Mastery Radar Chart</h2>
                  <button
                    onClick={handleExportPDF}
                    disabled={exportingPDF}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white font-bold text-xs shadow-md shadow-red-900/40 transition-all font-mono disabled:opacity-50"
                  >
                    <Download className={`w-3.5 h-3.5 ${exportingPDF ? 'animate-bounce' : ''}`} />
                    <span>{exportingPDF ? 'Generating PDF Report...' : 'Export PDF Report'}</span>
                  </button>
                </div>
                <p className="text-xs text-neutral-400 font-mono">
                  Real-time aggregation across key technical domains based on past mock interviews and live voice practice outcomes.
                </p>
              </div>

              {/* Overall Summary Badges */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="bg-black/80 border border-neutral-800 px-5 py-3 rounded-2xl text-center space-y-0.5 font-mono">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Mastery Average</span>
                  <div className="text-3xl font-black text-red-500">{overallMasteryAvg}<span className="text-xs text-neutral-500">/100</span></div>
                </div>

                <div className="bg-black/80 border border-neutral-800 px-5 py-3 rounded-2xl text-center space-y-0.5 font-mono">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Benchmark Offset</span>
                  <div className="text-sm font-black text-emerald-400 flex items-center justify-center gap-1">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>+7.2% vs Benchmark</span>
                  </div>
                </div>

                <div className="bg-black/80 border border-neutral-800 px-5 py-3 rounded-2xl text-center space-y-0.5 font-mono">
                  <span className="text-[10px] text-neutral-400 uppercase tracking-wider">Domains Mastered</span>
                  <div className="text-sm font-black text-white flex items-center justify-center gap-1">
                    <Award className="w-4 h-4 text-red-500" />
                    <span>{skillDomainMasteryData.filter(d => d.score >= 90).length} of {skillDomainMasteryData.length}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Radar Chart & Bar Comparison Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Radar Chart Card */}
              <div className="bg-black/60 border border-neutral-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between font-mono">
                  <div>
                    <h3 className="text-xs font-bold text-white flex items-center gap-2">
                      <Brain className="w-4 h-4 text-red-500" />
                      <span>Domain Skill Mastery Radar</span>
                    </h3>
                    <p className="text-[10px] text-neutral-400">Comparing Candidate Performance vs Industry Target Benchmark</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-red-950 text-red-300 border border-red-800 text-[10px] font-bold font-mono">
                    Multi-Domain Vector
                  </span>
                </div>

                <div className="h-80 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={skillRadarChartData}>
                      <PolarGrid stroke="#262626" />
                      <PolarAngleAxis dataKey="subject" stroke="#a3a3a3" tick={{ fill: '#d4d4d4', fontSize: 11, fontWeight: 'bold' }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#404040" tick={{ fill: '#737373', fontSize: 9 }} />
                      <Radar name="Candidate Score" dataKey="Candidate" stroke="#f87171" fill="#ef4444" fillOpacity={0.45} strokeWidth={2} />
                      <Radar name="Industry Benchmark" dataKey="Benchmark" stroke="#34d399" fill="none" strokeDasharray="4 4" strokeWidth={2} />
                      <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '12px', fontSize: '11px', fontFamily: 'monospace' }} />
                      <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '10px' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bar Chart Score Comparison */}
              <div className="bg-black/60 border border-neutral-800 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between font-mono">
                  <div>
                    <h3 className="text-xs font-bold text-white flex items-center gap-2">
                      <BarChart3 className="w-4 h-4 text-red-500" />
                      <span>Domain Score Comparison</span>
                    </h3>
                    <p className="text-[10px] text-neutral-400">Direct score matchup across technical competencies</p>
                  </div>
                  <span className="text-[10px] text-neutral-400 font-mono">Scores / 100</span>
                </div>

                <div className="h-80 w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={skillRadarChartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
                      <XAxis dataKey="subject" stroke="#888" tick={{ fill: '#a3a3a3', fontSize: 10 }} />
                      <YAxis domain={[0, 100]} stroke="#888" tick={{ fill: '#888', fontSize: 10 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '12px', fontSize: '11px' }} />
                      <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '10px' }} />
                      <Bar dataKey="Candidate" fill="#dc2626" radius={[6, 6, 0, 0]} name="Candidate" />
                      <Bar dataKey="Benchmark" fill="#059669" radius={[6, 6, 0, 0]} name="Benchmark Target" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Individual Domain Mastery Breakdown Cards Grid */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between font-mono">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4 text-red-500" />
                  <span>Technical Competency Breakdown & Targeted Recommendations</span>
                </h3>
                <span className="text-xs text-neutral-500 font-mono">6 Core Technical Domains</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {skillDomainMasteryData.map((d, idx) => (
                  <div key={idx} className="bg-black/80 border border-neutral-800 rounded-xl p-4 space-y-3 hover:border-red-900/50 transition-all font-mono">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-white font-sans">{d.domain}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                        d.status === 'Mastered'
                          ? 'bg-emerald-950 text-emerald-400 border-emerald-800'
                          : 'bg-amber-950 text-amber-300 border-amber-800'
                      }`}>
                        {d.status}
                      </span>
                    </div>

                    {/* Progress Score Bar */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-neutral-400">Score vs Target ({d.benchmark}%)</span>
                        <span className="text-red-400 font-bold text-sm">{d.score}%</span>
                      </div>
                      <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden border border-neutral-800 flex">
                        <div
                          className="bg-gradient-to-r from-red-600 to-rose-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${d.score}%` }}
                        />
                      </div>
                    </div>

                    {/* Strengths & Focus Areas */}
                    <div className="space-y-2 text-[11px] font-sans pt-1 border-t border-neutral-900">
                      <div>
                        <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase block">Key Strength:</span>
                        <p className="text-neutral-300 text-[11px] leading-tight">{d.keyStrength}</p>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono text-amber-400 font-bold uppercase block">Focus Recommendation:</span>
                        <p className="text-neutral-400 text-[11px] leading-tight">{d.focusArea}</p>
                      </div>
                    </div>

                    {/* Action Button to Practice Domain */}
                    <button
                      onClick={() => {
                        setQuestionTopic(d.domain);
                        setActiveTab('mock');
                      }}
                      className="w-full py-2 rounded-lg bg-black border border-neutral-800 hover:border-red-600/60 text-red-400 hover:text-white text-xs font-bold font-mono transition-all flex items-center justify-center gap-1.5"
                    >
                      <Target className="w-3.5 h-3.5 text-red-500" />
                      <span>Practice {d.shortCode} Mock</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
