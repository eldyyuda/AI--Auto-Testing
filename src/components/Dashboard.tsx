import React from 'react';
import { 
  TrendingUp, 
  CheckCircle2, 
  Zap, 
  Clock, 
  ArrowUpRight, 
  MoreHorizontal,
  FileCode2,
  AlertCircle,
  RefreshCw,
  ChevronRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: 'Mon', coverage: 45, tests: 120 },
  { name: 'Tue', coverage: 48, tests: 135 },
  { name: 'Wed', coverage: 52, tests: 150 },
  { name: 'Thu', coverage: 58, tests: 180 },
  { name: 'Fri', coverage: 65, tests: 210 },
  { name: 'Sat', coverage: 68, tests: 225 },
  { name: 'Sun', coverage: 72, tests: 250 },
];

const activity = [
  { id: 1, file: 'AuthService.php', type: 'Unit Test', status: 'Success', coverage: '+12.4%', time: '2m ago' },
  { id: 2, file: 'PaymentGateway.php', type: 'Integration', status: 'Success', coverage: '+8.2%', time: '15m ago' },
  { id: 3, file: 'UserValidator.php', type: 'Unit Test', status: 'Processing', coverage: '...', time: 'Just now' },
  { id: 4, file: 'OrderController.php', type: 'Unit Test', status: 'Failed', coverage: '0%', time: '1h ago' },
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">System Overview</h1>
          <p className="text-slate-500 text-sm">Welcome back, Eldy. Here's your testing health report.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-medium transition-all">
            Export Report
          </button>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition-all shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            New Project
          </button>
        </div>
      </div>

      {/* Bento Grid Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Coverage Increase', value: '72.4%', sub: '+12.5% this week', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
          { label: 'Pass Rate', value: '98.2%', sub: '2,450 tests passed', icon: CheckCircle2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
          { label: 'Manual Savings', value: '450h', sub: 'Estimated time saved', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10' },
          { label: 'Avg Speed', value: '1.2s', sub: 'Per test generation', icon: Clock, color: 'text-purple-400', bg: 'bg-purple-500/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#0D0E1A] border border-slate-800/50 p-6 rounded-2xl relative overflow-hidden group hover:border-slate-700 transition-all">
            <div className={cn("absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full blur-3xl opacity-10", stat.bg)} />
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2.5 rounded-xl", stat.bg)}>
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
            </div>
            <div className="space-y-1">
              <div className="text-slate-500 text-xs font-bold uppercase tracking-wider">{stat.label}</div>
              <div className="text-3xl font-bold text-white tracking-tight">{stat.value}</div>
              <div className={cn("text-[10px] font-medium", stat.color)}>{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-[#0D0E1A] border border-slate-800/50 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-white">Coverage Growth</h3>
              <p className="text-slate-500 text-xs">Project-wide test coverage over the last 7 days</p>
            </div>
            <select className="bg-slate-900 border border-slate-800 text-slate-400 text-xs rounded-lg px-3 py-1.5 focus:outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748B" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748B" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0D0E1A', border: '1px solid #1E293B', borderRadius: '12px' }}
                  itemStyle={{ color: '#F8FAFC' }}
                />
                <Bar dataKey="coverage" radius={[6, 6, 0, 0]} barSize={40}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === data.length - 1 ? '#2563EB' : '#1E293B'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Orchestration */}
        <div className="space-y-6">
          <div className="bg-[#0D0E1A] border border-slate-800/50 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Quick Orchestration</h3>
            <div className="space-y-3">
              {[
                { label: 'Full Regression', icon: RefreshCw, desc: 'Run all tests in repo' },
                { label: 'AI Coverage Boost', icon: Zap, desc: 'Generate tests for low coverage' },
                { label: 'Security Audit', icon: AlertCircle, desc: 'Scan for vulnerabilities' },
              ].map((action, i) => (
                <button key={i} className="w-full flex items-center gap-4 p-3 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group text-left">
                  <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-blue-600/20 transition-colors">
                    <action.icon className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{action.label}</div>
                    <div className="text-[10px] text-slate-500">{action.desc}</div>
                  </div>
                  <ChevronRight className="ml-auto w-4 h-4 text-slate-700 group-hover:text-blue-400" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
            <Zap className="w-8 h-8 text-white/50 mb-4" />
            <h4 className="text-lg font-bold mb-1">Upgrade to Enterprise</h4>
            <p className="text-white/70 text-xs mb-4">Get unlimited AI tokens, priority generation, and team collaboration.</p>
            <button className="w-full py-2 bg-white text-blue-600 font-bold rounded-xl text-sm hover:bg-blue-50 transition-all shadow-lg">
              Explore Plans
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-[#0D0E1A] border border-slate-800/50 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-slate-800/50 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Recent Generation Activity</h3>
          <button className="text-blue-400 text-xs font-bold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                <th className="px-6 py-4">File Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Coverage</th>
                <th className="px-6 py-4 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {activity.map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <FileCode2 className="w-4 h-4 text-blue-400" />
                      <span className="text-sm font-medium text-slate-200">{item.file}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-400">{item.type}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold",
                      item.status === 'Success' ? "bg-emerald-500/10 text-emerald-400" :
                      item.status === 'Processing' ? "bg-blue-500/10 text-blue-400 animate-pulse" :
                      "bg-rose-500/10 text-rose-400"
                    )}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-emerald-400">{item.coverage}</div>
                  </td>
                  <td className="px-6 py-4 text-right text-xs text-slate-500">{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
