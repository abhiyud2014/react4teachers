import React, { useEffect, useRef, useState } from 'react';
import {
  Globe,
  Play,
  RotateCcw,
  Terminal as TerminalIcon,
  Zap,
} from 'lucide-react';
import { TerminalStep } from '../types/curriculum';

interface TerminalLabProps {
  steps: TerminalStep[];
  shellHint?: string[];
  segmentId: string;
}

interface ExecutedEntry {
  promptDir: string;
  command: string;
  output: string[];
  interactivePrompts?: TerminalStep['interactivePrompts'];
}

export const TerminalLab: React.FC<TerminalLabProps> = ({
  steps,
  shellHint = [],
  segmentId,
}) => {
  const [shellType, setShellType] = useState<'cmd' | 'powershell'>('cmd');
  const [speed, setSpeed] = useState<1 | 2 | 0>(1); // 0 = instant
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [history, setHistory] = useState<ExecutedEntry[]>([]);
  const [showBrowser, setShowBrowser] = useState(false);
  const [browserUrl, setBrowserUrl] = useState('http://localhost:5173/');
  const [viteCount, setViteCount] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [currentDir, setCurrentDir] = useState('C:\\Users\\Beginner\\Desktop');
  const [promptSelections, setPromptSelections] = useState<Record<number, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset simulation when segment changes
  useEffect(() => {
    setIsPlaying(true);
    setCurrentStepIdx(0);
    setTypedChars(0);
    setHistory([]);
    setShowBrowser(false);
    setViteCount(0);
    setPromptSelections({});
    if (steps[0]?.promptDir) {
      setCurrentDir(steps[0].promptDir.replace(/>$/, '').replace(/^PS /, ''));
    }
  }, [segmentId, steps]);

  // Auto-scroll terminal output
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, typedChars, showBrowser]);

  // Typing animation engine
  useEffect(() => {
    if (!isPlaying || currentStepIdx >= steps.length) return;
    const step = steps[currentStepIdx];

    if (speed === 0) {
      // Instant completion of remaining steps
      const rest = steps.slice(currentStepIdx).map((s) => ({
        promptDir: s.promptDir,
        command: s.command,
        output: s.output,
        interactivePrompts: s.interactivePrompts,
      }));
      setHistory((prev) => [...prev, ...rest]);
      const browserStep = steps.find((s) => s.opensBrowserUrl);
      if (browserStep?.opensBrowserUrl) {
        setBrowserUrl(browserStep.opensBrowserUrl);
        setShowBrowser(true);
      }
      setCurrentStepIdx(steps.length);
      setTypedChars(0);
      setIsPlaying(false);
      return;
    }

    const delayMs = speed === 2 ? 18 : 38;

    if (typedChars < step.command.length) {
      const timer = setTimeout(() => {
        setTypedChars((c) => c + 1);
      }, delayMs);
      return () => clearTimeout(timer);
    }

    // Finished typing current command; pause briefly then execute
    const execTimer = setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        {
          promptDir: step.promptDir,
          command: step.command,
          output: step.output,
          interactivePrompts: step.interactivePrompts,
        },
      ]);
      if (step.opensBrowserUrl) {
        setBrowserUrl(step.opensBrowserUrl);
        setShowBrowser(true);
      }
      setCurrentStepIdx((idx) => idx + 1);
      setTypedChars(0);
    }, speed === 2 ? 220 : 420);

    return () => clearTimeout(execTimer);
  }, [isPlaying, currentStepIdx, typedChars, steps, speed]);

  const handleReplay = () => {
    setHistory([]);
    setCurrentStepIdx(0);
    setTypedChars(0);
    setShowBrowser(false);
    setViteCount(0);
    setIsPlaying(true);
  };

  const formatPrompt = (rawPrompt: string) => {
    const clean = rawPrompt.replace(/^PS /, '');
    return shellType === 'powershell' ? `PS ${clean}` : clean;
  };

  const evaluateUserCommand = (cmdRaw: string) => {
    const cmd = cmdRaw.trim();
    if (!cmd) return;

    if (cmd === 'clear' || cmd === 'cls') {
      setHistory([]);
      return;
    }

    let out: string[] = [];
    let nextDir = currentDir;

    if (cmd === 'node --version' || cmd === 'node -v') {
      out = ['v22.14.0'];
    } else if (cmd === 'npm --version' || cmd === 'npm -v') {
      out = ['10.9.2'];
    } else if (cmd === 'npx --version') {
      out = ['10.9.2'];
    } else if (cmd.startsWith('cd ')) {
      const target = cmd.slice(3).trim();
      if (target === '..') {
        const parts = currentDir.split('\\');
        if (parts.length > 2) parts.pop();
        nextDir = parts.join('\\');
      } else {
        nextDir = `${currentDir}\\${target}`;
      }
      setCurrentDir(nextDir);
    } else if (cmd === 'dir' || cmd === 'ls') {
      out = [
        ' Directory of ' + currentDir,
        '',
        '<DIR>          node_modules',
        '<DIR>          public',
        '<DIR>          src',
        '               index.html',
        '               package.json',
        '               vite.config.js',
      ];
    } else if (cmd.startsWith('mkdir ')) {
      const folder = cmd.slice(6).trim();
      out = [`Created directory: ${folder}`];
    } else if (cmd.startsWith('npm create vite') || cmd.startsWith('npm init vite')) {
      out = [
        'Scaffolding project in ' + currentDir + '...',
        'Done. Now run:',
        '  cd my-app',
        '  npm install',
        '  npm run dev',
      ];
    } else if (cmd === 'npm install' || cmd === 'npm i') {
      out = ['added 178 packages, and audited 179 packages in 3.2s', 'found 0 vulnerabilities'];
    } else if (cmd.startsWith('npm install ')) {
      const pkg = cmd.replace('npm install ', '').trim();
      out = [`added ${pkg} to dependencies in package.json (1 package added)`];
    } else if (cmd.startsWith('npm uninstall ')) {
      const pkg = cmd.replace('npm uninstall ', '').trim();
      out = [`removed ${pkg} from dependencies in package.json`];
    } else if (cmd === 'npm list') {
      out = ['my-app@0.0.0', '├── react@19.0.0', '├── react-dom@19.0.0', '└── vite@6.2.0'];
    } else if (cmd === 'npm run dev') {
      out = [
        '  VITE v6.2.0  ready in 198 ms',
        '',
        '  ➜  Local:   http://localhost:5173/',
        '  ➜  Network: use --host to expose',
      ];
      setBrowserUrl('http://localhost:5173/');
      setShowBrowser(true);
    } else if (cmd === 'npm run build') {
      out = [
        'vite v6.2.0 building for production...',
        '✓ 42 modules transformed.',
        'dist/index.html                  0.46 kB',
        'dist/assets/index-B7x9kL2a.js  143.12 kB',
      ];
    } else if (cmd === 'npm run preview') {
      out = ['  ➜  Local:   http://localhost:4173/'];
      setBrowserUrl('http://localhost:4173/');
      setShowBrowser(true);
    } else if (cmd === 'code .') {
      out = ['Opening ' + currentDir + ' in Visual Studio Code...'];
    } else if (cmd === 'git init') {
      out = [`Initialized empty Git repository in ${currentDir}\\.git\\`];
    } else if (cmd === 'git status') {
      out = ['On branch main', 'Changes to be committed: index.html, package.json, src/'];
    } else if (cmd === 'git add .') {
      out = ['Staged all modified and untracked files.'];
    } else if (cmd.startsWith('git commit')) {
      out = ['[main a1b2c3d] Committed changes cleanly.'];
    } else if (cmd === 'help') {
      out = [
        'Try commands from the guide:',
        '  node --version | npm --version | npx --version',
        '  npm create vite@latest my-app -- --template react',
        '  cd my-app | dir | mkdir components | code .',
        '  npm install | npm run dev | npm run build | clear',
      ];
    } else {
      out = [
        `Executed: ${cmd}`,
        "Tip: Type 'help' to see all simulated Windows + Vite commands.",
      ];
    }

    setHistory((prev) => [
      ...prev,
      {
        promptDir: `${currentDir}>`,
        command: cmd,
        output: out,
      },
    ]);
    setUserInput('');
  };

  const activeStep = steps[currentStepIdx];

  return (
    <div className="space-y-4">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
            <button
              type="button"
              onClick={() => setShellType('cmd')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                shellType === 'cmd'
                  ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-950 dark:text-zinc-100'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              CMD
            </button>
            <button
              type="button"
              onClick={() => setShellType('powershell')}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                shellType === 'powershell'
                  ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-950 dark:text-zinc-100'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              PowerShell
            </button>
          </div>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {isPlaying ? 'Typing commands...' : 'Interactive ready'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
            {([1, 2, 0] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => setSpeed(spd)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  speed === spd
                    ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-950 dark:text-zinc-100'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {spd === 0 ? 'Instant' : `${spd}x`}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            disabled={currentStepIdx >= steps.length && !isPlaying}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{isPlaying ? 'Pause' : 'Resume'}</span>
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Typing</span>
          </button>
        </div>
      </div>

      {/* Terminal + optional Live Browser Split */}
      <div className={`grid gap-4 ${showBrowser ? 'lg:grid-cols-12' : 'grid-cols-1'}`}>
        <div
          className={`${
            showBrowser ? 'lg:col-span-7' : ''
          } overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-sm`}
        >
          {/* Window chrome */}
          <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/90 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <TerminalIcon className="h-4 w-4 text-zinc-400" />
              <span className="font-mono text-xs text-zinc-300">
                {shellType === 'cmd' ? 'Command Prompt (cmd.exe)' : 'Windows PowerShell'}
              </span>
            </div>
            <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
              {Math.min(currentStepIdx, steps.length)}/{steps.length} steps
            </span>
          </div>

          {/* Terminal body */}
          <div
            ref={scrollRef}
            className="max-h-[360px] min-h-[240px] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
          >
            {history.map((entry, i) => (
              <div key={i} className="mb-3">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className={shellType === 'powershell' ? 'text-sky-400' : 'text-emerald-400'}>
                    {formatPrompt(entry.promptDir)}
                  </span>
                  <span className="text-zinc-100">{entry.command}</span>
                </div>

                {/* Interactive Vite prompt choices if present */}
                {entry.interactivePrompts && (
                  <div className="my-2 space-y-2 rounded-lg border border-zinc-800 bg-zinc-900/60 p-3">
                    {entry.interactivePrompts.map((pr, pIdx) => {
                      const activeChoice = promptSelections[pIdx] || pr.selected;
                      return (
                        <div key={pIdx} className="space-y-1">
                          <div className="text-xs text-cyan-300">{pr.question}</div>
                          <div className="flex flex-wrap gap-1.5">
                            {pr.choices.map((ch) => (
                              <button
                                key={ch}
                                type="button"
                                onClick={() =>
                                  setPromptSelections((prev) => ({ ...prev, [pIdx]: ch }))
                                }
                                className={`rounded px-2 py-0.5 text-xs transition-colors ${
                                  activeChoice === ch
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200'
                                }`}
                              >
                                {activeChoice === ch ? `› ${ch}` : ch}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {entry.output.map((line, lIdx) => (
                  <div
                    key={lIdx}
                    className={`whitespace-pre-wrap ${
                      line.includes('Local:')
                        ? 'text-cyan-300 font-medium'
                        : line.includes('VITE')
                        ? 'text-emerald-400 font-semibold'
                        : 'text-zinc-400'
                    }`}
                  >
                    {line || '\u00A0'}
                  </div>
                ))}
              </div>
            ))}

            {/* Currently typing line */}
            {activeStep && (
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className={shellType === 'powershell' ? 'text-sky-400' : 'text-emerald-400'}>
                  {formatPrompt(activeStep.promptDir)}
                </span>
                <span className="text-zinc-100">
                  {activeStep.command.slice(0, typedChars)}
                  <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-zinc-200" />
                </span>
              </div>
            )}

            {/* User interactive input once auto-typing pauses or finishes */}
            {!activeStep && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  evaluateUserCommand(userInput);
                }}
                className="mt-2 flex items-center gap-2"
              >
                <span className={shellType === 'powershell' ? 'text-sky-400' : 'text-emerald-400'}>
                  {formatPrompt(`${currentDir}>`)}
                </span>
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Type a command and press Enter (e.g. npm run dev)..."
                  aria-label="Interactive terminal command input"
                  className="min-w-0 flex-1 bg-transparent text-zinc-100 placeholder:text-zinc-600 focus:outline-none"
                />
              </form>
            )}
          </div>

          {/* Clickable command try-it chips */}
          {shellHint.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 border-t border-zinc-800 bg-zinc-900/60 px-4 py-2.5">
              <span className="text-xs text-zinc-400">Try typing:</span>
              {shellHint.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => evaluateUserCommand(cmd)}
                  className="rounded-md border border-zinc-700 bg-zinc-800/80 px-2.5 py-1 font-mono text-xs text-zinc-200 hover:border-blue-500 hover:text-white transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Simulated Live Browser Preview when npm run dev executes */}
        {showBrowser && (
          <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span className="font-mono">{browserUrl}</span>
              </div>
              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                Running
              </span>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <div className="mb-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                  <Zap className="h-6 w-6" />
                </div>
              </div>
              <h4 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                Vite + React
              </h4>
              <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                First Milestone Reached
              </p>
              <button
                type="button"
                onClick={() => setViteCount((c) => c + 1)}
                className="mt-5 rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-2 font-mono text-sm font-medium text-zinc-900 hover:border-blue-500 hover:bg-blue-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:border-blue-400"
              >
                count is {viteCount}
              </button>
              <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                Edit <code className="font-mono text-zinc-700 dark:text-zinc-300">src/App.jsx</code> and save to test HMR
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
