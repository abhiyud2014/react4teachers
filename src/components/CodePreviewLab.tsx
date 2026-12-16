import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Edit3,
  Eye,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { Segment } from '../types/curriculum';

interface CodePreviewLabProps {
  snippet: NonNullable<Segment['codeSnippet']>;
  segmentId: string;
}

function extractTagText(code: string, tag: string, fallback: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = code.match(regex);
  if (!match) return fallback;
  return match[1].replace(/<[^>]+>/g, '').trim() || fallback;
}

export const CodePreviewLab: React.FC<CodePreviewLabProps> = ({
  snippet,
  segmentId,
}) => {
  const [speed, setSpeed] = useState<1 | 2 | 0>(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [typedLen, setTypedLen] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [customCode, setCustomCode] = useState(snippet.code);

  // Interactive preview states
  const [counter, setCounter] = useState(0);
  const [effectMounted, setEffectMounted] = useState(true);
  const [effectLogs, setEffectLogs] = useState<string[]>(['Component mounted']);
  const [prop1Title, setProp1Title] = useState('Web Development');
  const [prop1Desc, setProp1Desc] = useState('Building modern websites.');
  const [prop2Title, setProp2Title] = useState('AI Training');
  const [prop2Desc, setProp2Desc] = useState('Learning practical AI applications.');
  const [messyFormatted, setMessyFormatted] = useState(false);
  const [muiClicks, setMuiClicks] = useState(0);
  const [vitestStatus, setVitestStatus] = useState<'idle' | 'running' | 'passed'>('idle');

  // Form Zod state
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Additional interactive states for expanded curriculum labs
  const [jsxFixed, setJsxFixed] = useState(false);
  const [students, setStudents] = useState(['Aarav', 'Diya', 'Kabir', 'Meera']);
  const [studentQuery, setStudentQuery] = useState('');
  const [newStudent, setNewStudent] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showTips, setShowTips] = useState(true);
  const [gridPreviewCols, setGridPreviewCols] = useState<1 | 2 | 3>(3);
  const [ctxTheme, setCtxTheme] = useState<'light' | 'dark'>('light');
  const [showEnvValue, setShowEnvValue] = useState(false);

  // Reset on segment change
  useEffect(() => {
    setIsPlaying(true);
    setTypedLen(0);
    setIsEditing(false);
    setCustomCode(snippet.code);
    setCounter(0);
    setEffectMounted(true);
    setEffectLogs(['Component mounted']);
    setMessyFormatted(false);
    setMuiClicks(0);
    setVitestStatus('idle');
    setFormState({ name: '', email: '', message: '' });
    setFormErrors({});
    setFormSubmitted(false);
    setJsxFixed(false);
    setStudents(['Aarav', 'Diya', 'Kabir', 'Meera']);
    setStudentQuery('');
    setNewStudent('');
    setIsLoggedIn(false);
    setShowTips(true);
    setGridPreviewCols(3);
    setCtxTheme('light');
    setShowEnvValue(false);
  }, [segmentId, snippet.code]);

  // Auto-typing effect
  useEffect(() => {
    if (!isPlaying || isEditing) return;

    if (speed === 0) {
      setTypedLen(snippet.code.length);
      setIsPlaying(false);
      return;
    }

    if (typedLen >= snippet.code.length) {
      setIsPlaying(false);
      return;
    }

    const step = speed === 2 ? 4 : 2;
    const delay = speed === 2 ? 12 : 20;
    const timer = setTimeout(() => {
      setTypedLen((len) => Math.min(snippet.code.length, len + step));
    }, delay);

    return () => clearTimeout(timer);
  }, [isPlaying, isEditing, typedLen, snippet.code, speed]);

  const displayedCode = isEditing ? customCode : snippet.code.slice(0, typedLen);
  const progressPct = Math.round((displayedCode.length / Math.max(1, snippet.code.length)) * 100);
  const lines = displayedCode.split('\n');

  const handleReplay = () => {
    setIsEditing(false);
    setTypedLen(0);
    setIsPlaying(true);
  };

  const handleToggleEffectMount = () => {
    if (effectMounted) {
      setEffectMounted(false);
      setEffectLogs((prev) => [...prev, 'Component cleanup']);
    } else {
      setEffectMounted(true);
      setEffectLogs((prev) => [...prev, 'Component mounted']);
    }
  };

  const handleZodSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (formState.name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errs.email = 'Enter a valid email address';
    }
    if (formState.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    setFormErrors(errs);
    setFormSubmitted(Object.keys(errs).length === 0);
  };

  const runVitest = () => {
    setVitestStatus('running');
    setTimeout(() => setVitestStatus('passed'), 450);
  };

  const renderLivePreview = () => {
    const codeToParse = isEditing ? customCode : snippet.code;
    const ready = isEditing || typedLen > 20;

    switch (snippet.previewType) {
      case 'first-edit': {
        const h1Text = extractTagText(displayedCode, 'h1', 'My First React Application');
        const pText = extractTagText(displayedCode, 'p', 'Learning React with Vite.');
        const btnText = extractTagText(displayedCode, 'button', 'Click Me');
        return (
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>HMR Live Browser Output</span>
              <span className="font-mono">{ready ? 'Updated' : 'Waiting...'}</span>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-950">
              <h1 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-100">
                {h1Text}
              </h1>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{pText}</p>
              <button
                type="button"
                onClick={() => setCounter((c) => c + 1)}
                className="mt-4 rounded-md border border-zinc-300 bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
              >
                {btnText} {counter > 0 ? `(${counter})` : ''}
              </button>
            </div>
          </div>
        );
      }

      case 'main-render': {
        const activeStep = Math.min(5, Math.ceil((progressPct / 100) * 5));
        const chain = [
          '1. Browser loads index.html',
          '2. src/main.jsx executes',
          '3. React finds <div id="root">',
          '4. React renders <App /> inside #root',
          '5. Website becomes visible on screen',
        ];
        return (
          <div className="space-y-2.5 p-5">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Rendering Pipeline Execution
            </div>
            {chain.map((label, idx) => {
              const reached = idx < activeStep;
              return (
                <div
                  key={label}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors ${
                    reached
                      ? 'border-blue-200 bg-blue-50/70 text-zinc-900 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-zinc-100'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-500'
                  }`}
                >
                  <span>{label}</span>
                  {reached && <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />}
                </div>
              );
            })}
          </div>
        );
      }

      case 'header-comp': {
        const company = extractTagText(codeToParse, 'h2', 'My Company');
        return (
          <div className="space-y-4 p-5">
            <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-950">
              <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
                <span className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  {company}
                </span>
                <nav className="flex items-center gap-4 text-xs text-blue-600 dark:text-blue-400">
                  <a href="#preview-home" onClick={(e) => e.preventDefault()} className="hover:underline">
                    Home
                  </a>
                  <a href="#preview-about" onClick={(e) => e.preventDefault()} className="hover:underline">
                    About
                  </a>
                  <a href="#preview-contact" onClick={(e) => e.preventDefault()} className="hover:underline">
                    Contact
                  </a>
                </nav>
              </header>
              <div className="p-4">
                <h1 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Welcome to My Website
                </h1>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  &lt;Header /&gt; is composed inside App.jsx as a reusable component.
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'props-cards':
        return (
          <div className="space-y-4 p-5">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950">
                <div className="text-[11px] font-mono text-zinc-400">ServiceCard #1</div>
                <h3 className="mt-1 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {prop1Title}
                </h3>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{prop1Desc}</p>
              </div>
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950">
                <div className="text-[11px] font-mono text-zinc-400">ServiceCard #2</div>
                <h3 className="mt-1 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {prop2Title}
                </h3>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{prop2Desc}</p>
              </div>
            </div>
            <div className="grid gap-2 border-t border-zinc-200 pt-3 dark:border-zinc-800 sm:grid-cols-2">
              <label className="text-xs text-zinc-500 dark:text-zinc-400">
                Card 1 Title Prop
                <input
                  type="text"
                  value={prop1Title}
                  onChange={(e) => setProp1Title(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
              <label className="text-xs text-zinc-500 dark:text-zinc-400">
                Card 2 Title Prop
                <input
                  type="text"
                  value={prop2Title}
                  onChange={(e) => setProp2Title(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
              <label className="text-xs text-zinc-500 dark:text-zinc-400">
                Card 1 Description Prop
                <input
                  type="text"
                  value={prop1Desc}
                  onChange={(e) => setProp1Desc(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
              <label className="text-xs text-zinc-500 dark:text-zinc-400">
                Card 2 Description Prop
                <input
                  type="text"
                  value={prop2Desc}
                  onChange={(e) => setProp2Desc(e.target.value)}
                  className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
            </div>
          </div>
        );

      case 'usestate-counter':
        return (
          <div className="flex flex-col items-center justify-center p-6 text-center">
            <div className="text-xs text-zinc-500 dark:text-zinc-400">Live React State</div>
            <h1 className="mt-2 font-display text-3xl font-bold text-zinc-900 tabular-nums dark:text-zinc-100">
              Counter: {counter}
            </h1>
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCounter((c) => c + 1)}
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
              >
                Increase
              </button>
              <button
                type="button"
                onClick={() => setCounter(0)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                Reset
              </button>
            </div>
          </div>
        );

      case 'useeffect-log':
        return (
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Status: {effectMounted ? 'Mounted in DOM' : 'Unmounted (Cleaned Up)'}
              </span>
              <button
                type="button"
                onClick={handleToggleEffectMount}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                {effectMounted ? 'Unmount Component' : 'Mount Component'}
              </button>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs text-zinc-300">
              <div className="mb-1.5 flex items-center gap-1.5 text-zinc-500">
                <Terminal className="h-3.5 w-3.5" />
                <span>Browser DevTools Console</span>
              </div>
              {effectLogs.map((log, i) => (
                <div
                  key={i}
                  className={
                    log.includes('cleanup') ? 'text-amber-400' : 'text-emerald-400'
                  }
                >
                  &gt; {log}
                </div>
              ))}
            </div>
          </div>
        );

      case 'vscode-settings':
        return (
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-600 dark:text-zinc-300">
                Test Prettier Format-On-Save (2-space indent)
              </span>
              <button
                type="button"
                onClick={() => setMessyFormatted((v) => !v)}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                {messyFormatted ? 'Reset Messy Code' : 'Save File (Ctrl + S)'}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs text-zinc-200">
              {messyFormatted
                ? `function App() {\n  return (\n    <div className="card">\n      <h1>Formatted Automatically</h1>\n    </div>\n  );\n}`
                : `function App(){return(<div className="card"><h1>Formatted Automatically</h1></div>)}`}
            </pre>
          </div>
        );

      case 'tailwind-demo':
        return (
          <div className="p-5">
            <div className="rounded-lg bg-zinc-100 p-6 dark:bg-zinc-800/80">
              <h1 className="font-display text-2xl font-bold text-blue-600 dark:text-blue-400">
                {extractTagText(displayedCode, 'h1', 'Welcome to React + Tailwind')}
              </h1>
              <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
                {extractTagText(displayedCode, 'p', 'Learning modern frontend development.')}
              </p>
              <button
                type="button"
                onClick={() => setCounter((c) => c + 1)}
                className="mt-4 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                {extractTagText(displayedCode, 'button', 'Get Started')}
                {counter > 0 ? ` (${counter})` : ''}
              </button>
            </div>
          </div>
        );

      case 'mui-demo':
        return (
          <div className="p-6">
            <div className="max-w-sm rounded border border-zinc-200 bg-white p-5 shadow-md dark:border-zinc-700 dark:bg-zinc-950">
              <div className="font-display text-lg font-medium text-zinc-900 dark:text-zinc-100">
                My First MUI Card
              </div>
              <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">
                Learning Material UI with React.
              </p>
              <button
                type="button"
                onClick={() => setMuiClicks((c) => c + 1)}
                className="mt-4 rounded bg-[#1976d2] px-4 py-2 text-xs font-medium tracking-wider text-white uppercase shadow hover:bg-[#1565c0] transition-colors"
              >
                Learn More {muiClicks > 0 ? `(${muiClicks})` : ''}
              </button>
            </div>
          </div>
        );

      case 'form-zod':
        return (
          <form onSubmit={handleZodSubmit} className="space-y-3 p-5">
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Name
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Aarav Sharma"
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </label>
              {formErrors.name && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.name}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Email
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="aarav@example.com"
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </label>
              {formErrors.email && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.email}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Message
                <textarea
                  rows={2}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Write at least 10 characters..."
                  className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              </label>
              {formErrors.message && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">{formErrors.message}</p>
              )}
            </div>
            <div className="flex items-center justify-between gap-3">
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
              >
                Validate & Submit
              </button>
              {formSubmitted && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  Zod schema passed
                </span>
              )}
            </div>
          </form>
        );

      case 'vitest-run':
        return (
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                npx vitest run
              </span>
              <button
                type="button"
                onClick={runVitest}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                {vitestStatus === 'running' ? 'Running...' : 'Run Tests'}
              </button>
            </div>
            <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs">
              {vitestStatus === 'idle' && (
                <span className="text-zinc-400">Click "Run Tests" to execute App.test.jsx.</span>
              )}
              {vitestStatus === 'running' && (
                <span className="text-amber-400">RUN v3.0.0 — running src/App.test.jsx...</span>
              )}
              {vitestStatus === 'passed' && (
                <div className="space-y-1 text-emerald-400">
                  <div>✓ src/App.test.jsx (1 test) 14ms</div>
                  <div className="pl-3 text-zinc-300">✓ renders main heading</div>
                  <div className="pt-1 text-zinc-400">Test Files  1 passed (1)</div>
                </div>
              )}
            </div>
          </div>
        );

      case 'jsx-rules':
        return (
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                {jsxFixed ? 'Valid JSX (Compiles Cleanly)' : 'Broken JSX (2 Syntax Errors)'}
              </span>
              <button
                type="button"
                onClick={() => setJsxFixed((v) => !v)}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                {jsxFixed ? 'Show Buggy JSX' : 'Fix JSX Rules'}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-200">
              {jsxFixed
                ? `return (\n  <> {/* Single root Fragment */}\n    <h1 className="title">Hello</h1>\n    <input type="text" /> {/* Self-closed */}\n  </>\n)`
                : `return (\n  <h1 class="title">Hello</h1>\n  <input type="text"> <!-- Missing / and root -->\n)`}
            </pre>
            <div
              className={`rounded-lg border px-3 py-2 text-xs ${
                jsxFixed
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-300'
                  : 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300'
              }`}
            >
              {jsxFixed
                ? 'Compiled: className used, <input /> self-closed, wrapped in <>...</>.'
                : 'SyntaxError: Adjacent JSX elements must be wrapped in an enclosing tag.'}
            </div>
          </div>
        );

      case 'lists-filter': {
        const filtered = students.filter((s) =>
          s.toLowerCase().includes(studentQuery.toLowerCase())
        );
        return (
          <div className="space-y-3 p-5">
            <div className="flex gap-2">
              <input
                type="text"
                value={studentQuery}
                onChange={(e) => setStudentQuery(e.target.value)}
                placeholder="Filter students..."
                className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-950"
              />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newStudent.trim()) return;
                setStudents((prev) => [...prev, newStudent.trim()]);
                setNewStudent('');
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={newStudent}
                onChange={(e) => setNewStudent(e.target.value)}
                placeholder="Add student name..."
                className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-950"
              />
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                Add
              </button>
            </form>
            <div className="space-y-1.5">
              {filtered.map((name, idx) => (
                <div
                  key={`${name}-${idx}`}
                  className="flex items-center justify-between rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <span>{name}</span>
                  <span className="font-mono text-[11px] text-zinc-400">key={idx}</span>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="py-3 text-center text-xs text-zinc-500">No students match filter.</div>
              )}
            </div>
          </div>
        );
      }

      case 'conditional-events':
        return (
          <div className="space-y-4 p-5">
            <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-950">
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {isLoggedIn ? 'Welcome back, Student!' : 'Please sign in to continue'}
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {isLoggedIn
                  ? 'Ternary (? :) rendered the dashboard greeting.'
                  : 'Ternary (? :) rendered the guest prompt.'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setIsLoggedIn((v) => !v)}
                  className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
                >
                  {isLoggedIn ? 'Log Out' : 'Log In'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowTips((v) => !v)}
                  className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                >
                  {showTips ? 'Hide Tip (&&)' : 'Show Tip (&&)'}
                </button>
              </div>
              {showTips && (
                <div className="mt-3 rounded-md bg-blue-50 px-3 py-2 text-xs text-blue-800 dark:bg-blue-950/40 dark:text-blue-300">
                  Tip rendered only when showTips && &lt;Tip /&gt; is true.
                </div>
              )}
            </div>
          </div>
        );

      case 'tailwind-grid':
        return (
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-zinc-500">Simulate Tailwind Breakpoint:</span>
              <div className="flex gap-1 rounded-lg bg-zinc-200 p-0.5 dark:bg-zinc-800">
                {([1, 2, 3] as const).map((cols) => (
                  <button
                    key={cols}
                    type="button"
                    onClick={() => setGridPreviewCols(cols)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                      gridPreviewCols === cols
                        ? 'bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    {cols === 1 ? 'Base (1 col)' : cols === 2 ? 'sm: (2 cols)' : 'lg: (3 cols)'}
                  </button>
                ))}
              </div>
            </div>
            <div
              style={{ gridTemplateColumns: `repeat(${gridPreviewCols}, minmax(0, 1fr))` }}
              className="grid gap-3"
            >
              {['Card 1', 'Card 2', 'Card 3'].map((c) => (
                <div
                  key={c}
                  className="rounded-lg border border-zinc-200 bg-white p-3 text-center text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
                >
                  {c}
                </div>
              ))}
            </div>
          </div>
        );

      case 'context-api':
        return (
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-500">ThemeContext.Provider value</span>
              <button
                type="button"
                onClick={() => setCtxTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                Toggle Context Theme ({ctxTheme})
              </button>
            </div>
            <div
              className={`rounded-lg border p-4 transition-colors ${
                ctxTheme === 'dark'
                  ? 'border-zinc-700 bg-zinc-950 text-zinc-100'
                  : 'border-zinc-200 bg-white text-zinc-900'
              }`}
            >
              <div className="font-mono text-[11px] opacity-70">&lt;DeepChildCard /&gt;</div>
              <div className="mt-1 text-sm font-semibold">
                Reads theme = "{ctxTheme}" via useContext()
              </div>
              <p className="mt-1 text-xs opacity-75">
                Zero prop drilling through intermediate parent components.
              </p>
            </div>
          </div>
        );

      case 'env-vars':
        return (
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                Vite Browser Exposure Check
              </span>
              <button
                type="button"
                onClick={() => setShowEnvValue((v) => !v)}
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
              >
                {showEnvValue ? 'Hide Inspector' : 'Inspect Browser Bundle'}
              </button>
            </div>
            <div className="space-y-2 rounded-lg border border-zinc-200 bg-white p-3 text-xs dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex justify-between">
                <span className="font-mono text-emerald-700 dark:text-emerald-400">VITE_API_URL</span>
                <span className="font-mono text-zinc-600 dark:text-zinc-400">
                  {showEnvValue ? 'https://api.myapp.com' : 'Public (Safe)'}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-100 pt-2 dark:border-zinc-800">
                <span className="font-mono text-red-600 dark:text-red-400">DB_SECRET_KEY</span>
                <span className="font-mono text-zinc-600 dark:text-zinc-400">
                  undefined (Backend Only!)
                </span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-3">
      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300">
          <Code2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="font-mono font-medium">{snippet.filename}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums text-zinc-500">{progressPct}% typed</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg bg-zinc-100 p-0.5 dark:bg-zinc-800">
            {([1, 2, 0] as const).map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setSpeed(spd);
                  if (typedLen >= snippet.code.length) {
                    setTypedLen(0);
                  }
                  setIsPlaying(true);
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  !isEditing && speed === spd
                    ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-950 dark:text-zinc-100'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {spd === 0 ? 'Instant' : `${spd}x`}
              </button>
            ))}
          </div>

          {snippet.editable && (
            <button
              type="button"
              onClick={() => {
                setIsEditing((ed) => !ed);
                setIsPlaying(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                isEditing
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>{isEditing ? 'Editing Live' : 'Edit Live'}</span>
            </button>
          )}

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              disabled={typedLen >= snippet.code.length && !isPlaying}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <Play className="h-3.5 w-3.5" />
              <span>{isPlaying ? 'Pause' : 'Resume'}</span>
            </button>
          )}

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

      {/* Split Editor + Live Output */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Code Editor Pane */}
        <div className="lg:col-span-7 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
          <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2">
            <span className="font-mono text-xs text-zinc-300">{snippet.filename}</span>
            <span className="font-mono text-[11px] text-zinc-500">
              {isEditing ? 'Interactive Editor' : 'VS Code'}
            </span>
          </div>

          {isEditing ? (
            <textarea
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              spellCheck={false}
              rows={13}
              aria-label={`Edit ${snippet.filename}`}
              className="w-full resize-y bg-zinc-950 p-4 font-mono text-[13px] leading-relaxed text-zinc-100 focus:outline-none"
            />
          ) : (
            <div className="max-h-[340px] min-h-[220px] overflow-auto p-4 font-mono text-[13px] leading-relaxed">
              {lines.map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-8 shrink-0 select-none pr-3 text-right text-xs text-zinc-600 tabular-nums">
                    {i + 1}
                  </span>
                  <span className="whitespace-pre text-zinc-100">
                    {line}
                    {i === lines.length - 1 && isPlaying && (
                      <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-blue-400" />
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Result Pane */}
        <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200">
              <Eye className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
              <span>Live Result</span>
            </div>
            <span className="text-[11px] text-zinc-500">Instant Preview</span>
          </div>
          <div className="flex-1">{renderLivePreview()}</div>
        </div>
      </div>
    </div>
  );
};
