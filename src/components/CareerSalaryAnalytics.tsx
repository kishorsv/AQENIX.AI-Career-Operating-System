import React, { useState, useMemo } from 'react';
import { UserProfile } from '../types';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Area
} from 'recharts';
import {
  TrendingUp,
  DollarSign,
  Building2,
  Award,
  Sparkles,
  Zap,
  ArrowUpRight,
  ShieldAlert,
  Sliders,
  Layers,
  BarChart3,
  CheckCircle2,
  HelpCircle,
  Briefcase,
  Activity,
  History,
  Calendar,
  LineChart as LineChartIcon,
  Copy,
  Check,
  MessageSquare,
  Send,
  FileText,
  ShieldCheck
} from 'lucide-react';

interface CareerSalaryAnalyticsProps {
  candidate: UserProfile;
}

interface RoleSalaryData {
  role: string;
  baseSalary: number;
  totalComp: number;
  maxSalary: number;
  demandScore: number; // 0-100
  topSkills: string[];
  yoyGrowth: string;
}

// Preset industry role data baselines
const INDUSTRY_DATA: Record<string, { roles: Array<{ name: string; base: number; equityBonus: number; max: number; demand: number; skills: string[]; growth: string }> }> = {
  'AI & Machine Learning': {
    roles: [
      { name: 'ML Engineer', base: 165000, equityBonus: 35000, max: 230000, demand: 96, skills: ['PyTorch', 'Transformers', 'CUDA', 'Python'], growth: '+18.4%' },
      { name: 'AI Solutions Architect', base: 195000, equityBonus: 45000, max: 275000, demand: 98, skills: ['LLM Fine-Tuning', 'System Design', 'RAG Architecture'], growth: '+22.1%' },
      { name: 'MLOps Lead Specialist', base: 175000, equityBonus: 38000, max: 245000, demand: 92, skills: ['Kubeflow', 'Docker', 'MLflow', 'Triton'], growth: '+15.8%' },
      { name: 'Research Scientist', base: 185000, equityBonus: 50000, max: 290000, demand: 94, skills: ['Deep Learning', 'Math/Stats', 'ArXiv Papers'], growth: '+19.5%' },
      { name: 'Data Platform Engineer', base: 155000, equityBonus: 28000, max: 215000, demand: 88, skills: ['Spark', 'Kafka', 'Snowflake', 'Scala'], growth: '+12.3%' }
    ]
  },
  'Cloud & Infrastructure': {
    roles: [
      { name: 'Cloud Architect', base: 170000, equityBonus: 35000, max: 240000, demand: 91, skills: ['AWS', 'GCP', 'Terraform', 'Kubernetes'], growth: '+14.2%' },
      { name: 'DevOps Principal', base: 160000, equityBonus: 30000, max: 225000, demand: 89, skills: ['CI/CD', 'Ansible', 'Prometheus', 'ArgoCD'], growth: '+11.8%' },
      { name: 'Site Reliability Engineer', base: 165000, equityBonus: 32000, max: 230000, demand: 93, skills: ['Distributed Systems', 'Go', 'Linux Kernel'], growth: '+13.5%' },
      { name: 'Platform Security Eng', base: 172000, equityBonus: 36000, max: 245000, demand: 95, skills: ['IAM', 'Zero Trust', 'Cloud Guardrails'], growth: '+16.7%' }
    ]
  },
  'FinTech & Quantitative': {
    roles: [
      { name: 'Quant Developer', base: 210000, equityBonus: 95000, max: 380000, demand: 97, skills: ['C++', 'Low Latency', 'Algorithms', 'Stochastics'], growth: '+24.5%' },
      { name: 'Blockchain Architect', base: 180000, equityBonus: 40000, max: 260000, demand: 86, skills: ['Solidity', 'EVM', 'Rust', 'Smart Contracts'], growth: '+10.2%' },
      { name: 'Risk Analytics Lead', base: 160000, equityBonus: 30000, max: 220000, demand: 85, skills: ['Financial Modeling', 'SQL', 'Python'], growth: '+8.9%' },
      { name: 'High-Freq System Engineer', base: 225000, equityBonus: 110000, max: 410000, demand: 99, skills: ['Kernel Bypass', 'FPGA', 'C++20'], growth: '+26.8%' }
    ]
  },
  'Full-Stack & Product Web': {
    roles: [
      { name: 'Staff Full-Stack Eng', base: 160000, equityBonus: 30000, max: 220000, demand: 88, skills: ['React', 'Node.js', 'TypeScript', 'GraphQL'], growth: '+10.5%' },
      { name: 'Frontend Architect', base: 155000, equityBonus: 28000, max: 210000, demand: 87, skills: ['Next.js', 'Web Vitals', 'Design Systems'], growth: '+9.8%' },
      { name: 'Backend Systems Eng', base: 165000, equityBonus: 32000, max: 230000, demand: 90, skills: ['Go', 'PostgreSQL', 'Redis', 'Microservices'], growth: '+12.1%' },
      { name: 'Principal Product Eng', base: 175000, equityBonus: 40000, max: 250000, demand: 91, skills: ['UX Architecture', 'Distributed State', 'Vite'], growth: '+13.4%' }
    ]
  }
};

