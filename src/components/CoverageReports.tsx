import React from 'react';
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  ChevronRight, 
  TrendingUp, 
  TrendingDown,
  FileText,
  GitBranch,
  ShieldAlert,
  CheckCircle2,
  FileCode2,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';

const directories = [
  { name: 'app/Http/Controllers', coverage: 82, delta: '+12.4%', status: 'up' },
  { name: 'app/Models', coverage: 95, delta: '+2.1%', status: 'up' },
  { name: 'app/Services', coverage: 74, delta: '-5.2%', status: 'down' },
  { name: 'app/Providers', coverage: 100, delta: '0%', status: 'neutral' },
  { name: 'app/Console', coverage: 45, delta: '+30.0%', status: 'up' },
];

export function CoverageReports() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-white tracking-tight">Detailed Delta Reporting</h1>
              <span className="px-2 py-0.5 bg-blue-500/10 text-blue-400 text-[10px] font-bold rounded-full border border-blue-500/20 uppercase tracking-wider">v2.4.0</span>
            </div>
            <p className="text-slate-500 text-sm flex items-center gap-2">
              <GitBranch className="w-3 h-3" />
              Comparing <span className="text-white font-medium">main</span> (84.2%) vs <span className="text-white font-medium">develop</span> (72.4%)
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-sm font-medium transition-all">
            <Share2 className="w-4 h-4" />
            Share Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition-all shadow-lg">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#161827] to-[#0D0E1A] border border-slate-800/50 p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-3xl" />
          <div className="text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-2">Overall Project Coverage</div>
          <div className="flex items-end gap-3 mb-4">
            <div className="text-4xl font-bold text-white tracking-tight">84.2%</div>
            <div className="flex items-center gap-1 text-emerald-400 text-sm font-bold mb-1">
              <TrendingUp className="w-4 h-4" />
              +11.8%
            </div>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[84.2%] shadow-[0_0_10px_rgba(37,99,235,0.5)]" />
          </div>
        </div>

        <div className="bg-[#0D0E1A] border border-slate-800/50 p-6 rounded-2xl">
          <div className="text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-2">Testing Debt</div>
          <div className="flex items-center justify-between mb-4">
            <div className="text-4xl font-bold text-rose-400 tracking-tight">15.8%</div>
            <div className="p-2 bg-rose-500/10 rounded-xl">
              <ShieldAlert className="w-6 h-6 text-rose-400" />
            </div>
          </div>
          <p className="text-slate-500 text-xs leading-relaxed">
            Approximately <span className="text-white font-bold">1,240 lines</span> of critical business logic remain uncovered by current test suites.
          </p>
        </div>

        <div className="bg-[#0D0E1A] border border-slate-800/50 p-6 rounded-2xl flex flex-col justify-between">
          <div className="text-slate-500 text-[10px] uppercase tracking-widest font-bold mb-4">Export Options</div>
          <div className="grid grid-cols-2 gap-3">
            {['JSON', 'HTML', 'CSV', 'XML'].map((format) => (
              <button key={format} className="flex items-center justify-center gap-2 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-slate-400 hover:border-blue-500/50 hover:text-white transition-all">
                <FileText className="w-3 h-3" />
                {format}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Directory Breakdown */}
        <div className="lg:col-span-1 bg-[#0D0E1A] border border-slate-800/50 rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-800/50">
            <h3 className="text-lg font-bold text-white">Directory Breakdown</h3>
          </div>
          <div className="divide-y divide-slate-800/50">
            {directories.map((dir, i) => (
              <div key={i} className="p-4 hover:bg-slate-800/20 transition-all group cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">{dir.name}</span>
                  <div className={cn(
                    "flex items-center gap-1 text-[10px] font-bold",
                    dir.status === 'up' ? "text-emerald-400" : 
                    dir.status === 'down' ? "text-rose-400" : "text-slate-500"
                  )}>
                    {dir.status === 'up' ? <TrendingUp className="w-3 h-3" /> : 
                     dir.status === 'down' ? <TrendingDown className="w-3 h-3" /> : null}
                    {dir.delta}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-1000",
                        dir.coverage > 80 ? "bg-emerald-500" : 
                        dir.coverage > 50 ? "bg-amber-500" : "bg-rose-500"
                      )}
                      style={{ width: `${dir.coverage}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">{dir.coverage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Code View Preview */}
        <div className="lg:col-span-2 bg-[#0D0E1A] border border-slate-800/50 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileCode2 className="w-5 h-5 text-blue-400" />
              <div>
                <h3 className="text-lg font-bold text-white">Branch Logic Coverage</h3>
                <p className="text-slate-500 text-xs">AuthService.php • Lines 12-45</p>
              </div>
            </div>
            <button className="text-slate-500 hover:text-white">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 bg-[#0A0B14] p-4 font-mono text-xs leading-relaxed overflow-y-auto">
            {[
              { line: 12, code: 'public function login(array $credentials)', status: 'covered' },
              { line: 13, code: '{', status: 'covered' },
              { line: 14, code: '    $user = $this->userRepository->findByEmail($credentials["email"]);', status: 'covered' },
              { line: 15, code: '', status: 'none' },
              { line: 16, code: '    if (!$user || !password_verify($credentials["password"], $user->password)) {', status: 'covered' },
              { line: 17, code: '        throw new AuthenticationException("Invalid credentials");', status: 'uncovered' },
              { line: 18, code: '    }', status: 'covered' },
              { line: 19, code: '', status: 'none' },
              { line: 20, code: '    if (!$user->is_active) {', status: 'uncovered' },
              { line: 21, code: '        throw new AccountDisabledException("Account is disabled");', status: 'uncovered' },
              { line: 22, code: '    }', status: 'uncovered' },
              { line: 23, code: '', status: 'none' },
              { line: 24, code: '    return $user->createToken("auth_token")->plainTextToken;', status: 'covered' },
              { line: 25, code: '}', status: 'covered' },
            ].map((item, i) => (
              <div key={i} className="flex group">
                <div className={cn(
                  "w-1 h-full absolute left-0",
                  item.status === 'covered' ? "bg-emerald-500/50" : 
                  item.status === 'uncovered' ? "bg-rose-500/50" : ""
                )} />
                <span className="w-10 text-slate-700 text-right pr-4 select-none">{item.line}</span>
                <span className={cn(
                  "flex-1 px-2 rounded transition-colors",
                  item.status === 'covered' ? "bg-emerald-500/5 text-slate-300" : 
                  item.status === 'uncovered' ? "bg-rose-500/5 text-slate-400" : "text-slate-500"
                )}>
                  {item.code}
                </span>
                {item.status === 'uncovered' && (
                  <span className="ml-2 text-[8px] font-bold text-rose-400 uppercase tracking-tighter self-center opacity-0 group-hover:opacity-100 transition-opacity">Missing Test</span>
                )}
              </div>
            ))}
          </div>
          <div className="p-4 bg-slate-900/50 border-t border-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Covered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-rose-500 rounded-full" />
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Uncovered</span>
              </div>
            </div>
            <button className="text-blue-400 text-[10px] font-bold hover:underline uppercase tracking-widest">Generate Missing Tests</button>
          </div>
        </div>
      </div>
    </div>
  );
}
