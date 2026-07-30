import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Shield, Brain } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const chartData = [
    { month: 'Jan', candidates: 1200, applications: 4300, aiQueries: 14200 },
    { month: 'Feb', candidates: 1900, applications: 6800, aiQueries: 23100 },
    { month: 'Mar', candidates: 2800, applications: 9900, aiQueries: 38400 },
    { month: 'Apr', candidates: 4100, applications: 14200, aiQueries: 51200 },
    { month: 'May', candidates: 6500, applications: 21000, aiQueries: 82000 },
    { month: 'Jun', candidates: 9800, applications: 32400, aiQueries: 124000 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-[#050505]">
      <div className="flex items-center justify-between bg-[#111111] p-5 rounded-2xl border border-red-900/30 glass-panel-red shadow-2xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Shield className="w-6 h-6 text-red-500 animate-pulse" />
            <span>Enterprise Admin Telemetry & Security Dashboard</span>
          </h1>
          <p className="text-xs text-neutral-400 mt-1 font-mono">
            P99 vector latency metrics, API throughput analytics, security audit trails, and revenue growth.
          </p>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">Active OS Users</span>
          <span className="text-2xl font-extrabold text-white mt-1 block">128,490</span>
          <span className="text-[11px] text-emerald-400">+24% MoM growth</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">Gemini API Invocations</span>
          <span className="text-2xl font-extrabold text-red-500 mt-1 block">1.24M</span>
          <span className="text-[11px] text-neutral-400">P99 Latency: 12ms</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">Platform MRR Revenue</span>
          <span className="text-2xl font-extrabold text-emerald-400 mt-1 block">$184,200</span>
          <span className="text-[11px] text-emerald-400">+18% MoM growth</span>
        </div>

        <div className="p-4 rounded-2xl bg-[#111111] border border-red-900/30 glass-panel-red">
          <span className="text-xs text-neutral-400 block">System Health Uptime</span>
          <span className="text-2xl font-extrabold text-red-400 mt-1 block">99.99%</span>
          <span className="text-[11px] text-neutral-400">0 critical anomalies</span>
        </div>
      </div>

      {/* Recharts Analytics Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 font-mono">
        <div className="bg-[#111111] p-6 rounded-2xl border border-red-900/30 glass-panel-red space-y-4">
          <h2 className="text-xs font-bold text-white uppercase tracking-wider">Application Vector Growth Rate</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <XAxis dataKey="month" stroke="#666666" fontSize={11} />
                <YAxis stroke="#666666" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#050505', borderColor: '#FF1E3A', borderRadius: '12px' }} />
                <Area type="monotone" dataKey="applications" stroke="#FF1E3A" fill="#FF1E3A" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-red-900/30 glass-panel-red space-y-4">
          <h2 className="text-xs font-bold text-white uppercase tracking-wider">Gemini 3.6 Flash Invocations</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="month" stroke="#666666" fontSize={11} />
                <YAxis stroke="#666666" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#050505', borderColor: '#FF1E3A', borderRadius: '12px' }} />
                <Bar dataKey="aiQueries" fill="#B00020" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
