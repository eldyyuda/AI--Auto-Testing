import React, { useState } from 'react';
import { 
  Play, 
  Save, 
  Share2, 
  ChevronDown, 
  MessageSquare, 
  Send, 
  Terminal,
  CheckCircle2,
  XCircle,
  FileCode,
  Sparkles,
  Zap,
  MoreHorizontal
} from 'lucide-react';
import { cn } from '../lib/utils';

const originalCode = `<?php

namespace App\\Services;

class AuthService
{
    protected $userRepository;

    public function __construct(UserRepository $userRepository)
    {
        $this->userRepository = $userRepository;
    }

    public function login(array $credentials)
    {
        $user = $this->userRepository->findByEmail($credentials['email']);

        if (!$user || !password_verify($credentials['password'], $user->password)) {
            throw new AuthenticationException('Invalid credentials');
        }

        if (!$user->is_active) {
            throw new AccountDisabledException('Account is disabled');
        }

        return $user->createToken('auth_token')->plainTextToken;
    }
}`;

const generatedCode = `<?php

namespace Tests\\Unit;

use Tests\\TestCase;
use App\\Services\\AuthService;
use App\\Repositories\\UserRepository;
use App\\Models\\User;
use Illuminate\\Foundation\\Testing\\RefreshDatabase;

class AuthServiceTest extends TestCase
{
    use RefreshDatabase;

    protected $authService;
    protected $userRepository;

    protected function setUp(): void
    {
        parent::setUp();
        $this->userRepository = $this->mock(UserRepository::class);
        $this->authService = new AuthService($this->userRepository);
    }

    public function test_login_returns_token_on_success()
    {
        $user = User::factory()->make([
            'password' => bcrypt('password123'),
            'is_active' => true
        ]);

        $this->userRepository->shouldReceive('findByEmail')
            ->once()
            ->with('test@example.com')
            ->andReturn($user);

        $token = $this->authService->login([
            'email' => 'test@example.com',
            'password' => 'password123'
        ]);

        $this->assertIsString($token);
    }
}`;

