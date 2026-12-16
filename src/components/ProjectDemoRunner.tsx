import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  Code2,
  Columns2,
  Eye,
  FileText,
  Github,
  Lock,
  LogOut,
  Menu,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  ShoppingCart,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import { ProjectBlueprint } from '../types/curriculum';

interface ProjectDemoRunnerProps {
  project: ProjectBlueprint;
  allProjects: ProjectBlueprint[];
  onSelectProject: (id: number) => void;
  onJumpToPart?: (partId: string) => void;
  isBuilt: boolean;
  onToggleBuilt: () => void;
}

interface ProjectCodeExample {
  filename: string;
  code: string;
}

const PROJECT_CODE_EXAMPLES: Record<number, ProjectCodeExample> = {
  1: {
    filename: 'src/App.jsx',
    code: `import { useState } from 'react'

export default function Portfolio() {
  const [section, setSection] = useState('home')
  const [tagline, setTagline] = useState('Building clean React interfaces.')

  return (
    <div className="min-h-screen">
      <nav>
        {['home', 'about', 'projects', 'contact'].map(tab => (
          <button key={tab} onClick={() => setSection(tab)}>
            {tab}
          </button>
        ))}
      </nav>
      <main>
        <h1>Alex Rivera — Frontend Developer</h1>
        <p>{tagline}</p>
      </main>
    </div>
  )
}`,
  },
  2: {
    filename: 'src/components/TaskBoard.jsx',
    code: `import { useState } from 'react'

const NEXT_STATUS = {
  'To Do': 'In Progress',
  'In Progress': 'Done',
  'Done': 'To Do',
}

export default function TaskBoard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Setup Vite project', status: 'Done' },
    { id: 2, title: 'Build TaskCard component', status: 'In Progress' },
  ])

  const cycleStatus = (id) =>
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, status: NEXT_STATUS[t.status] } : t
    ))

  return <div>{/* Render filtered columns */}</div>
}`,
  },
  3: {
    filename: 'src/components/Calculator.jsx',
    code: `import { useState } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('0')
  const [history, setHistory] = useState([])

  const pressKey = (val) => {
    setDisplay(prev => (prev === '0' ? val : prev + val))
  }

  const evaluate = () => {
    const result = computeExpression(display)
    setHistory(h => [display + ' = ' + result, ...h].slice(0, 4))
    setDisplay(String(result))
  }

  return <div>{display}</div>
}`,
  },
  4: {
    filename: 'src/components/StudentDirectory.jsx',
    code: `import { useState } from 'react'

export default function StudentDirectory() {
  const [query, setQuery] = useState('')
  const [students, setStudents] = useState([
    { id: 1, name: 'Aarav Mehta', track: 'React Basics', present: true },
    { id: 2, name: 'Maya Chen', track: 'Tailwind UI', present: false },
  ])

  const visible = students.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <ul>
      {visible.map(s => <li key={s.id}>{s.name}</li>)}
    </ul>
  )
}`,
  },
  5: {
    filename: 'src/App.jsx',
    code: `import { useState } from 'react'
import Header from './components/Header'
import CoursesSection from './sections/Courses'

export default function CompanySite() {
  const [route, setRoute] = useState('/')
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <Header
        route={route}
        onNavigate={setRoute}
        mobileOpen={mobileOpen}
        onToggleMenu={() => setMobileOpen(v => !v)}
      />
      {route === '/courses' && <CoursesSection />}
    </>
  )
}`,
  },
  6: {
    filename: 'src/pages/EducationPortal.jsx',
    code: `import { useState } from 'react'

export default function EducationPortal() {
  const [tab, setTab] = useState('overview')
  const [courses, setCourses] = useState([
    { id: 1, title: 'React + Vite Foundations', completed: 7, total: 10 },
    { id: 2, title: 'Tailwind v4 Layouts', completed: 4, total: 8 },
  ])

  const completeLesson = (id) =>
    setCourses(prev => prev.map(c =>
      c.id === id && c.completed < c.total
        ? { ...c, completed: c.completed + 1 }
        : c
    ))

  return <PortalLayout tab={tab} onTab={setTab} courses={courses} />
}`,
  },
  7: {
    filename: 'src/components/ProfileFinder.jsx',
    code: `import { useEffect, useState } from 'react'

export default function ProfileFinder() {
  const [query, setQuery] = useState('octocat')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    fetchData(query)
      .then(res => active && setData(res))
      .catch(err => active && setError(err.message))
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [query])
}`,
  },
  8: {
    filename: 'src/context/CartContext.jsx',
    code: `import { useState } from 'react'

export default function Storefront() {
  const [category, setCategory] = useState('All')
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0)
}`,
  },
  9: {
    filename: 'src/pages/AnalyticsDashboard.jsx',
    code: `import { useMemo, useState } from 'react'

export default function AnalyticsDashboard() {
  const [range, setRange] = useState('30d')
  const [statusFilter, setStatusFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filteredUsers = useMemo(() =>
    USERS.filter(u =>
      (statusFilter === 'All' || u.status === statusFilter) &&
      u.name.toLowerCase().includes(search.toLowerCase())
    ), [range, statusFilter, search])

  return <DashboardView range={range} rows={filteredUsers} />
}`,
  },
  10: {
    filename: 'src/components/ProtectedWorkspace.jsx',
    code: `import { useState } from 'react'

export default function ProtectedWorkspace() {
  const [user, setUser] = useState(null)
  const [notes, setNotes] = useState([])

  if (!user) {
    return <LoginForm onLogin={(email) => setUser({ email })} />
  }

  return (
    <NotesEditor
      user={user}
      notes={notes}
      onLogout={() => setUser(null)}
    />
  )
}`,
  },
  11: {
    filename: 'src/pages/DocQaAssistant.jsx',
    code: `import { useState } from 'react'

export default function DocQaAssistant() {
  const [docs, setDocs] = useState(INITIAL_DOCS)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])

  async function askDocument(prompt) {
    const matches = findRelevantChunks(docs, prompt)
    setMessages(m => [...m, { role: 'assistant', answer: matches.summary, citation: matches.source }])
  }
}`,
  },
};

/* ============================================================================
 * 1. Personal Portfolio
 * ============================================================================ */
