import React from 'react';
import { 
  Folder, 
  FileCode, 
  ChevronRight, 
  Search, 
  Filter, 
  MoreVertical,
  ShieldCheck,
  Zap,
  Clock,
  ArrowUpRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const files = [
  { name: 'app/Http/Controllers', type: 'folder', coverage: 82, status: 'Healthy', files: 12 },
  { name: 'app/Models', type: 'folder', coverage: 95, status: 'Healthy', files: 8 },
  { name: 'app/Services/AuthService.php', type: 'file', coverage: 45, status: 'Critical', files: 1 },
  { name: 'app/Services/PaymentService.php', type: 'file', coverage: 68, status: 'Warning', files: 1 },
  { name: 'app/Utils/Helpers.php', type: 'file', coverage: 92, status: 'Healthy', files: 1 },
  { name: 'config/app.php', type: 'file', coverage: 100, status: 'Healthy', files: 1 },
  { name: 'routes/web.php', type: 'file', coverage: 30, status: 'Critical', files: 1 },
];

export function RepoBrowser() {
  return (
    <div className="flex h-full animate-in fade-in duration-500">
      {/* Sidebar Tree */}
      <div className="w-72 border-r border-slate-800/50 bg-[#0D0E1A]/30 flex flex-col">
        <div className="p-4 border-b border-slate-800/50">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500" />
            <input 
              type="text" 
              placeholder="Quick find..." 
              className="w-full bg-slate-900/50 border border-slate-800 rounded-lg py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-blue-500/50"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {[
            { name: 'app', icon: Folder, open: true },
            { name: 'config', icon: Folder, open: false },
            { name: 'database', icon: Folder, open: false },
            { name: 'public', icon: Folder, open: false },
            { name: 'resources', icon: Folder, open: false },
            { name: 'routes', icon: Folder, open: true },
            { name: 'tests', icon: Folder, open: false },
          ].map((item, i) => (
            <div key={i}>
              <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 transition-all text-xs group">
                <ChevronRight className={cn("w-3 h-3 transition-transform", item.open && "rotate-90")} />
                <item.icon className="w-4 h-4 text-blue-400/70" />
                <span className="font-medium">{item.name}</span>
              </button>
              {item.open && item.name === 'app' && (
                <div className="ml-6 mt-1 space-y-1 border-l border-slate-800/50 pl-2">
                  <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-800/50 text-slate-400 text-xs">
                    <Folder className="w-3 h-3 text-blue-400/50" />
                    <span>Http</span>
                  </button>
                  <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg bg-blue-600/10 text-blue-400 text-xs">
                    <Folder className="w-3 h-3 text-blue-400" />
                    <span>Services</span>
                  </button>
                  <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-800/50 text-slate-400 text-xs">
                    <FileCode className="w-3 h-3 text-slate-500" />
                    <span>User.php</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="p-6 border-b border-slate-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/10 rounded-xl">
              <Folder className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">app / Services</h2>
              <p className="text-slate-500 text-xs">7 files in this directory</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all">
              <Filter className="w-4 h-4" />
            </button>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg">
              Generate All Tests
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/30 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                <th className="px-8 py-4">Name</th>
                <th className="px-8 py-4">Coverage</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Projected AI</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {files.map((file, i) => (
                <tr key={i} className="hover:bg-slate-800/10 transition-colors group">
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      {file.type === 'folder' ? (
                        <Folder className="w-4 h-4 text-blue-400" />
                      ) : (
                        <FileCode className="w-4 h-4 text-slate-400" />
                      )}
                      <span className="text-sm font-medium text-slate-200">{file.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden min-w-[100px]">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-1000",
                            file.coverage > 80 ? "bg-emerald-500" : 
                            file.coverage > 50 ? "bg-amber-500" : "bg-rose-500"
                          )}
                          style={{ width: `${file.coverage}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-400">{file.coverage}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold",
                      file.status === 'Healthy' ? "bg-emerald-500/10 text-emerald-400" :
                      file.status === 'Warning' ? "bg-amber-500/10 text-amber-400" :
                      "bg-rose-500/10 text-rose-400"
                    )}>
                      {file.status}
                    </span>
                  </td>
                  <td className="px-8 py-4">
                    <div className="flex items-center gap-1.5 text-blue-400 text-xs font-bold">
                      <Zap className="w-3 h-3 fill-current" />
                      <span>+{(100 - file.coverage) * 0.8}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button className="p-1.5 text-slate-600 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Summary Cards */}
        <div className="p-6 bg-[#0D0E1A] border-t border-slate-800/50 grid grid-cols-3 gap-6">
          {[
            { label: 'Coverage Health', value: 'Good', sub: '84% of critical paths covered', icon: ShieldCheck, color: 'text-emerald-400' },
            { label: 'Files Pending', value: '12', sub: 'Awaiting AI generation', icon: Clock, color: 'text-blue-400' },
            { label: 'Tokens Saved', value: '2.4M', sub: 'Manual coding equivalent', icon: Zap, color: 'text-amber-400' },
          ].map((card, i) => (
            <div key={i} className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
              <div className={cn("p-2 rounded-lg bg-slate-800", card.color.replace('text', 'bg').replace('400', '500/10'))}>
                <card.icon className={cn("w-5 h-5", card.color)} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{card.label}</div>
                <div className="text-lg font-bold text-white">{card.value}</div>
                <div className="text-[10px] text-slate-500">{card.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Insights Panel */}
      <div className="absolute bottom-8 right-8 w-80 bg-[#161827] border border-blue-500/30 rounded-2xl shadow-2xl p-6 shadow-blue-500/10 animate-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-400 fill-current" />
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Live Insights</h4>
          </div>
          <button className="text-slate-500 hover:text-white">
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-4">
          <div className="p-3 bg-blue-500/5 border border-blue-500/20 rounded-xl">
            <p className="text-xs text-blue-200 leading-relaxed">
              AI detected <span className="text-white font-bold">3 untested edge cases</span> in <code className="bg-blue-900/50 px-1 rounded">AuthService.php</code>.
            </p>
            <button className="mt-2 text-[10px] font-bold text-blue-400 hover:underline">Fix Now →</button>
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
            <span>AI CONFIDENCE</span>
            <span className="text-emerald-400">94%</span>
          </div>
          <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[94%]" />
          </div>
        </div>
      </div>
    </div>
  );
}