export function TestWorkspace() {
  const [chatInput, setChatInput] = useState('');
  const [activeFile, setActiveFile] = useState('AuthService.php');

  return (
    <div className="flex h-full animate-in fade-in duration-500 overflow-hidden">
      {/* Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <div className="h-12 border-b border-slate-800/50 bg-[#0D0E1A] flex items-center justify-between px-4">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {[
              { name: 'AuthService.php', active: true },
              { name: 'AuthServiceTest.php', active: false },
              { name: 'UserRepository.php', active: false },
            ].map((file, i) => (
              <button 
                key={i}
                onClick={() => setActiveFile(file.name)}
                className={cn(
                  "flex items-center gap-2 px-3 py-1.5 rounded-t-lg text-xs font-medium transition-all border-b-2",
                  activeFile === file.name 
                    ? "bg-slate-800/50 text-blue-400 border-blue-500" 
                    : "text-slate-500 border-transparent hover:text-slate-300"
                )}
              >
                <FileCode className="w-3 h-3" />
                {file.name}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
              <Save className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-all">
              <Share2 className="w-4 h-4" />
            </button>
            <div className="w-px h-4 bg-slate-800 mx-1" />
            <button className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-lg active:scale-95">
              <Play className="w-3 h-3 fill-current" />
              Run Test
            </button>
          </div>
        </div>

        {/* Code Editor Split View */}
        <div className="flex-1 flex overflow-hidden">
          {/* Original Source */}
          <div className="flex-1 flex flex-col border-r border-slate-800/50">
            <div className="px-4 py-2 bg-slate-900/50 border-b border-slate-800/50 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Original Source (PHP)</span>
              <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold">
                <CheckCircle2 className="w-3 h-3" />
                Read Only
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#0A0B14] p-4 font-mono text-sm leading-relaxed text-slate-300">
              <pre className="whitespace-pre-wrap">
                {originalCode.split('\n').map((line, i) => (
                  <div key={i} className="flex group">
                    <span className="w-10 text-slate-700 text-right pr-4 select-none group-hover:text-slate-500 transition-colors">{i + 1}</span>
                    <span className={cn(
                      line.includes('public function') ? "text-blue-400" :
                      line.includes('class') ? "text-amber-400" :
                      line.includes('throw') ? "text-rose-400" :
                      line.includes('return') ? "text-purple-400" : "text-slate-300"
                    )}>{line}</span>
                  </div>
                ))}
              </pre>
            </div>
          </div>

          {/* Generated Test */}
          <div className="flex-1 flex flex-col">
            <div className="px-4 py-2 bg-slate-900/50 border-b border-slate-800/50 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Generated Test (PHPUnit)</span>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-[10px] text-blue-400 font-bold bg-blue-400/10 px-2 py-0.5 rounded-full">
                  <Sparkles className="w-3 h-3 fill-current" />
                  AI Generated
                </div>
                <button className="text-slate-500 hover:text-white">
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto bg-[#0D0E1A] p-4 font-mono text-sm leading-relaxed text-slate-300">
              <pre className="whitespace-pre-wrap">
                {generatedCode.split('\n').map((line, i) => (
                  <div key={i} className="flex group">
                    <span className="w-10 text-slate-700 text-right pr-4 select-none group-hover:text-slate-500 transition-colors">{i + 1}</span>
                    <span className={cn(
                      line.includes('public function') ? "text-emerald-400" :
                      line.includes('assert') ? "text-blue-400" :
                      line.includes('mock') ? "text-purple-400" : "text-slate-300"
                    )}>{line}</span>
                  </div>
                ))}
              </pre>
            </div>
          </div>
        </div>

        {/* Output Console */}
        <div className="h-48 border-t border-slate-800/50 bg-[#0D0E1A] flex flex-col">
          <div className="px-4 py-2 border-b border-slate-800/50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-slate-400" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Output Console</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-400">
                <CheckCircle2 className="w-3 h-3" />
                1 Passed
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-rose-400">
                <XCircle className="w-3 h-3" />
                0 Failed
              </div>
              <button className="text-slate-500 hover:text-white">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-1">
            <div className="text-slate-500">PHPUnit 9.5.20 by Sebastian Bergmann and contributors.</div>
            <div className="text-slate-300">. <span className="text-emerald-400 font-bold">1 / 1 (100%)</span></div>
            <div className="text-slate-300">Time: 00:00.045, Memory: 20.00 MB</div>
            <div className="text-emerald-400 font-bold mt-2">OK (1 test, 1 assertion)</div>
            <div className="text-blue-400 mt-2">Coverage: 84.2% (+12.4%)</div>
          </div>
        </div>
      </div>

      {/* AI Copilot Sidebar */}
      <div className="w-80 border-l border-slate-800/50 bg-[#0D0E1A] flex flex-col">
        <div className="p-4 border-b border-slate-800/50 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Sparkles className="w-4 h-4 text-white fill-current" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">AI Copilot</h3>
            <p className="text-[10px] text-emerald-400 font-bold">Online & Ready</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-slate-800/30 border border-slate-800 p-3 rounded-xl">
            <p className="text-xs text-slate-400 leading-relaxed">
              I've generated a unit test for <span className="text-white font-bold">login()</span>. It covers the success path. Would you like me to add tests for the <span className="text-rose-400">AuthenticationException</span> cases?
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-1">Suggested Actions</div>
            {[
              'Add failure path tests',
              'Mock database factory',
              'Check for race conditions',
            ].map((action, i) => (
              <button key={i} className="w-full text-left px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all">
                {action}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-slate-800/50">
          <div className="relative">
            <textarea 
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask AI to modify tests..." 
              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 pr-10 text-xs focus:outline-none focus:border-blue-500/50 min-h-[80px] resize-none"
            />
            <button className="absolute bottom-3 right-3 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-all">
              <Send className="w-3 h-3" />
            </button>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-500">
            <Zap className="w-3 h-3 text-amber-500" />
            <span>Using Gemini 3.1 Pro Model</span>
          </div>
        </div>
      </div>
    </div>
  );
}