const DemoProject1: React.FC = () => {
  const [tab, setTab] = useState<'home' | 'about' | 'projects' | 'contact'>('home');
  const [accent, setAccent] = useState<'blue' | 'emerald' | 'zinc'>('blue');
  const [headline, setHeadline] = useState('Frontend Developer & React Builder');
  const [sentNote, setSentNote] = useState(false);

  const accentBtn =
    accent === 'blue'
      ? 'bg-blue-600 hover:bg-blue-700 text-white'
      : accent === 'emerald'
      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
      : 'bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200';

  const accentText =
    accent === 'blue'
      ? 'text-blue-600 dark:text-blue-400'
      : accent === 'emerald'
      ? 'text-emerald-600 dark:text-emerald-400'
      : 'text-zinc-900 dark:text-zinc-100';

  return (
    <div className="flex h-full flex-col justify-between space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-3 dark:border-zinc-800">
        <span className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
          alexrivera.dev
        </span>
        <div className="flex flex-wrap items-center gap-1">
          {(['home', 'about', 'projects', 'contact'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                tab === t
                  ? accentBtn
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'home' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <div className={`text-xs font-medium ${accentText}`}>Available for Junior React Roles</div>
            <h4 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-100">
              {headline}
            </h4>
            <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              I build accessible, responsive React + Vite applications with clean component structure and Tailwind CSS.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('projects')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${accentBtn}`}
            >
              View Selected Work
            </button>
            <button
              type="button"
              onClick={() => setTab('contact')}
              className="rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50 whitespace-nowrap dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Get in Touch
            </button>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 space-y-2 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="portfolio-headline" className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                Customize Live Hero Headline
              </label>
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="text-zinc-500">Theme:</span>
                {(['blue', 'emerald', 'zinc'] as const).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setAccent(c)}
                    className={`rounded px-2 py-0.5 capitalize transition-colors ${
                      accent === c
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <input
              id="portfolio-headline"
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              className="w-full rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>
        </div>
      )}

      {tab === 'about' && (
        <div className="space-y-3">
          <h4 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
            About &amp; Core Stack
          </h4>
          <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            Started with Windows CLI and Vite, then mastered component composition, hooks, responsive layouts, and API integration.
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {['React 19', 'Vite Build', 'JavaScript ES6+', 'Tailwind CSS', 'React Router', 'Git & GitHub'].map((skill) => (
              <div
                key={skill}
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {[
            { name: 'Task Board', stack: 'React · useState · localStorage', desc: 'Organizes daily tasks into status columns.' },
            { name: 'Storefront Cart', stack: 'Context API · Zod · Tailwind', desc: 'Product catalog with live subtotal math.' },
            { name: 'GitHub Finder', stack: 'useEffect · fetch() · Retry', desc: 'Async API search with skeleton states.' },
            { name: 'Training Site', stack: 'React Router · Responsive Grid', desc: 'Multi-page company & courses site.' },
          ].map((item) => (
            <div
              key={item.name}
              className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{item.name}</div>
              <div className={`mt-0.5 text-[11px] ${accentText}`}>{item.stack}</div>
              <p className="mt-1 text-[11px] text-zinc-600 dark:text-zinc-400">{item.desc}</p>
            </div>
          ))}
        </div>
      )}

      {tab === 'contact' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSentNote(true);
          }}
          className="space-y-2.5"
        >
          <h4 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Send a Message
          </h4>
          {sentNote ? (
            <div className="flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              <span>Inquiry delivered to alex@riveradev.example</span>
              <button type="button" onClick={() => setSentNote(false)} className="underline">
                Send another
              </button>
            </div>
          ) : (
            <>
              <input
                required
                type="email"
                placeholder="Your email address"
                className="w-full rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
              <textarea
                required
                rows={2}
                placeholder="Tell me about your project..."
                className="w-full rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              />
              <button type="submit" className={`rounded-lg px-4 py-1.5 text-xs font-medium ${accentBtn}`}>
                Send Inquiry
              </button>
            </>
          )}
        </form>
      )}

      <footer className="border-t border-zinc-200 pt-2.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        Built with React + Vite · Responsive 3-breakpoint layout
      </footer>
    </div>
  );
};

/* ============================================================================
 * 2. Task Management App
 * ============================================================================ */
type TaskStatus = 'To Do' | 'In Progress' | 'Done';
interface DemoTask {
  id: number;
  title: string;
  priority: 'Low' | 'Medium' | 'High';
  status: TaskStatus;
}

const NEXT_TASK_STATUS: Record<TaskStatus, TaskStatus> = {
  'To Do': 'In Progress',
  'In Progress': 'Done',
  Done: 'To Do',
};

const DemoProject2: React.FC = () => {
  const [tasks, setTasks] = useState<DemoTask[]>([
    { id: 1, title: 'Initialize React + Vite repo', priority: 'High', status: 'Done' },
    { id: 2, title: 'Build reusable TaskCard component', priority: 'Medium', status: 'In Progress' },
    { id: 3, title: 'Persist board items to localStorage', priority: 'Low', status: 'To Do' },
  ]);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [filter, setFilter] = useState<'All' | TaskStatus>('All');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks((prev) => [{ id: Date.now(), title: trimmed, priority, status: 'To Do' }, ...prev]);
    setInput('');
  };

  const cycleStatus = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: NEXT_TASK_STATUS[t.status] } : t))
    );
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const visible = filter === 'All' ? tasks : tasks.filter((t) => t.status === filter);
  const doneCount = tasks.filter((t) => t.status === 'Done').length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          {(['All', 'To Do', 'In Progress', 'Done'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <span className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
          {doneCount}/{tasks.length} done
        </span>
      </div>

      <form onSubmit={addTask} className="flex flex-wrap gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
        />
        <select
          aria-label="Task priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as 'Low' | 'Medium' | 'High')}
          className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add</span>
        </button>
      </form>

      <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
        {visible.length === 0 ? (
          <div className="rounded-lg border border-dashed border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            No tasks in "{filter}". Add a task above or switch tabs.
          </div>
        ) : (
          visible.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div className="min-w-0 flex-1">
                <div
                  className={`truncate text-xs font-medium ${
                    task.status === 'Done'
                      ? 'line-through text-zinc-400 dark:text-zinc-500'
                      : 'text-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  {task.title}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {task.priority} priority · {task.status}
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => cycleStatus(task.id)}
                  className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 hover:border-blue-500 hover:text-blue-600 whitespace-nowrap dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  Advance
                </button>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.title}`}
                  className="rounded-md p-1 text-zinc-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 3. Interactive Calculator & Unit Converter
 * ============================================================================ */
function safeEvalMath(expr: string): string {
  const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').trim();
  if (!sanitized || !/^[0-9+\-*/.()\s]+$/.test(sanitized)) return 'Error';
  try {
    // Parse simple left-to-right / standard precedence arithmetic safely without eval()
    const tokens = sanitized.match(/(\d+\.?\d*|\.\d+|[+\-*/()])/g);
    if (!tokens) return 'Error';
    let pos = 0;
    const parseExpr = (): number => {
      let val = parseTerm();
      while (tokens[pos] === '+' || tokens[pos] === '-') {
        const op = tokens[pos++];
        const rhs = parseTerm();
        val = op === '+' ? val + rhs : val - rhs;
      }
      return val;
    };
    const parseTerm = (): number => {
      let val = parseFactor();
      while (tokens[pos] === '*' || tokens[pos] === '/') {
        const op = tokens[pos++];
        const rhs = parseFactor();
        if (op === '/' && rhs === 0) throw new Error('div0');
        val = op === '*' ? val * rhs : val / rhs;
      }
      return val;
    };
    const parseFactor = (): number => {
      const tok = tokens[pos++];
      if (tok === '(') {
        const inner = parseExpr();
        pos++; // ')'
        return inner;
      }
      if (tok === '-') return -parseFactor();
      const n = Number(tok);
      if (Number.isNaN(n)) throw new Error('NaN');
      return n;
    };
    const result = parseExpr();
    if (!Number.isFinite(result)) return 'Error';
    return String(Number(result.toFixed(6)));
  } catch {
    return 'Error';
  }
}

const DemoProject3: React.FC = () => {
  const [mode, setMode] = useState<'calc' | 'converter'>('calc');
  const [expr, setExpr] = useState('12 × 4');
  const [result, setResult] = useState('48');
  const [history, setHistory] = useState<string[]>(['12 × 4 = 48']);

  const [unitType, setUnitType] = useState<'temp' | 'dist' | 'weight'>('temp');
  const [unitInput, setUnitInput] = useState('25');

  const press = (key: string) => {
    if (key === 'C') {
      setExpr('0');
      setResult('0');
      return;
    }
    if (key === '⌫') {
      setExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1).trimEnd() || '0'));
      return;
    }
    if (key === '=') {
      const out = safeEvalMath(expr);
      setResult(out);
      if (out !== 'Error') {
        setHistory((h) => [`${expr} = ${out}`, ...h].slice(0, 4));
        setExpr(out);
      }
      return;
    }
    const isOp = ['+', '-', '×', '÷'].includes(key);
    setExpr((prev) => {
      if (prev === '0' && !isOp && key !== '.') return key;
      return isOp ? `${prev} ${key} ` : `${prev}${key}`;
    });
  };

  const num = parseFloat(unitInput) || 0;
  const converted =
    unitType === 'temp'
      ? `${((num * 9) / 5 + 32).toFixed(1)} °F`
      : unitType === 'dist'
      ? `${(num * 0.621371).toFixed(2)} miles`
      : `${(num * 2.20462).toFixed(2)} lbs`;

  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', '.', 'C', '+'];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
          <button
            type="button"
            onClick={() => setMode('calc')}
            className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap ${
              mode === 'calc'
                ? 'bg-blue-600 text-white'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300'
            }`}
          >
            Calculator
          </button>
          <button
            type="button"
            onClick={() => setMode('converter')}
            className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap ${
              mode === 'converter'
                ? 'bg-blue-600 text-white'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-300'
            }`}
          >
            Unit Converter
          </button>
        </div>
        <span className="text-[11px] text-zinc-500">React useState</span>
      </div>

      {mode === 'calc' ? (
        <div className="grid gap-3 sm:grid-cols-12">
          <div className="sm:col-span-7 space-y-2">
            <div className="rounded-lg border border-zinc-200 bg-zinc-950 p-3 text-right font-mono text-zinc-100 dark:border-zinc-800">
              <div className="truncate text-xs text-zinc-400">{expr}</div>
              <div className="mt-0.5 text-2xl font-semibold tabular-nums">{result}</div>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {keys.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => press(k)}
                  className={`rounded-lg py-2 text-xs font-semibold tabular-nums transition-colors ${
                    ['÷', '×', '-', '+'].includes(k)
                      ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300'
                      : k === 'C'
                      ? 'bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-950/50 dark:text-red-300'
                      : 'border border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  {k}
                </button>
              ))}
              <button
                type="button"
                onClick={() => press('⌫')}
                className="col-span-2 rounded-lg border border-zinc-200 bg-zinc-100 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
              >
                ⌫ Backspace
              </button>
              <button
                type="button"
                onClick={() => press('=')}
                className="col-span-2 rounded-lg bg-blue-600 py-2 text-xs font-semibold text-white hover:bg-blue-700"
              >
                = Calculate
              </button>
            </div>
          </div>

          <div className="sm:col-span-5 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Recent Calculations</div>
            <div className="mt-2 space-y-1.5 font-mono text-xs tabular-nums text-zinc-700 dark:text-zinc-300">
              {history.map((item, idx) => (
                <div key={`${item}-${idx}`} className="rounded border border-zinc-200 bg-white px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'temp', label: '°C → °F' },
              { id: 'dist', label: 'km → miles' },
              { id: 'weight', label: 'kg → lbs' },
            ].map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setUnitType(u.id as 'temp' | 'dist' | 'weight')}
                className={`rounded-md px-3 py-1 text-xs font-medium ${
                  unitType === u.id
                    ? 'bg-blue-600 text-white'
                    : 'border border-zinc-200 bg-white text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] text-zinc-500">
                Input ({unitType === 'temp' ? '°C' : unitType === 'dist' ? 'km' : 'kg'})
              </label>
              <input
                type="number"
                value={unitInput}
                onChange={(e) => setUnitInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm tabular-nums text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <div className="text-[11px] text-zinc-500">Converted Result</div>
              <div className="mt-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 font-mono text-sm font-semibold tabular-nums text-blue-900 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
                {converted}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 4. Student Directory & Attendance Tracker
 * ============================================================================ */
interface StudentRow {
  id: number;
  name: string;
  track: string;
  present: boolean;
}

const DemoProject4: React.FC = () => {
  const [students, setStudents] = useState<StudentRow[]>([
    { id: 1, name: 'Aarav Mehta', track: 'React Basics', present: true },
    { id: 2, name: 'Maya Chen', track: 'Tailwind CSS', present: true },
    { id: 3, name: 'Lucas Weber', track: 'Hooks & State', present: false },
    { id: 4, name: 'Sofia Patel', track: 'Vite CLI', present: true },
  ]);
  const [search, setSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [newTrack, setNewTrack] = useState('React Basics');

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.track.toLowerCase().includes(search.toLowerCase())
  );

  const presentCount = students.filter((s) => s.present).length;

  const addStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setStudents((prev) => [
      { id: Date.now(), name: newName.trim(), track: newTrack, present: true },
      ...prev,
    ]);
    setNewName('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students or track..."
            className="w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>
        <div className="text-xs text-zinc-600 tabular-nums dark:text-zinc-400">
          Present: <strong className="text-emerald-600 dark:text-emerald-400">{presentCount}</strong> / {students.length}
        </div>
      </div>

      <form onSubmit={addStudent} className="flex flex-wrap gap-2">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Student full name..."
          className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
        />
        <select
          aria-label="Course track"
          value={newTrack}
          onChange={(e) => setNewTrack(e.target.value)}
          className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200"
        >
          <option value="React Basics">React Basics</option>
          <option value="Tailwind CSS">Tailwind CSS</option>
          <option value="Hooks & State">Hooks &amp; State</option>
        </select>
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap"
        >
          Add Student
        </button>
      </form>

      <div className="divide-y divide-zinc-200 overflow-hidden rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950">
        {filtered.length === 0 ? (
          <div className="p-4 text-center text-xs text-zinc-500">No students match "{search}".</div>
        ) : (
          filtered.map((student) => (
            <div key={student.id} className="flex items-center justify-between gap-3 px-3 py-2 text-xs">
              <div>
                <div className="font-medium text-zinc-900 dark:text-zinc-100">{student.name}</div>
                <div className="text-[11px] text-zinc-500">{student.track}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setStudents((prev) =>
                      prev.map((s) => (s.id === student.id ? { ...s, present: !s.present } : s))
                    )
                  }
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                    student.present
                      ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-300'
                  }`}
                >
                  {student.present ? 'Present' : 'Absent'}
                </button>
                <button
                  type="button"
                  onClick={() => setStudents((prev) => prev.filter((s) => s.id !== student.id))}
                  aria-label={`Remove ${student.name}`}
                  className="text-zinc-400 hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 5. Multi-Page Training & Company Website
 * ============================================================================ */
const DemoProject5: React.FC = () => {
  const [route, setRoute] = useState<'/' | '/about' | '/courses' | '/contact'>('/');
  const [menuOpen, setMenuOpen] = useState(false);
  const [enrolled, setEnrolled] = useState<Record<string, boolean>>({});
  const [contactSent, setContactSent] = useState(false);

  const navItems: { path: '/' | '/about' | '/courses' | '/contact'; label: string }[] = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/courses', label: 'Courses' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
        <span className="font-mono">http://localhost:5173{route}</span>
        <span>React Router Simulation</span>
      </div>

      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <header className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5 dark:border-zinc-800">
          <span className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
            Apex Academy
          </span>
          <nav className="hidden sm:flex items-center gap-1">
            {navItems.map((n) => (
              <button
                key={n.path}
                type="button"
                onClick={() => setRoute(n.path)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                  route === n.path
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle mobile navigation"
            className="sm:hidden rounded border border-zinc-200 p-1 text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
          >
            <Menu className="h-4 w-4" />
          </button>
        </header>

        {menuOpen && (
          <div className="flex flex-col border-b border-zinc-200 bg-zinc-50 px-4 py-2 sm:hidden dark:border-zinc-800 dark:bg-zinc-900">
            {navItems.map((n) => (
              <button
                key={n.path}
                type="button"
                onClick={() => {
                  setRoute(n.path);
                  setMenuOpen(false);
                }}
                className="py-1 text-left text-xs font-medium text-zinc-700 dark:text-zinc-200"
              >
                {n.label}
              </button>
            ))}
          </div>
        )}

        <div className="p-4">
          {route === '/' && (
            <div className="space-y-3">
              <h4 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Enhance Skills, Design Your Future
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Hands-on React, TypeScript, and Tailwind cohorts structured into modular components and clean multi-page routes.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRoute('/courses')}
                  className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
                >
                  Browse Courses
                </button>
                <button
                  type="button"
                  onClick={() => setRoute('/about')}
                  className="rounded-lg border border-zinc-200 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                >
                  Our Story
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                {[
                  ['1,200+', 'Students'],
                  ['18', 'Courses'],
                  ['94%', 'Completion'],
                ].map(([stat, lbl]) => (
                  <div key={lbl} className="rounded-lg border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="font-display text-sm font-bold tabular-nums text-zinc-900 dark:text-zinc-100">{stat}</div>
                    <div className="text-[11px] text-zinc-500">{lbl}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {route === '/about' && (
            <div className="space-y-2">
              <h4 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                About Apex Academy
              </h4>
              <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                Built using the sequential 8-step React component architecture: Header, Hero, About, Courses, Stats, Testimonials, Contact, and Footer—split cleanly across src/components and src/sections.
              </p>
            </div>
          )}

          {route === '/courses' && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                { id: 'react-vite', title: 'React + Vite Foundations', duration: '4 Weeks' },
                { id: 'tailwind-ui', title: 'Responsive Tailwind v4', duration: '2 Weeks' },
                { id: 'router-api', title: 'Routing & REST APIs', duration: '3 Weeks' },
                { id: 'testing-deploy', title: 'Vitest & Cloud Deploy', duration: '2 Weeks' },
              ].map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div>
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{c.title}</div>
                    <div className="text-[11px] text-zinc-500">{c.duration}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEnrolled((p) => ({ ...p, [c.id]: !p[c.id] }))}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium whitespace-nowrap ${
                      enrolled[c.id]
                        ? 'bg-emerald-600 text-white'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {enrolled[c.id] ? 'Enrolled' : 'Enroll'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {route === '/contact' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSent(true);
              }}
              className="space-y-2"
            >
              {contactSent ? (
                <div className="flex items-center justify-between rounded-lg bg-emerald-50 p-3 text-xs text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <span>Thanks! Admissions team will reply within 24 hours.</span>
                  <button type="button" onClick={() => setContactSent(false)} className="underline">
                    Reset
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      required
                      placeholder="Full Name"
                      className="rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                    <input
                      required
                      type="email"
                      placeholder="Email"
                      className="rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                  </div>
                  <button type="submit" className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700">
                    Submit Contact Form
                  </button>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 6. Education Portal
 * ============================================================================ */
const DemoProject6: React.FC = () => {
  const [section, setSection] = useState<'overview' | 'courses' | 'students'>('overview');
  const [courseSearch, setCourseSearch] = useState('');
  const [courses, setCourses] = useState([
    { id: 1, title: 'React Components & JSX', instructor: 'Nadia Khan', completed: 7, total: 10 },
    { id: 2, title: 'Material UI & Data Tables', instructor: 'David Park', completed: 5, total: 8 },
    { id: 3, title: 'React Router Multi-Page', instructor: 'Elena Gomez', completed: 6, total: 6 },
  ]);

  const students = [
    { id: 'STU-101', name: 'Zara Hilton', cohort: 'Spring Cohort', avg: '94%' },
    { id: 'STU-102', name: 'Liam Brooks', cohort: 'Spring Cohort', avg: '88%' },
    { id: 'STU-103', name: 'Priya Nair', cohort: 'Evening Track', avg: '97%' },
  ];

  const totalLessonsDone = courses.reduce((s, c) => s + c.completed, 0);
  const certificatesEarned = courses.filter((c) => c.completed >= c.total).length;
  const filteredCourses = courses.filter((c) =>
    c.title.toLowerCase().includes(courseSearch.toLowerCase())
  );

  return (
    <div className="grid gap-3 sm:grid-cols-12">
      <div className="sm:col-span-3 flex sm:flex-col gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-2 dark:border-zinc-800 dark:bg-zinc-950">
        {([
          { id: 'overview', label: 'Overview' },
          { id: 'courses', label: 'Courses' },
          { id: 'students', label: 'Students' },
        ] as const).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSection(item.id)}
            className={`rounded-md px-3 py-1.5 text-left text-xs font-medium whitespace-nowrap transition-colors ${
              section === item.id
                ? 'bg-blue-600 text-white'
                : 'text-zinc-600 hover:bg-zinc-200/70 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="sm:col-span-9 space-y-3">
        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-[11px] text-zinc-500">Lessons</div>
            <div className="font-display text-lg font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
              {totalLessonsDone}
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-[11px] text-zinc-500">Hours Spent</div>
            <div className="font-display text-lg font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
              {totalLessonsDone * 2}h
            </div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-[11px] text-zinc-500">Certificates</div>
            <div className="font-display text-lg font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
              {certificatesEarned}
            </div>
          </div>
        </div>

        {(section === 'overview' || section === 'courses') && (
          <div className="space-y-2">
            <input
              type="text"
              value={courseSearch}
              onChange={(e) => setCourseSearch(e.target.value)}
              placeholder="Filter courses..."
              className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            />
            {filteredCourses.map((course) => {
              const pct = Math.round((course.completed / course.total) * 100);
              return (
                <div
                  key={course.id}
                  className="rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{course.title}</div>
                      <div className="text-[11px] text-zinc-500">
                        {course.instructor} · {course.completed}/{course.total} lessons ({pct}%)
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={course.completed >= course.total}
                      onClick={() =>
                        setCourses((prev) =>
                          prev.map((c) =>
                            c.id === course.id && c.completed < c.total
                              ? { ...c, completed: c.completed + 1 }
                              : c
                          )
                        )
                      }
                      className="rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-blue-700 disabled:bg-emerald-600 whitespace-nowrap"
                    >
                      {course.completed >= course.total ? 'Completed' : '+1 Lesson'}
                    </button>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <div
                      className="h-full bg-blue-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {section === 'students' && (
          <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-50 text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
                <tr>
                  <th className="px-3 py-2 font-medium">ID</th>
                  <th className="px-3 py-2 font-medium">Student</th>
                  <th className="px-3 py-2 font-medium">Cohort</th>
                  <th className="px-3 py-2 text-right font-medium">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-900">
                {students.map((st) => (
                  <tr key={st.id}>
                    <td className="px-3 py-2 font-mono text-[11px] text-zinc-500">{st.id}</td>
                    <td className="px-3 py-2 font-medium text-zinc-900 dark:text-zinc-100">{st.name}</td>
                    <td className="px-3 py-2 text-zinc-600 dark:text-zinc-400">{st.cohort}</td>
                    <td className="px-3 py-2 text-right font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                      {st.avg}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 7. Weather & GitHub Profile Finder
 * ============================================================================ */
const GITHUB_PROFILES: Record<string, { name: string; handle: string; repos: number; followers: string; bio: string }> = {
  octocat: { name: 'The Octocat', handle: '@octocat', repos: 8, followers: '15.2k', bio: 'GitHub mascot & open-source demo profile.' },
  gaearon: { name: 'Dan Abramov', handle: '@gaearon', repos: 264, followers: '87.4k', bio: 'Co-author of Redux & React core contributor.' },
  vitejs: { name: 'Vite Team', handle: '@vitejs', repos: 34, followers: '18.9k', bio: 'Next generation frontend tooling.' },
};

const WEATHER_CITIES: Record<string, { city: string; temp: string; condition: string; humidity: string; wind: string }> = {
  london: { city: 'London, UK', temp: '14°C', condition: 'Partly Cloudy', humidity: '68%', wind: '16 km/h' },
  tokyo: { city: 'Tokyo, JP', temp: '22°C', condition: 'Clear Sky', humidity: '52%', wind: '11 km/h' },
  austin: { city: 'Austin, US', temp: '29°C', condition: 'Sunny', humidity: '41%', wind: '14 km/h' },
};

const DemoProject7: React.FC = () => {
  const [apiMode, setApiMode] = useState<'github' | 'weather'>('github');
  const [query, setQuery] = useState('octocat');
  const [loading, setLoading] = useState(false);
  const [simulateError, setSimulateError] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [recent, setRecent] = useState<string[]>(['octocat', 'gaearon']);
  const [activeKey, setActiveKey] = useState('octocat');

  const triggerFetch = (target: string, forceFail = simulateError) => {
    const clean = target.trim().toLowerCase() || (apiMode === 'github' ? 'octocat' : 'london');
    setLoading(true);
    setErrorMsg(null);
    setTimeout(() => {
      setLoading(false);
      if (forceFail) {
        setErrorMsg(`HTTP 503: Unable to reach API for "${clean}". Click Retry to recover.`);
        return;
      }
      setActiveKey(clean);
      setRecent((prev) => [clean, ...prev.filter((r) => r !== clean)].slice(0, 4));
    }, 320);
  };

  const ghResult = GITHUB_PROFILES[activeKey] || {
    name: activeKey.charAt(0).toUpperCase() + activeKey.slice(1),
    handle: `@${activeKey}`,
    repos: 19,
    followers: '420',
    bio: 'Simulated public GitHub user returned via async fetch().',
  };

  const weatherResult = WEATHER_CITIES[activeKey] || {
    city: activeKey.charAt(0).toUpperCase() + activeKey.slice(1),
    temp: '21°C',
    condition: 'Mild Breeze',
    humidity: '58%',
    wind: '12 km/h',
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
          <button
            type="button"
            onClick={() => {
              setApiMode('github');
              setQuery('octocat');
              triggerFetch('octocat', false);
            }}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
              apiMode === 'github' ? 'bg-blue-600 text-white' : 'text-zinc-600 dark:text-zinc-300'
            }`}
          >
            GitHub Profile
          </button>
          <button
            type="button"
            onClick={() => {
              setApiMode('weather');
              setQuery('london');
              triggerFetch('london', false);
            }}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
              apiMode === 'weather' ? 'bg-blue-600 text-white' : 'text-zinc-600 dark:text-zinc-300'
            }`}
          >
            City Weather
          </button>
        </div>

        <label className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
          <input
            type="checkbox"
            checked={simulateError}
            onChange={(e) => setSimulateError(e.target.checked)}
            className="rounded border-zinc-300"
          />
          <span>Simulate API Error</span>
        </label>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          triggerFetch(query);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={apiMode === 'github' ? 'Enter GitHub username (e.g. gaearon)' : 'Enter city (e.g. tokyo)'}
          className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap"
        >
          Fetch Data
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
        <span className="text-zinc-500">Presets:</span>
        {(apiMode === 'github' ? ['octocat', 'gaearon', 'vitejs'] : ['london', 'tokyo', 'austin']).map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              setQuery(preset);
              triggerFetch(preset);
            }}
            className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-zinc-700 hover:border-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
          >
            {preset}
          </button>
        ))}
      </div>

      {loading && (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950">
          Fetching response with async/await...
        </div>
      )}

      {!loading && errorMsg && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setSimulateError(false);
              triggerFetch(query, false);
            }}
            className="rounded-md bg-red-600 px-3 py-1 font-medium text-white hover:bg-red-700 whitespace-nowrap shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {!loading && !errorMsg && apiMode === 'github' && (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900">
                <Github className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{ghResult.name}</div>
                <div className="font-mono text-xs text-blue-600 dark:text-blue-400">{ghResult.handle}</div>
              </div>
            </div>
            <div className="text-right text-xs tabular-nums text-zinc-600 dark:text-zinc-400">
              <div>{ghResult.repos} repos</div>
              <div>{ghResult.followers} followers</div>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-zinc-600 dark:text-zinc-400">{ghResult.bio}</p>
        </div>
      )}

      {!loading && !errorMsg && apiMode === 'weather' && (
        <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{weatherResult.city}</div>
              <div className="text-xs text-zinc-500">{weatherResult.condition}</div>
            </div>
            <div className="font-display text-2xl font-bold tabular-nums text-blue-600 dark:text-blue-400">
              {weatherResult.temp}
            </div>
          </div>
          <div className="mt-3 flex gap-4 text-xs text-zinc-600 tabular-nums dark:text-zinc-400">
            <span>Humidity: {weatherResult.humidity}</span>
            <span>Wind: {weatherResult.wind}</span>
          </div>
        </div>
      )}

      <div className="text-[11px] text-zinc-500">
        Recent history: {recent.join(' · ')}
      </div>
    </div>
  );
};

/* ============================================================================
 * 8. E-Commerce Product Store & Cart
 * ============================================================================ */
interface StoreProduct {
  id: number;
  name: string;
  category: 'Electronics' | 'Books' | 'Accessories';
  price: number;
}

const STORE_PRODUCTS: StoreProduct[] = [
  { id: 1, name: 'Mechanical Keycap Set', category: 'Accessories', price: 39 },
  { id: 2, name: 'USB-C Studio Hub', category: 'Electronics', price: 65 },
  { id: 3, name: 'Modern React Handbook', category: 'Books', price: 29 },
  { id: 4, name: 'Noise-Canceling Earbuds', category: 'Electronics', price: 119 },
];

const DemoProject8: React.FC = () => {
  const [category, setCategory] = useState<'All' | 'Electronics' | 'Books' | 'Accessories'>('All');
  const [cart, setCart] = useState<{ product: StoreProduct; qty: number }[]>([
    { product: STORE_PRODUCTS[2], qty: 1 },
  ]);
  const [email, setEmail] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderDone, setOrderDone] = useState(false);

  const visibleProducts =
    category === 'All' ? STORE_PRODUCTS : STORE_PRODUCTS.filter((p) => p.category === category);

  const addToCart = (product: StoreProduct) => {
    setOrderDone(false);
    setCart((prev) => {
      const found = prev.find((item) => item.product.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  };

  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.product.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setCheckoutError('Add at least one item before checking out.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setCheckoutError('Zod validation: enter a valid email address.');
      return;
    }
    setCheckoutError(null);
    setOrderDone(true);
    setCart([]);
    setEmail('');
  };

  return (
    <div className="grid gap-4 sm:grid-cols-12">
      <div className="sm:col-span-7 space-y-3">
        <div className="flex flex-wrap gap-1">
          {(['All', 'Electronics', 'Books', 'Accessories'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                category === cat
                  ? 'bg-blue-600 text-white'
                  : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {visibleProducts.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <div>
                <div className="text-[11px] text-zinc-500">{p.category}</div>
                <div className="mt-0.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">{p.name}</div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                  ${p.price}
                </span>
                <button
                  type="button"
                  onClick={() => addToCart(p)}
                  className="rounded-md bg-blue-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-blue-700 whitespace-nowrap"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sm:col-span-5 flex flex-col justify-between rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="space-y-2">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-2 text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
            <span className="inline-flex items-center gap-1.5">
              <ShoppingCart className="h-3.5 w-3.5" />
              Cart ({cart.reduce((s, i) => s + i.qty, 0)})
            </span>
            <span className="font-mono tabular-nums">${subtotal}</span>
          </div>

          {orderDone ? (
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-2.5 text-xs text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
              Order confirmed! Receipt sent to your inbox.
            </div>
          ) : cart.length === 0 ? (
            <div className="py-4 text-center text-xs text-zinc-500">Your cart is empty.</div>
          ) : (
            <div className="space-y-1.5">
              {cart.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-2 rounded bg-white px-2.5 py-1.5 text-xs dark:bg-zinc-900"
                >
                  <div className="min-w-0 flex-1 truncate text-zinc-800 dark:text-zinc-200">
                    {product.name}
                  </div>
                  <div className="flex items-center gap-1 shrink-0 font-mono tabular-nums">
                    <button
                      type="button"
                      onClick={() => updateQty(product.id, -1)}
                      className="h-5 w-5 rounded border border-zinc-200 text-center text-xs dark:border-zinc-700"
                    >
                      -
                    </button>
                    <span className="w-4 text-center text-[11px]">{qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(product.id, 1)}
                      className="h-5 w-5 rounded border border-zinc-200 text-center text-xs dark:border-zinc-700"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form onSubmit={handleCheckout} className="mt-3 space-y-2 border-t border-zinc-200 pt-2.5 dark:border-zinc-800">
          {checkoutError && <div className="text-[11px] text-red-600 dark:text-red-400">{checkoutError}</div>}
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Checkout email..."
            className="w-full rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Place Order (${subtotal})
          </button>
        </form>
      </div>
    </div>
  );
};

/* ============================================================================
 * 9. Analytics Dashboard
 * ============================================================================ */
const ANALYTICS_SERIES = {
  '7d': {
    views: '12.4k',
    users: '3,180',
    conversion: '4.6%',
    revenue: '$8,420',
    bars: [
      { label: 'Mon', value: 52 },
      { label: 'Tue', value: 68 },
      { label: 'Wed', value: 61 },
      { label: 'Thu', value: 84 },
      { label: 'Fri', value: 92 },
      { label: 'Sat', value: 73 },
      { label: 'Sun', value: 64 },
    ],
  },
  '30d': {
    views: '45.8k',
    users: '11.9k',
    conversion: '5.1%',
    revenue: '$34,900',
    bars: [
      { label: 'Wk 1', value: 48 },
      { label: 'Wk 2', value: 66 },
      { label: 'Wk 3', value: 78 },
      { label: 'Wk 4', value: 95 },
    ],
  },
  '90d': {
    views: '142.3k',
    users: '38.4k',
    conversion: '5.4%',
    revenue: '$98,200',
    bars: [
      { label: 'Jan', value: 55 },
      { label: 'Feb', value: 72 },
      { label: 'Mar', value: 96 },
    ],
  },
};

const DASHBOARD_ROWS = [
  { id: '#345', name: 'John Doe', city: 'Madrid', status: 'Pending', sales: '$1,240' },
  { id: '#347', name: 'Ruben Tillman', city: 'Berlin', status: 'Completed', sales: '$3,910' },
  { id: '#321', name: 'Elliot Huber', city: 'London', status: 'In Progress', sales: '$2,180' },
  { id: '#355', name: 'Vinnie Wagstaff', city: 'Amsterdam', status: 'Completed', sales: '$4,620' },
];

const DemoProject9: React.FC = () => {
  const [range, setRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Pending' | 'In Progress'>('All');
  const [search, setSearch] = useState('');
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  const current = ANALYTICS_SERIES[range];
  const rows = DASHBOARD_ROWS.filter(
    (r) =>
      (statusFilter === 'All' || r.status === statusFilter) &&
      (r.name.toLowerCase().includes(search.toLowerCase()) || r.city.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-950">
          {(['7d', '30d', '90d'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRange(r);
                setSelectedIdx(0);
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                range === r ? 'bg-blue-600 text-white' : 'text-zinc-600 dark:text-zinc-300'
              }`}
            >
              {r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-zinc-500">Click any bar to inspect metric</span>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          ['Total Views', current.views],
          ['Active Users', current.users],
          ['Conversion', current.conversion],
          ['Revenue', current.revenue],
        ].map(([label, val]) => (
          <div key={label} className="rounded-lg border border-zinc-200 bg-zinc-50 p-2.5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-[11px] text-zinc-500">{label}</div>
            <div className="mt-0.5 font-display text-base font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
              {val}
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-zinc-800 dark:text-zinc-200">Traffic Index Chart</span>
          <span className="font-mono text-[11px] tabular-nums text-blue-600 dark:text-blue-400">
            {current.bars[selectedIdx]?.label}: {current.bars[selectedIdx]?.value} pts
          </span>
        </div>
        <div className="mt-3 flex h-24 items-end gap-2">
          {current.bars.map((bar, idx) => (
            <button
              key={bar.label}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group flex flex-1 flex-col items-center gap-1"
            >
              <div className="flex h-16 w-full items-end">
                <div
                  className={`w-full rounded-t transition-colors ${
                    selectedIdx === idx
                      ? 'bg-blue-600'
                      : 'bg-blue-200 group-hover:bg-blue-400 dark:bg-blue-950 dark:group-hover:bg-blue-700'
                  }`}
                  style={{ height: `${bar.value}%` }}
                />
              </div>
              <span className="text-[10px] text-zinc-500">{bar.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter accounts..."
            className="min-w-[140px] flex-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
          <div className="flex flex-wrap gap-1">
            {(['All', 'Completed', 'In Progress', 'Pending'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded px-2 py-1 text-[11px] font-medium whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-left text-xs">
            <tbody className="divide-y divide-zinc-200 bg-white dark:divide-zinc-800 dark:bg-zinc-950">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-3 py-1.5 font-mono text-[11px] text-zinc-500">{r.id}</td>
                  <td className="px-3 py-1.5 font-medium text-zinc-900 dark:text-zinc-100">{r.name}</td>
                  <td className="px-3 py-1.5 text-zinc-500">{r.city}</td>
                  <td className="px-3 py-1.5 text-zinc-600 dark:text-zinc-300">{r.status}</td>
                  <td className="px-3 py-1.5 text-right font-mono tabular-nums text-zinc-900 dark:text-zinc-100">{r.sales}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * 10. Protected Notes & Auth Workspace
 * ============================================================================ */
interface WorkspaceNote {
  id: number;
  title: string;
  body: string;
}

const DemoProject10: React.FC = () => {
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [email, setEmail] = useState('dev@reactstudio.local');
  const [password, setPassword] = useState('vite-demo-pass');
  const [subTab, setSubTab] = useState<'notes' | 'tests'>('notes');
  const [notes, setNotes] = useState<WorkspaceNote[]>([
    { id: 1, title: 'Vite .env Rules', body: 'Only VITE_* variables are exposed in browser bundles. Keep private secrets on the server.' },
    { id: 2, title: 'Vitest Checklist', body: 'Test component rendering, click events, and form validation errors before npm run build.' },
  ]);
  const [activeNoteId, setActiveNoteId] = useState<number>(1);
  const [testsPassed, setTestsPassed] = useState(false);

  if (!signedInUser) {
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (email.trim() && password.trim()) setSignedInUser(email.trim());
        }}
        className="mx-auto max-w-sm space-y-3 rounded-lg border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          <Lock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>Protected Route — Sign In Required</span>
        </div>
        <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
          Unauthenticated visitors see this login gate before accessing workspace notes.
        </p>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 text-xs font-medium text-white hover:bg-blue-700"
        >
          Sign In to Workspace
        </button>
      </form>
    );
  }

  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];

  const createNote = () => {
    const id = Date.now();
    const fresh = { id, title: `Untitled Note ${notes.length + 1}`, body: 'Start typing protected notes...' };
    setNotes((prev) => [fresh, ...prev]);
    setActiveNoteId(id);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-2.5 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300">
          <UserCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span className="font-medium">{signedInUser}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab('notes')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
              subTab === 'notes' ? 'bg-blue-600 text-white' : 'text-zinc-600 dark:text-zinc-300'
            }`}
          >
            Notes
          </button>
          <button
            type="button"
            onClick={() => setSubTab('tests')}
            className={`rounded-md px-2.5 py-1 text-xs font-medium ${
              subTab === 'tests' ? 'bg-blue-600 text-white' : 'text-zinc-600 dark:text-zinc-300'
            }`}
          >
            Vitest &amp; .env
          </button>
          <button
            type="button"
            onClick={() => setSignedInUser(null)}
            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1 text-xs text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            <LogOut className="h-3 w-3" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {subTab === 'notes' ? (
        <div className="grid gap-3 sm:grid-cols-12">
          <div className="sm:col-span-4 space-y-1.5">
            <button
              type="button"
              onClick={createNote}
              className="flex w-full items-center justify-center gap-1 rounded-lg bg-blue-600 py-1.5 text-xs font-medium text-white hover:bg-blue-700"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>New Note</span>
            </button>
            {notes.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setActiveNoteId(n.id)}
                className={`block w-full truncate rounded-lg border px-2.5 py-2 text-left text-xs ${
                  activeNote?.id === n.id
                    ? 'border-blue-500 bg-blue-50 font-medium text-blue-900 dark:bg-blue-950/40 dark:text-blue-200'
                    : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300'
                }`}
              >
                {n.title}
              </button>
            ))}
          </div>

          <div className="sm:col-span-8 space-y-2">
            {activeNote ? (
              <>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={activeNote.title}
                    onChange={(e) =>
                      setNotes((prev) =>
                        prev.map((n) => (n.id === activeNote.id ? { ...n, title: e.target.value } : n))
                      )
                    }
                    className="flex-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                  {notes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setNotes((prev) => prev.filter((n) => n.id !== activeNote.id))}
                      className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs text-red-600 hover:bg-red-50 dark:border-zinc-700 dark:hover:bg-red-950/40"
                    >
                      Delete
                    </button>
                  )}
                </div>
                <textarea
                  rows={4}
                  value={activeNote.body}
                  onChange={(e) =>
                    setNotes((prev) =>
                      prev.map((n) => (n.id === activeNote.id ? { ...n, body: e.target.value } : n))
                    )
                  }
                  className="w-full rounded-md border border-zinc-200 bg-white p-2.5 text-xs leading-relaxed dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
                <div className="text-[11px] text-zinc-500 tabular-nums">
                  {activeNote.body.trim() ? activeNote.body.trim().split(/\s+/).length : 0} words
                </div>
              </>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="space-y-3 rounded-lg border border-zinc-200 bg-zinc-950 p-3 font-mono text-xs text-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between">
            <span className="text-zinc-400">npm run test (Vitest)</span>
            <button
              type="button"
              onClick={() => setTestsPassed(true)}
              className="rounded bg-blue-600 px-2.5 py-1 font-sans text-[11px] font-medium text-white hover:bg-blue-700"
            >
              Run Unit Tests
            </button>
          </div>
          {testsPassed ? (
            <div className="space-y-1 text-emerald-400">
              <div>✓ authGate.test.jsx — redirects signed-out user to login</div>
              <div>✓ notesEditor.test.jsx — creates and updates note body</div>
              <div>✓ 2 test files passed (284ms)</div>
            </div>
          ) : (
            <div className="text-zinc-400">Click "Run Unit Tests" to verify protected routes &amp; note CRUD.</div>
          )}
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 11. AI Document Q&A Application
 * ============================================================================ */
interface KnowledgeDoc {
  id: string;
  name: string;
  size: string;
  content: string;
}

const INITIAL_DOCS: KnowledgeDoc[] = [
  {
    id: 'specs',
    name: 'Product_Specs_v2.pdf',
    size: '2.4 MB',
    content: 'Quantum Core i9 processor, 24-hour battery life, 1.2 kg aluminum chassis, Thunderbolt 4 ports, Wi-Fi 7 support.',
  },
  {
    id: 'guide',
    name: 'React_Vite_Guide.md',
    size: '14 KB',
    content: 'Use npm create vite@latest my-app -- --template react, install dependencies with npm install, and run npm run build for production dist output.',
  },
];

const DemoProject11: React.FC = () => {
  const [docs, setDocs] = useState<KnowledgeDoc[]>(INITIAL_DOCS);
  const [activeDocId, setActiveDocId] = useState<string>('specs');
  const [prompt, setPrompt] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string; citation?: string }[]>([
    {
      role: 'assistant',
      text: 'Knowledge base indexed. Ask about Product_Specs_v2.pdf or React_Vite_Guide.md.',
    },
  ]);

  const activeDoc = docs.find((d) => d.id === activeDocId) || docs[0];

  const handleUploadSample = () => {
    if (docs.some((d) => d.id === 'deploy')) return;
    const added: KnowledgeDoc = {
      id: 'deploy',
      name: 'Deployment_Checklist.txt',
      size: '8 KB',
      content: 'Run npm run build, preview dist/ locally with npm run preview, and deploy static assets to Vercel, Netlify, or Azure Static Web Apps.',
    };
    setDocs((prev) => [...prev, added]);
    setActiveDocId('deploy');
  };

  const askQuestion = (qText: string) => {
    const clean = qText.trim();
    if (!clean || thinking) return;
    setMessages((prev) => [...prev, { role: 'user', text: clean }]);
    setPrompt('');
    setThinking(true);

    setTimeout(() => {
      const lower = clean.toLowerCase();
      const matched =
        docs.find((d) =>
          lower.split(/\s+/).some((word) => word.length > 3 && d.content.toLowerCase().includes(word))
        ) || activeDoc;

      let answer = `From ${matched.name}: ${matched.content}`;
      if (lower.includes('battery') || lower.includes('spec') || lower.includes('weight')) {
        answer = 'Key specs include a Quantum Core i9 processor, 24-hour battery life, and a 1.2 kg aluminum chassis.';
      } else if (lower.includes('vite') || lower.includes('install') || lower.includes('command')) {
        answer = 'Scaffold with `npm create vite@latest my-app -- --template react`, then run `npm install` and `npm run build`.';
      } else if (lower.includes('deploy') || lower.includes('vercel') || lower.includes('preview')) {
        answer = 'Run `npm run build`, verify locally using `npm run preview`, and deploy the generated dist/ folder to Vercel or Netlify.';
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: answer, citation: `${matched.name} · Indexed Chunk` },
      ]);
      setThinking(false);
    }, 350);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-12">
      <div className="sm:col-span-5 space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Knowledge Base</span>
          <button
            type="button"
            onClick={handleUploadSample}
            disabled={docs.some((d) => d.id === 'deploy')}
            className="inline-flex items-center gap-1 rounded border border-zinc-200 bg-white px-2 py-1 text-[11px] font-medium text-zinc-700 hover:border-blue-500 disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Upload className="h-3 w-3" />
            <span>{docs.some((d) => d.id === 'deploy') ? '3 Indexed' : 'Add Doc'}</span>
          </button>
        </div>

        <div className="space-y-1.5">
          {docs.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setActiveDocId(doc.id)}
              className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left text-xs ${
                activeDocId === doc.id
                  ? 'border-blue-500 bg-blue-50 text-blue-900 dark:bg-blue-950/40 dark:text-blue-200'
                  : 'border-zinc-200 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 truncate font-medium">
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{doc.name}</span>
              </span>
              <span className="shrink-0 text-[10px] text-zinc-500 tabular-nums">{doc.size}</span>
            </button>
          ))}
        </div>

        <div className="rounded border border-zinc-200 bg-white p-2 text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          <span className="font-medium text-zinc-800 dark:text-zinc-200">Excerpt: </span>
          {activeDoc.content}
        </div>
      </div>

      <div className="sm:col-span-7 flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`rounded-lg px-3 py-2 text-xs ${
                msg.role === 'user'
                  ? 'ml-6 bg-blue-600 text-white'
                  : 'mr-4 border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
              }`}
            >
              <p className="leading-relaxed">{msg.text}</p>
              {msg.citation && (
                <div className="mt-1 font-mono text-[10px] text-blue-600 dark:text-blue-400">
                  Source: {msg.citation}
                </div>
              )}
            </div>
          ))}
          {thinking && (
            <div className="text-[11px] text-zinc-500">Searching indexed chunks...</div>
          )}
        </div>

        <div className="mt-3 space-y-2 border-t border-zinc-200 pt-2.5 dark:border-zinc-800">
          <div className="flex flex-wrap gap-1">
            {[
              'What are the key specs?',
              'How do I create a Vite app?',
              'How do I deploy?',
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => askQuestion(q)}
                className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] text-zinc-700 hover:border-blue-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(prompt);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask a question about uploaded docs..."
              className="min-w-0 flex-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap"
            >
              <Send className="h-3 w-3" />
              <span>Ask</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
 * Main Project Demo Runner Workspace
 * ============================================================================ */
export const ProjectDemoRunner: React.FC<ProjectDemoRunnerProps> = ({
  project,
  allProjects,
  onSelectProject,
  onJumpToPart,
  isBuilt,
  onToggleBuilt,
}) => {
  const [viewMode, setViewMode] = useState<'split' | 'live' | 'code'>('split');
  const [resetKey, setResetKey] = useState(0);
  const [typingPlayId, setTypingPlayId] = useState(0);

  const codeInfo = useMemo(
    () =>
      PROJECT_CODE_EXAMPLES[project.id] || {
        filename: 'src/App.jsx',
        code: '// Starter React component',
      },
    [project.id]
  );

  const [typedLen, setTypedLen] = useState(codeInfo.code.length);
  const timerRef = useRef<number | null>(null);

  // When switching projects, show full code right away unless user hits Replay Typing
  useEffect(() => {
    if (typingPlayId === 0) {
      setTypedLen(codeInfo.code.length);
      return;
    }
    setTypedLen(0);
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setTypedLen((prev) => {
        const next = prev + 4;
        if (next >= codeInfo.code.length) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          return codeInfo.code.length;
        }
        return next;
      });
    }, 16);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [codeInfo.code, typingPlayId]);

  useEffect(() => {
    setTypingPlayId(0);
    setTypedLen(codeInfo.code.length);
  }, [project.id, codeInfo.code.length]);

  const renderLiveDemo = () => {
    switch (project.id) {
      case 1:
        return <DemoProject1 key={`p1-${resetKey}`} />;
      case 2:
        return <DemoProject2 key={`p2-${resetKey}`} />;
      case 3:
        return <DemoProject3 key={`p3-${resetKey}`} />;
      case 4:
        return <DemoProject4 key={`p4-${resetKey}`} />;
      case 5:
        return <DemoProject5 key={`p5-${resetKey}`} />;
      case 6:
        return <DemoProject6 key={`p6-${resetKey}`} />;
      case 7:
        return <DemoProject7 key={`p7-${resetKey}`} />;
      case 8:
        return <DemoProject8 key={`p8-${resetKey}`} />;
      case 9:
        return <DemoProject9 key={`p9-${resetKey}`} />;
      case 10:
        return <DemoProject10 key={`p10-${resetKey}`} />;
      case 11:
        return <DemoProject11 key={`p11-${resetKey}`} />;
      default:
        return <DemoProject1 key={`p1-${resetKey}`} />;
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      {/* Project Switcher Strip */}
      <div className="border-b border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {allProjects.map((p) => {
            const active = p.id === project.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProject(p.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'border border-zinc-200 bg-white text-zinc-600 hover:border-blue-400 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100'
                }`}
              >
                {p.id}. {p.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Project Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            Interactive Live Project {project.id} · {project.level} · {project.estimatedTime}
          </div>
          <h3 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
            {project.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                viewMode === 'split'
                  ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5" />
              <span>Split</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('live')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                viewMode === 'live'
                  ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Live App</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('code')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                viewMode === 'code'
                  ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Code</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setResetKey((k) => k + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 whitespace-nowrap dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo</span>
          </button>

          <button
            type="button"
            onClick={onToggleBuilt}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              isBuilt
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            <span>{isBuilt ? 'Built' : 'Mark Built'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Stage: React Code + Working Interactive Result */}
      <div className="grid lg:grid-cols-12">
        {viewMode !== 'live' && (
          <div
            className={`${
              viewMode === 'code' ? 'lg:col-span-12' : 'lg:col-span-5'
            } flex flex-col justify-between border-b border-zinc-800 bg-zinc-950 text-zinc-100 lg:border-b-0 ${
              viewMode === 'split' ? 'lg:border-r' : ''
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-3.5 py-2">
                <span className="font-mono text-xs text-zinc-300">{codeInfo.filename}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTypingPlayId((n) => n + 1)}
                    className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-200 hover:border-blue-500 whitespace-nowrap"
                  >
                    <Play className="h-3 w-3" />
                    <span>Type Code</span>
                  </button>
                  {typedLen < codeInfo.code.length && (
                    <button
                      type="button"
                      onClick={() => setTypedLen(codeInfo.code.length)}
                      className="text-[11px] text-blue-400 hover:underline whitespace-nowrap"
                    >
                      Show All
                    </button>
                  )}
                </div>
              </div>
              <pre className="max-h-[380px] overflow-auto p-3.5 font-mono text-[11px] leading-relaxed text-zinc-200">
                <code>
                  {codeInfo.code.slice(0, typedLen)}
                  {typedLen < codeInfo.code.length && (
                    <span className="inline-block h-3.5 w-1.5 bg-blue-400 align-middle" />
                  )}
                </code>
              </pre>
            </div>
            <div className="flex items-center justify-between border-t border-zinc-800 px-3.5 py-2 text-[11px] text-zinc-400">
              <span>{project.skills.join(' · ')}</span>
              {onJumpToPart && (
                <button
                  type="button"
                  onClick={() => onJumpToPart(project.recommendedPartId)}
                  className="inline-flex items-center gap-1 text-blue-400 hover:underline whitespace-nowrap"
                >
                  <BookOpen className="h-3 w-3" />
                  <span>Open Chapter</span>
                </button>
              )}
            </div>
          </div>
        )}

        {viewMode !== 'code' && (
          <div className={`${viewMode === 'live' ? 'lg:col-span-12' : 'lg:col-span-7'} bg-white p-4 dark:bg-zinc-900`}>
            <div className="mb-3 flex items-center justify-between border-b border-zinc-100 pb-2 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              <span>Live Interactive Output · Try clicking controls below</span>
              <span className="font-mono">localhost:5173</span>
            </div>
            {renderLiveDemo()}
          </div>
        )}
      </div>
    </div>
  );
};