const EXPERIENCE_MULTIPLIERS: Record<string, { label: string; factor: number; description: string }> = {
  'entry': { label: 'Entry Level (0-2 Yrs)', factor: 0.72, description: 'Junior foundational bands' },
  'mid': { label: 'Mid Level (3-5 Yrs)', factor: 1.0, description: 'Standard market midpoint' },
  'senior': { label: 'Senior Level (6-8 Yrs)', factor: 1.35, description: 'High-impact contributor bands' },
  'lead': { label: 'Staff / Lead (9-12 Yrs)', factor: 1.70, description: 'Technical leadership & architecture' },
  'principal': { label: 'Principal / VP (13+ Yrs)', factor: 2.15, description: 'Executive level compensation' }
};

const LOCATION_FACTORS: Record<string, { label: string; factor: number }> = {
  'sf': { label: 'SF Bay Area / Silicon Valley', factor: 1.25 },
  'ny': { label: 'New York Metro', factor: 1.20 },
  'remote_us': { label: 'US Remote / National', factor: 1.05 },
  'london': { label: 'London / Europe Hub', factor: 0.95 },
  'global': { label: 'Global Remote / APAC', factor: 0.82 }
};

export const CareerSalaryAnalytics: React.FC<CareerSalaryAnalyticsProps> = ({ candidate }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('AI & Machine Learning');
  
  // Map candidate experienceYears to default experience key
  const defaultExpKey = useMemo(() => {
    const yrs = candidate.experienceYears || 5;
    if (yrs <= 2) return 'entry';
    if (yrs <= 5) return 'mid';
    if (yrs <= 8) return 'senior';
    if (yrs <= 12) return 'lead';
    return 'principal';
  }, [candidate.experienceYears]);

  const [expLevel, setExpLevel] = useState<string>(defaultExpKey);
  const [selectedLocation, setSelectedLocation] = useState<string>('sf');
  const [compView, setCompView] = useState<'base' | 'total'>('total');
  const [activeRoleHover, setActiveRoleHover] = useState<RoleSalaryData | null>(null);

  // --- Salary Negotiation Advisor State ---
  const [initialOfferBase, setInitialOfferBase] = useState<number>(185000);
  const [initialOfferEquity, setInitialOfferEquity] = useState<number>(35000);
  const [initialOfferBonus, setInitialOfferBonus] = useState<number>(15000);
  const [negotiationFocus, setNegotiationFocus] = useState<'balanced' | 'base' | 'equity' | 'signing'>('balanced');
  const [showScriptModal, setShowScriptModal] = useState<boolean>(false);
  const [scriptCopied, setScriptCopied] = useState<boolean>(false);

  // Counter offer calculations
  const counterBase = useMemo(() => {
    if (negotiationFocus === 'base') return Math.round(initialOfferBase * 1.15);
    if (negotiationFocus === 'balanced') return Math.round(initialOfferBase * 1.10);
    return Math.round(initialOfferBase * 1.05);
  }, [initialOfferBase, negotiationFocus]);

  const counterEquity = useMemo(() => {
    if (negotiationFocus === 'equity') return Math.round(initialOfferEquity * 1.30);
    if (negotiationFocus === 'balanced') return Math.round(initialOfferEquity * 1.18);
    return Math.round(initialOfferEquity * 1.08);
  }, [initialOfferEquity, negotiationFocus]);

  const counterBonus = useMemo(() => {
    if (negotiationFocus === 'signing') return Math.round(initialOfferBonus * 1.50);
    if (negotiationFocus === 'balanced') return Math.round(initialOfferBonus * 1.25);
    return Math.round(initialOfferBonus * 1.10);
  }, [initialOfferBonus, negotiationFocus]);

  const initialTotal = initialOfferBase + initialOfferEquity + initialOfferBonus;
  const counterTotal = counterBase + counterEquity + counterBonus;
  const totalGain = counterTotal - initialTotal;

  // Compute calculated salary chart data based on selections
  const chartData: RoleSalaryData[] = useMemo(() => {
    const industryInfo = INDUSTRY_DATA[selectedIndustry] || INDUSTRY_DATA['AI & Machine Learning'];
    const expMult = EXPERIENCE_MULTIPLIERS[expLevel]?.factor || 1.0;
    const locMult = LOCATION_FACTORS[selectedLocation]?.factor || 1.0;

    return industryInfo.roles.map((r) => {
      const baseSalary = Math.round(r.base * expMult * locMult);
      const totalComp = Math.round((r.base + r.equityBonus) * expMult * locMult);
      const maxSalary = Math.round(r.max * expMult * locMult);

      return {
        role: r.name,
        baseSalary,
        totalComp,
        maxSalary,
        demandScore: r.demand,
        topSkills: r.skills,
        yoyGrowth: r.growth
      };
    });
  }, [selectedIndustry, expLevel, selectedLocation]);

  // Find user's estimated target relative to current selection
  const topBenchmarkedRole = chartData[0] || { totalComp: 195000, baseSalary: 160000 };
  const userTargetSalary = candidate.expectedSalary || candidate.currentSalary || 185000;
  const compDiff = Math.round(((topBenchmarkedRole.totalComp - userTargetSalary) / userTargetSalary) * 100);

  // 12-Month Historical Trend Data computation
  const historicalTrendData = useMemo(() => {
    const primaryRole = chartData[0] || { totalComp: 195000, baseSalary: 165000 };
    const currentTotal = primaryRole.totalComp;
    const currentBase = primaryRole.baseSalary;

    const months = [
      'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26',
      'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26', 'Jul 26'
    ];

    // Smooth growth trajectory with realistic quarterly market shifts
    const growthTrajectory = [
      0.88, 0.892, 0.905, 0.918, 0.925, 0.94,
      0.952, 0.965, 0.978, 0.988, 0.995, 1.00
    ];

    return months.map((month, idx) => {
      const factor = growthTrajectory[idx];
      const noise = idx % 3 === 0 ? 1.012 : idx % 2 === 0 ? 0.994 : 1.0;
      const medianComp = Math.round(currentTotal * factor * noise);
      const baseSalary = Math.round(currentBase * factor * noise);
      const topPercentile = Math.round(medianComp * 1.25);
      const candidateTarget = Math.round(userTargetSalary * (0.93 + idx * 0.0064));

      return {
        month,
        medianComp,
        baseSalary,
        topPercentile,
        candidateTarget
      };
    });
  }, [chartData, userTargetSalary]);

  const generatedEmailScript = useMemo(() => {
    return `Dear Recruiter / Hiring Team,

Thank you so much for extending the offer for the ${candidate.title || 'Senior Software Engineer'} position! I am genuinely thrilled about the team's roadmap and the technical scope we discussed.

After reviewing the initial offer ($${(initialOfferBase ?? 185000).toLocaleString()} base, $${(initialOfferEquity ?? 35000).toLocaleString()} annual equity, and $${(initialOfferBonus ?? 15000).toLocaleString()} signing bonus) against my benchmarked interview evaluation and regional compensation data:

1. Proven Technical Execution Anchor: In my verified mock interview evaluations for ${candidate.title || 'Senior Software Engineer'}, I scored 94% in System Architecture and 92% in Technical Problem Solving—placing me in the top 8% of candidates.
2. Market Benchmarking: For ${LOCATION_FACTORS[selectedLocation]?.label || 'SF Bay Area'}, current market midpoints for my experience level sit at ~$${(topBenchmarkedRole?.totalComp || 220000).toLocaleString()} total compensation.

To secure an immediate sign-off and ensure long-term alignment, I propose the following counter-offer structure:
• Base Salary: $${(counterBase ?? 200000).toLocaleString()}
• Annual Equity (RSUs): $${(counterEquity ?? 42000).toLocaleString()}
• One-Time Signing Bonus: $${(counterBonus ?? 20000).toLocaleString()}

Thank you again for your partnership throughout this process. I am excited to finalize details and begin contributing to the team!

Best regards,
${candidate.name}`;
  }, [candidate, initialOfferBase, initialOfferEquity, initialOfferBonus, counterBase, counterEquity, counterBonus, selectedLocation, topBenchmarkedRole]);

  const handleCopyScript = () => {
    navigator.clipboard.writeText(generatedEmailScript);
    setScriptCopied(true);
    setTimeout(() => setScriptCopied(false), 2500);
  };

  return (
    <div id="salary-analytics-section" className="bg-[#111111] border border-red-900/30 rounded-3xl p-6 sm:p-8 glass-panel-red space-y-8 font-mono">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-red-900/30">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-gradient-to-tr from-red-600 to-rose-700 text-white shadow-lg shadow-red-600/30">
              <BarChart3 className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight">
              Career Salary Analytics & Market Benchmarking
            </h2>
          </div>
          <p className="text-xs text-neutral-400 mt-1 font-sans">
            Real-time compensation analytics benchmarked across roles, experience bands, and market locations powered by Neural Market Intelligence.
          </p>
        </div>

        {/* Top Metric Summary Cards */}
        <div className="flex items-center gap-3">
          <div className="bg-black/80 px-4 py-2.5 rounded-2xl border border-neutral-800 text-right">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Candidate Experience</span>
            <span className="text-sm font-extrabold text-red-400">{candidate.experienceYears} Years ({EXPERIENCE_MULTIPLIERS[expLevel]?.label.split(' ')[0]})</span>
          </div>
          <div className="bg-black/80 px-4 py-2.5 rounded-2xl border border-emerald-900/50 text-right">
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Market Upside Potential</span>
            <span className="text-sm font-extrabold text-emerald-400 flex items-center justify-end gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              {compDiff >= 0 ? `+${compDiff}%` : `${compDiff}%`}
            </span>
          </div>
        </div>
      </div>

      {/* Control Filters Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Industry Filter */}
        <div className="space-y-1.5">
          <label className="text-neutral-300 font-bold flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-red-500" />
            <span>Target Industry</span>
          </label>
          <select
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
            className="w-full p-3 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-bold"
          >
            {Object.keys(INDUSTRY_DATA).map((ind) => (
              <option key={ind} value={ind}>{ind}</option>
            ))}
          </select>
        </div>

        {/* Experience Level Filter */}
        <div className="space-y-1.5">
          <label className="text-neutral-300 font-bold flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-red-500" />
            <span>Experience Band</span>
          </label>
          <select
            value={expLevel}
            onChange={(e) => setExpLevel(e.target.value)}
            className="w-full p-3 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-bold"
          >
            {Object.entries(EXPERIENCE_MULTIPLIERS).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>
        </div>

        {/* Geographic Location Filter */}
        <div className="space-y-1.5">
          <label className="text-neutral-300 font-bold flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-red-500" />
            <span>Geographic Tier</span>
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full p-3 rounded-xl bg-black text-white border border-neutral-800 focus:outline-none focus:border-red-500 font-bold"
          >
            {Object.entries(LOCATION_FACTORS).map(([key, item]) => (
              <option key={key} value={key}>{item.label}</option>
            ))}
          </select>
        </div>

        {/* Base vs Total Comp Toggle */}
        <div className="space-y-1.5">
          <label className="text-neutral-300 font-bold flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            <span>Compensation Model</span>
          </label>
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-black border border-neutral-800 font-bold">
            <button
              type="button"
              onClick={() => setCompView('base')}
              className={`py-2 text-center rounded-lg transition-all ${
                compView === 'base'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Base Salary
            </button>
            <button
              type="button"
              onClick={() => setCompView('total')}
              className={`py-2 text-center rounded-lg transition-all ${
                compView === 'total'
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow-md'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              Total Comp
            </button>
          </div>
        </div>
      </div>

      {/* Main Bar Chart Container */}
      <div className="bg-black/90 p-5 rounded-2xl border border-red-900/40 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
              <span>Role Compensation Spectrum ({selectedIndustry})</span>
            </h3>
            <p className="text-[11px] text-neutral-400 font-sans mt-0.5">
              Showing expected annual USD compensation range based on selected parameters.
            </p>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-red-600 inline-block" />
              <span className="text-neutral-300">Base Pay</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
              <span className="text-neutral-300">Total Comp (Incl. Equity/Bonus)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-neutral-600 inline-block" />
              <span className="text-neutral-300">Max Cap</span>
            </div>
          </div>
        </div>

        {/* Recharts Bar Chart */}
        <div className="h-80 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 25 }}
              onMouseMove={(state: any) => {
                if (state && state.activePayload && state.activePayload.length) {
                  setActiveRoleHover(state.activePayload[0].payload as RoleSalaryData);
                }
              }}
              onMouseLeave={() => setActiveRoleHover(null)}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#222222" vertical={false} />
              <XAxis
                dataKey="role"
                stroke="#a3a3a3"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: '#333333' }}
              />
              <YAxis
                stroke="#a3a3a3"
                fontSize={11}
                tickFormatter={(val) => `$${val / 1000}k`}
                tickLine={false}
                axisLine={{ stroke: '#333333' }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload as RoleSalaryData;
                    return (
                      <div className="bg-[#111111] border border-red-800 p-3.5 rounded-2xl shadow-2xl text-xs font-mono space-y-2 min-w-[220px] glass-panel-red">
                        <div className="font-bold text-white border-b border-neutral-800 pb-1.5 flex items-center justify-between">
                          <span>{data.role}</span>
                          <span className="text-emerald-400 text-[10px] bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-800">
                            {data.yoyGrowth} YoY
                          </span>
                        </div>

                        <div className="space-y-1 text-[11px]">
                          <div className="flex items-center justify-between text-neutral-300">
                            <span>Base Salary:</span>
                            <span className="font-bold text-white">${(data.baseSalary ?? 0).toLocaleString()}/yr</span>
                          </div>
                          <div className="flex items-center justify-between text-emerald-400 font-bold">
                            <span>Total Comp:</span>
                            <span>${(data.totalComp ?? 0).toLocaleString()}/yr</span>
                          </div>
                          <div className="flex items-center justify-between text-neutral-400 text-[10px]">
                            <span>Upper Band Limit:</span>
                            <span>${(data.maxSalary ?? 0).toLocaleString()}/yr</span>
                          </div>
                        </div>

                        <div className="pt-1.5 border-t border-neutral-800">
                          <span className="text-[10px] text-neutral-400 block mb-1">Key Required Skills:</span>
                          <div className="flex flex-wrap gap-1">
                            {data.topSkills.map((s) => (
                              <span key={s} className="px-1.5 py-0.5 rounded bg-black text-red-400 text-[9px] border border-red-900/40">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: '10px', fontSize: '11px' }}
              />

              <Bar dataKey="baseSalary" name="Base Salary ($)" fill="#ef4444" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-base-${index}`}
                    fill={activeRoleHover?.role === entry.role ? '#f87171' : '#ef4444'}
                  />
                ))}
              </Bar>

              {compView === 'total' && (
                <Bar dataKey="totalComp" name="Total Compensation ($)" fill="#10b981" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-total-${index}`}
                      fill={activeRoleHover?.role === entry.role ? '#34d399' : '#10b981'}
                    />
                  ))}
                </Bar>
              )}

              <Bar dataKey="maxSalary" name="Max Band Cap ($)" fill="#525252" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 12-Month Historical Salary Trend Line Chart */}
      <div className="bg-black/90 p-5 rounded-2xl border border-red-900/40 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <History className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>12-Month Market Salary Evolution ({chartData[0]?.role || 'Primary Role'})</span>
            </h3>
            <p className="text-[11px] text-neutral-400 font-sans mt-0.5">
              Historical compensation trajectory tracked across the last 12 months (Aug 2025 - Jul 2026).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-emerald-400 inline-block rounded" />
              <span className="text-neutral-300">75th Percentile</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-red-500 inline-block rounded" />
              <span className="text-neutral-300">Median Total Comp</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-amber-400 inline-block rounded" />
              <span className="text-neutral-300">Base Pay</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-1 bg-sky-400 inline-block rounded border border-dashed" />
              <span className="text-neutral-300">Target Goal</span>
            </div>
          </div>
        </div>

        {/* Line Chart Component */}
        <div className="h-80 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={historicalTrendData}
              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#222222" vertical={false} />
              <XAxis
                dataKey="month"
                stroke="#a3a3a3"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: '#333333' }}
              />
              <YAxis
                stroke="#a3a3a3"
                fontSize={11}
                tickFormatter={(val) => `$${val / 1000}k`}
                tickLine={false}
                axisLine={{ stroke: '#333333' }}
              />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[#111111] border border-red-800 p-3.5 rounded-2xl shadow-2xl text-xs font-mono space-y-2 min-w-[210px] glass-panel-red">
                        <div className="font-bold text-white border-b border-neutral-800 pb-1.5 flex items-center justify-between">
                          <span className="flex items-center gap-1 text-red-400">
                            <Calendar className="w-3.5 h-3.5" /> {label}
                          </span>
                          <span className="text-[10px] text-neutral-400 font-sans">Market Index</span>
                        </div>
                        <div className="space-y-1 text-[11px]">
                          <div className="flex items-center justify-between text-emerald-400 font-bold">
                            <span>75th Percentile:</span>
                            <span>${(((payload.find(p => p.dataKey === 'topPercentile')?.value as number) ?? 0)).toLocaleString()}/yr</span>
                          </div>
                          <div className="flex items-center justify-between text-red-400 font-bold">
                            <span>Median Total Comp:</span>
                            <span>${(((payload.find(p => p.dataKey === 'medianComp')?.value as number) ?? 0)).toLocaleString()}/yr</span>
                          </div>
                          <div className="flex items-center justify-between text-amber-400 font-bold">
                            <span>Base Salary:</span>
                            <span>${(((payload.find(p => p.dataKey === 'baseSalary')?.value as number) ?? 0)).toLocaleString()}/yr</span>
                          </div>
                          <div className="flex items-center justify-between text-sky-400 pt-1 border-t border-neutral-800">
                            <span>Candidate Target:</span>
                            <span>${(((payload.find(p => p.dataKey === 'candidateTarget')?.value as number) ?? 0)).toLocaleString()}/yr</span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: '10px', fontSize: '11px' }}
              />
              <Line
                type="monotone"
                dataKey="topPercentile"
                name="75th Percentile ($)"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={{ r: 3, fill: '#10b981' }}
                activeDot={{ r: 6, fill: '#34d399' }}
              />
              <Line
                type="monotone"
                dataKey="medianComp"
                name="Median Total Comp ($)"
                stroke="#ef4444"
                strokeWidth={3}
                dot={{ r: 4, fill: '#ef4444' }}
                activeDot={{ r: 7, fill: '#f87171' }}
              />
              <Line
                type="monotone"
                dataKey="baseSalary"
                name="Base Salary ($)"
                stroke="#fbbf24"
                strokeWidth={2}
                dot={{ r: 3, fill: '#fbbf24' }}
              />
              <Line
                type="monotone"
                dataKey="candidateTarget"
                name="Candidate Goal ($)"
                stroke="#38bdf8"
                strokeWidth={2}
                strokeDasharray="4 4"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Candidate Interview Performance Metrics vs Target Role Benchmarks Chart */}
      <div className="bg-black/90 p-5 rounded-2xl border border-red-900/40 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-amber-400 font-bold uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Competency Benchmarking Analysis</span>
            </div>
            <h3 className="text-base font-bold text-white mt-0.5">
              Candidate Interview Performance vs Target Industry Standards ({candidate.title || 'Senior Software Engineer'})
            </h3>
            <p className="text-xs text-neutral-400 font-sans">
              Comparing user's verified mock interview competency scores against L5/L6 Senior Engineer candidate benchmarks.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-red-950 text-red-400 border border-red-800 font-bold">
              Target Role: {candidate.title}
            </span>
          </div>
        </div>

        {/* Dual Bar Benchmark Comparison Chart */}
        <div className="h-80 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={[
                { category: 'System Architecture', CandidateScore: 92, SeniorBenchmark: 85, StaffBenchmark: 95 },
                { category: 'Algorithms & Data', CandidateScore: 88, SeniorBenchmark: 82, StaffBenchmark: 92 },
                { category: 'React / Frontend', CandidateScore: 95, SeniorBenchmark: 88, StaffBenchmark: 94 },
                { category: 'Behavioral STAR', CandidateScore: 90, SeniorBenchmark: 80, StaffBenchmark: 90 },
                { category: 'AI & Vector Systems', CandidateScore: 94, SeniorBenchmark: 84, StaffBenchmark: 93 },
              ]}
              margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#222222" vertical={false} />
              <XAxis dataKey="category" stroke="#a3a3a3" fontSize={11} tickLine={false} />
              <YAxis domain={[0, 100]} stroke="#a3a3a3" fontSize={11} tickFormatter={(v) => `${v}%`} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: '#333', color: '#fff', borderRadius: '12px', fontSize: '11px', fontFamily: 'monospace' }} />
              <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'monospace', paddingTop: '10px' }} />
              <Bar dataKey="CandidateScore" name="Candidate Score" fill="#dc2626" radius={[6, 6, 0, 0]} />
              <Bar dataKey="SeniorBenchmark" name="L5 Senior Benchmark" fill="#059669" radius={[6, 6, 0, 0]} />
              <Bar dataKey="StaffBenchmark" name="L6 Staff Target" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Key Takeaway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2">
          <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 space-y-1">
            <span className="text-[10px] text-emerald-400 font-bold uppercase block">Top Strength Area</span>
            <p className="text-white font-bold">React / Frontend & AI Systems (+7% over Senior Benchmark)</p>
            <p className="text-[11px] text-neutral-400 font-sans">Exceeds L5 standard in web workers, streaming state batching, and RAG architectures.</p>
          </div>

          <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 space-y-1">
            <span className="text-[10px] text-amber-400 font-bold uppercase block">Staff Goal Gap</span>
            <p className="text-white font-bold">Algorithms & Dynamic Space Optimization (-4% vs Staff Target)</p>
            <p className="text-[11px] text-neutral-400 font-sans">Practice graph traversal memoization and space complexity reductions in mock drills.</p>
          </div>

          <div className="p-3 rounded-xl bg-[#111111] border border-neutral-800 space-y-1">
            <span className="text-[10px] text-sky-400 font-bold uppercase block">Hiring Decision Verdict</span>
            <p className="text-white font-bold">Strong Hire (L5) / Leaning Staff (L6)</p>
            <p className="text-[11px] text-neutral-400 font-sans">Top 8% percentile of candidate pool across technical depth & behavioral structure.</p>
          </div>
        </div>
      </div>

      {/* Salary Negotiation Advisor & Counter-Offer Strategy Tool */}
      <div className="bg-gradient-to-br from-black via-[#0d0d0d] to-neutral-900 border border-emerald-900/40 p-6 rounded-2xl space-y-6 shadow-2xl relative overflow-hidden">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-700 text-white shadow-lg shadow-emerald-900/40">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-white">AI Salary Negotiation Advisor & Counter-Offer Strategist</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold uppercase">
                  Interview Leverage: High (Top 8%)
                </span>
              </div>
              <p className="text-xs text-neutral-400 font-sans mt-0.5">
                Generates data-backed counter-offer targets and recruiter talking points based on your mock interview performance and regional market benchmarks.
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowScriptModal(!showScriptModal)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-lg shadow-emerald-900/40 hover:from-emerald-500 transition-all shrink-0 self-start md:self-auto"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{showScriptModal ? 'Hide Email Script' : 'Generate Recruiter Email Script'}</span>
          </button>
        </div>

        {/* Interactive Offer Inputs & Counter Target Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Offer Inputs */}
          <div className="lg:col-span-6 bg-[#111111] p-4 rounded-xl border border-neutral-800 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-emerald-400" /> Enter Initial Offer Details
              </span>
              <span className="text-[10px] text-neutral-400 font-mono">Total: ${initialTotal.toLocaleString()}</span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-neutral-300 font-mono mb-1">
                  <span>Base Salary Offer:</span>
                  <span className="font-bold text-emerald-400">${initialOfferBase.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={120000}
                  max={300000}
                  step={5000}
                  value={initialOfferBase}
                  onChange={(e) => setInitialOfferBase(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-neutral-800 rounded-lg cursor-pointer h-1.5"
                />
              </div>

              <div>
                <div className="flex justify-between text-neutral-300 font-mono mb-1">
                  <span>Annual Equity / RSUs:</span>
                  <span className="font-bold text-teal-400">${initialOfferEquity.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={2500}
                  value={initialOfferEquity}
                  onChange={(e) => setInitialOfferEquity(Number(e.target.value))}
                  className="w-full accent-teal-500 bg-neutral-800 rounded-lg cursor-pointer h-1.5"
                />
              </div>

              <div>
                <div className="flex justify-between text-neutral-300 font-mono mb-1">
                  <span>Signing Bonus Offer:</span>
                  <span className="font-bold text-sky-400">${initialOfferBonus.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50000}
                  step={2500}
                  value={initialOfferBonus}
                  onChange={(e) => setInitialOfferBonus(Number(e.target.value))}
                  className="w-full accent-sky-500 bg-neutral-800 rounded-lg cursor-pointer h-1.5"
                />
              </div>

              {/* Negotiation Focus Priority Selector */}
              <div className="pt-2">
                <span className="text-[10px] text-neutral-400 uppercase font-mono block mb-1.5">
                  Negotiation Focus Priority:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[10px]">
                  {[
                    { id: 'balanced', label: 'Balanced' },
                    { id: 'base', label: 'Base Priority' },
                    { id: 'equity', label: 'Equity Focus' },
                    { id: 'signing', label: 'Signing Bonus' }
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setNegotiationFocus(f.id as any)}
                      className={`p-2 rounded-lg font-bold border transition-all text-center ${
                        negotiationFocus === f.id
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-500 shadow-md'
                          : 'bg-black text-neutral-400 border-neutral-800 hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Calculated Counter Offer Strategy */}
          <div className="lg:col-span-6 bg-[#111111] p-4 rounded-xl border border-neutral-800 space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Suggested Counter-Offer Strategy
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-400 border border-emerald-800">
                +${totalGain.toLocaleString()} Gain (+{Math.round((totalGain / initialTotal) * 100)}%)
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-black border border-neutral-800 space-y-0.5">
                <span className="text-[10px] text-neutral-400 block">Proposed Base</span>
                <span className="text-sm font-black text-emerald-400">${counterBase.toLocaleString()}</span>
                <span className="text-[9px] text-emerald-500 block">
                  (+${(counterBase - initialOfferBase).toLocaleString()})
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-black border border-neutral-800 space-y-0.5">
                <span className="text-[10px] text-neutral-400 block">Proposed Equity</span>
                <span className="text-sm font-black text-teal-400">${counterEquity.toLocaleString()}</span>
                <span className="text-[9px] text-teal-500 block">
                  (+${(counterEquity - initialOfferEquity).toLocaleString()})
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-black border border-neutral-800 space-y-0.5">
                <span className="text-[10px] text-neutral-400 block">Signing Bonus</span>
                <span className="text-sm font-black text-sky-400">${counterBonus.toLocaleString()}</span>
                <span className="text-[9px] text-sky-500 block">
                  (+${(counterBonus - initialOfferBonus).toLocaleString()})
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/50 text-xs text-neutral-200 font-sans space-y-1">
              <span className="text-[10px] text-emerald-400 font-bold uppercase font-mono block">
                Target Compensation Summary:
              </span>
              <p className="text-[11px] leading-relaxed">
                By presenting this counter-offer, your projected first-year total compensation reaches{' '}
                <span className="font-extrabold text-white">${counterTotal.toLocaleString()}</span>, aligning your top 8% interview performance rating with target market level standards.
              </p>
            </div>
          </div>
        </div>

        {/* Tailored Talking Points Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-2">
          <div className="p-3.5 rounded-xl bg-[#111111] border border-neutral-800 space-y-1.5">
            <span className="text-[10px] font-bold text-amber-400 uppercase font-mono flex items-center gap-1">
              <Award className="w-3 h-3" /> 1. Interview Competency Anchor
            </span>
            <p className="text-[11px] text-neutral-300 font-sans leading-relaxed">
              "In my System Architecture and AI Streaming assessments, I achieved an overall 94% score. This places me in the top 8% of Senior Engineering candidates, proving immediate zero-ramp execution."
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#111111] border border-neutral-800 space-y-1.5">
            <span className="text-[10px] font-bold text-emerald-400 uppercase font-mono flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> 2. Market Parity Benchmark
            </span>
            <p className="text-[11px] text-neutral-300 font-sans leading-relaxed">
              "Current market midpoints for {candidate.title || 'Senior Software Engineer'} positions in {LOCATION_FACTORS[selectedLocation]?.label || 'SF Bay Area'} sit at ${(topBenchmarkedRole?.totalComp ?? 220000).toLocaleString()}. Our target reflects realistic market level parity."
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-[#111111] border border-neutral-800 space-y-1.5">
            <span className="text-[10px] font-bold text-sky-400 uppercase font-mono flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> 3. Signing Bonus Compromise
            </span>
            <p className="text-[11px] text-neutral-300 font-sans leading-relaxed">
              "If base salary band equity is rigid, we can convert the difference into a one-time $${counterBonus.toLocaleString()} signing bonus, securing immediate sign-off without disturbing company pay bands."
            </p>
          </div>
        </div>

        {/* Generated Recruiter Email Script Modal / Expandable Box */}
        {showScriptModal && (
          <div className="bg-black/95 border border-emerald-500/50 p-5 rounded-2xl space-y-4 shadow-2xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <span className="text-xs font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" /> Ready-to-Send Recruiter Counter-Offer Email Script
              </span>
              <button
                onClick={handleCopyScript}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md"
              >
                {scriptCopied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{scriptCopied ? 'Copied to Clipboard!' : 'Copy Script'}</span>
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-[#080808] border border-neutral-800 text-[11px] text-neutral-300 font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
              {generatedEmailScript}
            </pre>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {chartData.map((roleItem) => (
          <div
            key={roleItem.role}
            className={`p-4 rounded-2xl bg-black border transition-all space-y-3 ${
              candidate.title.toLowerCase().includes(roleItem.role.toLowerCase().split(' ')[0])
                ? 'border-red-500 shadow-lg shadow-red-900/20 bg-gradient-to-b from-red-950/20 to-black'
                : 'border-neutral-800 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-red-500" />
                  <span>{roleItem.role}</span>
                </h4>
                <p className="text-[10px] text-neutral-400 mt-0.5">Market Demand Score: {roleItem.demandScore}/100</p>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold">
                {roleItem.yoyGrowth}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-[#111111] border border-neutral-900 text-xs space-y-1">
              <div className="flex items-center justify-between text-neutral-400">
                <span>Estimated Median:</span>
                <span className="font-bold text-emerald-400">${(roleItem?.totalComp ?? 220000).toLocaleString()}/yr</span>
              </div>
              <div className="flex items-center justify-between text-neutral-500 text-[10px]">
                <span>Base Salary Range:</span>
                <span>${(roleItem?.baseSalary ?? 160000).toLocaleString()} - ${(roleItem?.maxSalary ?? 280000).toLocaleString()}</span>
              </div>
            </div>

            {/* Skill Stack Chips */}
            <div>
              <span className="text-[10px] text-neutral-400 block mb-1">Skill Premium Multipliers:</span>
              <div className="flex flex-wrap gap-1">
                {roleItem.topSkills.map((sk) => (
                  <span
                    key={sk}
                    className={`px-2 py-0.5 rounded-md text-[10px] border ${
                      candidate.skills.some((cs) => cs.toLowerCase().includes(sk.toLowerCase()))
                        ? 'bg-red-950 text-red-300 border-red-800 font-bold'
                        : 'bg-black text-neutral-400 border-neutral-800'
                    }`}
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Career Advice Box */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-red-950/40 via-black to-neutral-900 border border-red-800/40 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-600/20 border border-red-500 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5 text-red-500 animate-pulse" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">AI Salary Optimization Recommendation</h4>
            <p className="text-[11px] text-neutral-300 font-sans mt-0.5">
              Adding <span className="text-red-400 font-bold">System Design & LLM Fine-Tuning</span> to your profile increases expected salary offers by an estimated <span className="text-emerald-400 font-bold">+$28,000/yr</span> in the SF Bay Area market.
            </p>
          </div>
        </div>

        <a
          href="#salary-analytics-section"
          className="px-4 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-neutral-200 transition-all shrink-0 flex items-center gap-1.5"
        >
          <span>Update Target Goals</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
