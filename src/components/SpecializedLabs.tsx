import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Database,
  FileCode2,
  Folder,
  FolderOpen,
  Globe,
  Laptop,
  Play,
  RefreshCw,
  Server,
  Smartphone,
  Star,
  Tablet,
} from 'lucide-react';
import {
  PRACTICAL_PROJECTS,
  SIX_WEEK_PLAN,
} from '../data/curriculum';
import { FileTreeNode } from '../types/curriculum';
import { ProjectDemoRunner } from './ProjectDemoRunner';

/* 1. VS Code Extensions & Snippet Lab */
const VSCODE_EXTENSIONS = [
  { id: 'eslint', name: 'ESLint', publisher: 'Microsoft', desc: 'Detects JS & React issues early', badge: 'Essential' },
  { id: 'prettier', name: 'Prettier - Code formatter', publisher: 'Prettier', desc: 'Auto-formats code on save', badge: 'Essential' },
  { id: 'es7', name: 'ES7+ React/Redux/React-Native snippets', publisher: 'dsznajder', desc: 'Type rafce + Tab for instant components', badge: 'Recommended' },
  { id: 'tw', name: 'Tailwind CSS IntelliSense', publisher: 'Tailwind Labs', desc: 'Autocomplete for Tailwind utility classes', badge: 'Recommended' },
  { id: 'autorename', name: 'Auto Rename Tag', publisher: 'Jun Han', desc: 'Syncs opening & closing JSX tags', badge: 'Helpful' },
  { id: 'path', name: 'Path Intellisense', publisher: 'Christian Kohler', desc: 'Autocompletes relative file import paths', badge: 'Helpful' },
  { id: 'icons', name: 'Material Icon Theme', publisher: 'Philipp Kief', desc: 'Distinct icons for React folders & files', badge: 'Optional' },
];

export const VsCodeExtensionsLab: React.FC = () => {
  const [installed, setInstalled] = useState<Record<string, boolean>>({
    eslint: true,
    prettier: true,
  });
  const [snippetExpanded, setSnippetExpanded] = useState(false);

  const toggleInstall = (id: string) =>
    setInstalled((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-7 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
          <span className="font-mono text-xs text-zinc-300">
            VS Code Extensions Marketplace (Ctrl + Shift + X)
          </span>
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            {Object.values(installed).filter(Boolean).length}/7 installed
          </span>
        </div>
        <div className="divide-y divide-zinc-800/80">
          {VSCODE_EXTENSIONS.map((ext) => {
            const isInst = !!installed[ext.id];
            return (
              <div
                key={ext.id}
                className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-zinc-900/50"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-medium text-zinc-100">
                      {ext.name}
                    </span>
                    <span className="text-[11px] text-zinc-500">· {ext.badge}</span>
                  </div>
                  <div className="truncate text-xs text-zinc-400">
                    {ext.publisher} — {ext.desc}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleInstall(ext.id)}
                  className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isInst
                      ? 'border border-emerald-700 bg-emerald-950/60 text-emerald-300'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isInst ? 'Installed' : 'Install'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5 dark:border-zinc-800">
          <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
            Test ES7+ Snippet Shortcut
          </span>
          <button
            type="button"
            onClick={() => setSnippetExpanded((v) => !v)}
            className="rounded-md bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700"
          >
            {snippetExpanded ? 'Reset rafce' : 'Type rafce + Tab'}
          </button>
        </div>
        <div className="flex-1 bg-zinc-950 p-4 font-mono text-xs text-zinc-200">
          {!snippetExpanded ? (
            <div>
              <span className="text-zinc-500">// Header.jsx</span>
              <div className="mt-2 text-blue-400">
                rafce<span className="ml-0.5 inline-block h-3.5 w-1.5 bg-zinc-200" />
              </div>
              <p className="mt-4 text-zinc-500">
                Click "Type rafce + Tab" to expand a complete React arrow component.
              </p>
            </div>
          ) : (
            <pre className="whitespace-pre-wrap text-emerald-300">{`import React from 'react'

const Header = () => {
  return (
    <div>Header</div>
  )
}

export default Header`}</pre>
          )}
        </div>
      </div>
    </div>
  );
};

/* 2. File Tree Explorer Lab */
export const FileTreeLab: React.FC<{ tree: FileTreeNode[] }> = ({ tree }) => {
  const [selectedPath, setSelectedPath] = useState('my-app/src/App.jsx');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    'my-app': true,
    'my-app/src': true,
  });

  const findNode = (nodes: FileTreeNode[], path: string): FileTreeNode | undefined => {
    for (const n of nodes) {
      if (n.path === path) return n;
      if (n.children) {
        const found = findNode(n.children, path);
        if (found) return found;
      }
    }
    return undefined;
  };

  const selectedNode = findNode(tree, selectedPath) || tree[0];

  const renderNodes = (nodes: FileTreeNode[], depth = 0) =>
    nodes.map((node) => {
      const isFolder = node.type === 'folder';
      const isOpen = !!expanded[node.path];
      const isSelected = selectedPath === node.path;

      return (
        <div key={node.path}>
          <button
            type="button"
            onClick={() => {
              setSelectedPath(node.path);
              if (isFolder) {
                setExpanded((prev) => ({ ...prev, [node.path]: !prev[node.path] }));
              }
            }}
            style={{ paddingLeft: `${depth * 14 + 10}px` }}
            className={`flex w-full items-center gap-2 py-1.5 pr-3 text-left font-mono text-xs transition-colors ${
              isSelected
                ? 'bg-blue-600/15 text-blue-700 font-medium dark:bg-blue-500/20 dark:text-blue-300'
                : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70'
            }`}
          >
            {isFolder ? (
              <>
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                )}
                {isOpen ? (
                  <FolderOpen className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                ) : (
                  <Folder className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                )}
              </>
            ) : (
              <>
                <span className="w-3.5 shrink-0" />
                <FileCode2 className="h-3.5 w-3.5 shrink-0 text-sky-500" />
              </>
            )}
            <span className="truncate">{node.name}</span>
          </button>
          {isFolder && isOpen && node.children && renderNodes(node.children, depth + 1)}
        </div>
      );
    });

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="lg:col-span-5 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-2.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
          Explorer — Click any folder or file
        </div>
        <div className="max-h-[340px] overflow-y-auto py-2">{renderNodes(tree)}</div>
      </div>

      <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
        <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
          <span className="font-mono text-xs text-zinc-200">{selectedNode.path}</span>
          <span className="text-[11px] text-zinc-400">
            {selectedNode.type === 'folder' ? 'Directory' : 'File'}
          </span>
        </div>
        <div className="border-b border-zinc-800 bg-zinc-900/50 px-4 py-3 text-xs text-zinc-300">
          {selectedNode.description}
        </div>
        <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
          {selectedNode.code ? (
            <pre className="whitespace-pre">{selectedNode.code}</pre>
          ) : (
            <div className="text-zinc-500">
              Select a source file such as <span className="text-zinc-300">src/main.jsx</span>,{' '}
              <span className="text-zinc-300">src/App.jsx</span>, or{' '}
              <span className="text-zinc-300">package.json</span> to inspect its code.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* 3. Sequential Website Builder Lab (Steps 1–9) */
const WEBSITE_STEPS = [
  { step: 1, label: 'Header & Nav', code: `<header className="flex justify-between p-4 border-b">\n  <strong>SkillForge Academy</strong>\n  <nav className="flex gap-4">Home · About · Courses · Contact</nav>\n</header>` },
  { step: 2, label: 'Hero Section', code: `<section className="py-10 text-center">\n  <h1>Enhance skills, design your future.</h1>\n  <p>Own your future learning new skills online.</p>\n  <button>Search for Classes</button>\n</section>` },
  { step: 3, label: 'About / Intro', code: `<section id="about">\n  <h2>About Our Academy</h2>\n  <p>Practical project-based training with real mentors.</p>\n  <button>Read More</button>\n</section>` },
  { step: 4, label: 'Courses Cards', code: `<section id="courses" className="grid grid-cols-3 gap-4">\n  <CourseCard title="React + Vite" duration="6 Weeks" />\n  <CourseCard title="Tailwind UI" duration="3 Weeks" />\n  <CourseCard title="Full-Stack APIs" duration="4 Weeks" />\n</section>` },
  { step: 5, label: 'Statistics', code: `<section className="grid grid-cols-4 gap-3">\n  <Stat value="2,400+" label="Students" />\n  <Stat value="18" label="Courses" />\n  <Stat value="12" label="Trainers" />\n  <Stat value="340+" label="Projects" />\n</section>` },
  { step: 6, label: 'Testimonials', code: `<section>\n  <blockquote>"Built my first React portfolio in 3 weeks!" — Priya K. ★★★★★</blockquote>\n</section>` },
  { step: 7, label: 'Contact Form', code: `<section id="contact">\n  <form><input placeholder="Name" /><input placeholder="Email" /><button>Send Message</button></form>\n</section>` },
  { step: 8, label: 'Footer', code: `<footer className="border-t pt-4 text-xs">\n  © 2026 SkillForge Academy · Quick Links · Contact\n</footer>` },
];

export const WebsiteBuilderLab: React.FC<{ defaultStep?: number }> = ({
  defaultStep = 1,
}) => {
  const [activeStep, setActiveStep] = useState(Math.min(9, Math.max(1, defaultStep)));
  const [autoBuilding, setAutoBuilding] = useState(false);

  useEffect(() => {
    setActiveStep(Math.min(9, Math.max(1, defaultStep)));
    setAutoBuilding(false);
  }, [defaultStep]);

  useEffect(() => {
    if (!autoBuilding) return;
    if (activeStep >= 8) {
      setAutoBuilding(false);
      return;
    }
    const timer = setTimeout(() => {
      setActiveStep((s) => Math.min(8, s + 1));
    }, 850);
    return () => clearTimeout(timer);
  }, [autoBuilding, activeStep]);

  const currentCode = WEBSITE_STEPS.slice(0, Math.min(activeStep, 8))
    .map((s) => s.code)
    .join('\n\n');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center gap-1.5">
          {WEBSITE_STEPS.map((s) => (
            <button
              key={s.step}
              type="button"
              onClick={() => {
                setAutoBuilding(false);
                setActiveStep(s.step);
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                activeStep === s.step
                  ? 'bg-blue-600 text-white'
                  : activeStep > s.step
                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              {s.step}. {s.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setAutoBuilding(false);
              setActiveStep(9);
            }}
            className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
              activeStep === 9
                ? 'bg-blue-600 text-white'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400'
            }`}
          >
            9. Folder Refactor
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setActiveStep(1);
            setAutoBuilding(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 whitespace-nowrap"
        >
          <Play className="h-3.5 w-3.5" />
          <span>Auto-Build 1→8</span>
        </button>
      </div>

      {activeStep === 9 ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Recommended Modular src/ Structure
            </h4>
            <pre className="mt-3 rounded-lg bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">{`src/
  components/
    Header.jsx
    Footer.jsx
    Button.jsx
    Card.jsx
    SectionTitle.jsx
    Container.jsx
  sections/
    Hero.jsx
    About.jsx
    Courses.jsx
    Testimonials.jsx
    Contact.jsx
  assets/
    images/
  App.jsx
  main.jsx`}</pre>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h4 className="font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Clean App.jsx Composition
            </h4>
            <pre className="mt-3 rounded-lg bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-emerald-300">{`function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Courses />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}`}</pre>
          </div>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
            <div className="border-b border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs text-zinc-300">
              App.jsx — Step {activeStep} of 8
            </div>
            <pre className="max-h-[380px] overflow-auto p-4 font-mono text-[11px] leading-relaxed text-zinc-200">
              {currentCode}
            </pre>
          </div>

          <div className="lg:col-span-7 max-h-[420px] overflow-y-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div className="sticky top-0 z-10 border-b border-zinc-200 bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              Live Training Website Preview
            </div>
            <div className="divide-y divide-zinc-200 text-xs dark:divide-zinc-800">
              {activeStep >= 1 && (
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-display font-bold text-zinc-900 dark:text-zinc-100">
                    SkillForge Academy
                  </span>
                  <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
                    <span>Home</span>
                    <span>About</span>
                    <span>Courses</span>
                    <span className="rounded bg-zinc-900 px-2 py-1 text-white dark:bg-zinc-100 dark:text-zinc-900">
                      Login
                    </span>
                  </div>
                </div>
              )}
              {activeStep >= 2 && (
                <div className="bg-blue-50/60 px-5 py-6 text-center dark:bg-blue-950/20">
                  <h4 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    Enhance skills, design your future.
                  </h4>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                    Own your future learning new skills online.
                  </p>
                  <button
                    type="button"
                    className="mt-3 rounded-md bg-zinc-900 px-3 py-1.5 text-white dark:bg-blue-600"
                  >
                    Search for Classes
                  </button>
                </div>
              )}
              {activeStep >= 3 && (
                <div className="px-5 py-4">
                  <div className="font-display font-semibold text-zinc-900 dark:text-zinc-100">
                    About Our Organization
                  </div>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                    Our mission is beginner-friendly, project-driven React mastery.
                  </p>
                </div>
              )}
              {activeStep >= 4 && (
                <div className="grid grid-cols-3 gap-2 px-5 py-4">
                  {['React + Vite', 'Tailwind v4', 'Full-Stack APIs'].map((course) => (
                    <div
                      key={course}
                      className="rounded-lg border border-zinc-200 p-2.5 dark:border-zinc-800"
                    >
                      <div className="font-semibold text-zinc-900 dark:text-zinc-100">{course}</div>
                      <div className="mt-0.5 text-[11px] text-zinc-500">6 Weeks · Hands-on</div>
                    </div>
                  ))}
                </div>
              )}
              {activeStep >= 5 && (
                <div className="grid grid-cols-4 gap-2 bg-zinc-50 px-5 py-3 text-center dark:bg-zinc-900/50">
                  {[
                    ['2,400+', 'Students'],
                    ['18', 'Courses'],
                    ['12', 'Trainers'],
                    ['340+', 'Projects'],
                  ].map(([n, l]) => (
                    <div key={l}>
                      <div className="font-display text-sm font-bold text-blue-600 tabular-nums dark:text-blue-400">
                        {n}
                      </div>
                      <div className="text-[11px] text-zinc-500">{l}</div>
                    </div>
                  ))}
                </div>
              )}
              {activeStep >= 6 && (
                <div className="px-5 py-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </div>
                  <p className="mt-1 text-zinc-700 dark:text-zinc-300">
                    "Building the site one section at a time made React click immediately." — Priya K.
                  </p>
                </div>
              )}
              {activeStep >= 7 && (
                <div className="px-5 py-4">
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100">Contact Us</div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="rounded border border-zinc-300 px-2 py-1 dark:border-zinc-700 dark:bg-zinc-900"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="rounded border border-zinc-300 px-2 py-1 dark:border-zinc-700 dark:bg-zinc-900"
                    />
                  </div>
                </div>
              )}
              {activeStep >= 8 && (
                <div className="flex items-center justify-between bg-zinc-900 px-5 py-3 text-[11px] text-zinc-300">
                  <span>© 2026 SkillForge Academy</span>
                  <span>Quick Links · Social · Support</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* 4. Responsive Design Lab */
export const ResponsiveLab: React.FC = () => {
  const [widthPx, setWidthPx] = useState(1024);

  const cols = widthPx <= 480 ? 1 : widthPx <= 768 ? 2 : 3;
  const deviceLabel =
    widthPx <= 480 ? 'Mobile (≤ 480px)' : widthPx <= 768 ? 'Tablet (≤ 768px)' : 'Desktop (> 768px)';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWidthPx(1024)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
              widthPx > 768
                ? 'bg-blue-600 text-white'
                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            }`}
          >
            <Laptop className="h-3.5 w-3.5" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setWidthPx(720)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
              widthPx <= 768 && widthPx > 480
                ? 'bg-blue-600 text-white'
                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            }`}
          >
            <Tablet className="h-3.5 w-3.5" />
            <span>Tablet</span>
          </button>
          <button
            type="button"
            onClick={() => setWidthPx(390)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
              widthPx <= 480
                ? 'bg-blue-600 text-white'
                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            }`}
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>Mobile</span>
          </button>
        </div>

        <label className="flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-300">
          <span className="font-mono tabular-nums">
            Viewport: {widthPx}px · {cols} {cols === 1 ? 'col' : 'cols'}
          </span>
          <input
            type="range"
            min={340}
            max={1200}
            value={widthPx}
            onChange={(e) => setWidthPx(Number(e.target.value))}
            className="w-36 accent-blue-600"
          />
        </label>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200">
          <div className="mb-2 text-zinc-400">Active Media Query: {deviceLabel}</div>
          <div className={cols === 3 ? 'rounded bg-blue-950/60 p-2 text-blue-300' : 'p-2 text-zinc-500'}>
            {`.cards {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}`}
          </div>
          <div className={cols === 2 ? 'rounded bg-blue-950/60 p-2 text-blue-300' : 'p-2 text-zinc-500'}>
            {`/* Tablet */\n@media (max-width: 768px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}`}
          </div>
          <div className={cols === 1 ? 'rounded bg-blue-950/60 p-2 text-blue-300' : 'p-2 text-zinc-500'}>
            {`/* Mobile */\n@media (max-width: 480px) {\n  .cards { grid-template-columns: 1fr; }\n}`}
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-100 p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div
            style={{ width: `${Math.min(100, Math.round((widthPx / 1200) * 100))}%`, minWidth: '220px' }}
            className="rounded-lg border border-zinc-300 bg-white p-4 shadow-xs transition-all duration-150 dark:border-zinc-700 dark:bg-zinc-950"
          >
            <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>DevTools Device Toolbar</span>
              <span>{widthPx}px</span>
            </div>
            <div
              style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
              className="grid gap-3"
            >
              {['Flexbox', 'CSS Grid', 'Media Queries'].map((item) => (
                <div
                  key={item}
                  className="rounded-md border border-zinc-200 bg-zinc-50 p-3 text-center text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 5. Styling Approaches Comparison Lab */
export const StylingCompareLab: React.FC = () => {
  const [tab, setTab] = useState<'css' | 'tailwind' | 'mui'>('tailwind');

  const snippets = {
    css: {
      file: 'App.css + App.jsx',
      code: `/* styles.css */\n.card {\n  background: white;\n  border: 1px solid #e4e4e7;\n  border-radius: 10px;\n  padding: 20px;\n}\n.btn {\n  background: #2563eb;\n  color: white;\n  padding: 8px 16px;\n}`,
    },
    tailwind: {
      file: 'App.jsx (Tailwind CSS v4)',
      code: `<div className="rounded-xl border border-zinc-200 bg-white p-5">\n  <h3 className="text-lg font-bold text-zinc-900">Tailwind Card</h3>\n  <p className="mt-1 text-sm text-zinc-600">Utility classes directly in JSX.</p>\n  <button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">\n    Get Started\n  </button>\n</div>`,
    },
    mui: {
      file: 'App.jsx (Material UI)',
      code: `import { Card, CardContent, Typography, Button } from '@mui/material'\n\n<Card sx={{ maxWidth: 360 }}>\n  <CardContent>\n    <Typography variant="h6">Material UI Card</Typography>\n    <Typography variant="body2" color="text.secondary">Ready-made Material component.</Typography>\n    <Button variant="contained" sx={{ mt: 2 }}>Get Started</Button>\n  </CardContent>\n</Card>`,
    },
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1.5 dark:border-zinc-800 dark:bg-zinc-900">
        {(
          [
            ['css', '1. Traditional CSS'],
            ['tailwind', '2. Tailwind CSS v4'],
            ['mui', '3. Material UI (MUI)'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
              tab === key
                ? 'bg-blue-600 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
          <div className="border-b border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs text-zinc-300">
            {snippets[tab].file}
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
            {snippets[tab].code}
          </pre>
        </div>
        <div className="lg:col-span-5 flex items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
          {tab === 'css' && (
            <div className="w-full max-w-xs rounded-[10px] border border-zinc-200 bg-white p-5 text-zinc-900">
              <h4 className="font-semibold">Traditional CSS Card</h4>
              <p className="mt-1 text-xs text-zinc-600">Styled via external .css selectors.</p>
              <button type="button" className="mt-3 rounded bg-blue-600 px-3 py-1.5 text-xs text-white">
                Get Started
              </button>
            </div>
          )}
          {tab === 'tailwind' && (
            <div className="w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-950">
              <h4 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
                Tailwind Card
              </h4>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Utility classes directly in JSX.
              </p>
              <button
                type="button"
                className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
              >
                Get Started
              </button>
            </div>
          )}
          {tab === 'mui' && (
            <div className="w-full max-w-xs rounded bg-white p-5 shadow-md dark:bg-zinc-950">
              <h4 className="font-display text-base font-medium text-zinc-900 dark:text-zinc-100">
                Material UI Card
              </h4>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Ready-made Material component.
              </p>
              <button
                type="button"
                className="mt-4 rounded bg-[#1976d2] px-4 py-1.5 text-xs font-medium text-white uppercase shadow"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* 6. React Router & API Integration Lab */
export const RouterApiLab: React.FC<{ variant: 'router' | 'api' }> = ({ variant }) => {
  const [route, setRoute] = useState<'/' | '/about' | '/contact'>('/');
  const [apiStatus, setApiStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('success');

  const sampleUsers = [
    { id: 1, name: 'Leanne Graham', role: 'Frontend Lead' },
    { id: 2, name: 'Ervin Howell', role: 'UI Engineer' },
    { id: 3, name: 'Clementine Bauch', role: 'React Mentor' },
  ];

  const triggerFetch = (shouldFail = false) => {
    setApiStatus('loading');
    setTimeout(() => {
      setApiStatus(shouldFail ? 'error' : 'success');
    }, 650);
  };

  if (variant === 'router') {
    return (
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
          <div className="border-b border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs text-zinc-300">
            src/App.jsx — React Router
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">{`import { BrowserRouter, Routes, Route, Link } from 'react-router'

<BrowserRouter>
  <nav>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <Link to="/contact">Contact</Link>
  </nav>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
  </Routes>
</BrowserRouter>`}</pre>
        </div>

        <div className="lg:col-span-6 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-100 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950">
            <Globe className="h-3.5 w-3.5 text-blue-600" />
            <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
              http://localhost:5173{route}
            </span>
          </div>
          <div className="p-4">
            <div className="mb-3 flex items-center gap-2 border-b border-zinc-200 pb-3 dark:border-zinc-800">
              {(['/', '/about', '/contact'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoute(r)}
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    route === r
                      ? 'bg-blue-600 text-white'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {r === '/' ? 'Home' : r === '/about' ? 'About' : 'Contact'}
                </button>
              ))}
            </div>
            <div className="rounded-lg border border-dashed border-zinc-300 p-4 dark:border-zinc-700">
              <div className="font-mono text-[11px] text-zinc-400">&lt;Outlet /&gt; active route: {route}</div>
              <h4 className="mt-1 font-display text-lg font-bold text-zinc-900 dark:text-zinc-100">
                {route === '/' && 'Home Page'}
                {route === '/about' && 'About Page'}
                {route === '/contact' && 'Contact Page'}
              </h4>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                Navbar & Footer remain mounted while React Router swaps only the page inside &lt;Outlet /&gt;.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Architecture Diagram */}
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700">
          <Globe className="h-4 w-4 text-sky-500" />
          <span className="font-medium">React Frontend (fetch)</span>
        </div>
        <ArrowRight className="h-4 w-4 text-zinc-400" />
        <div className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700">
          <Server className="h-4 w-4 text-emerald-500" />
          <span className="font-medium">Backend API (Express / Django / FastAPI)</span>
        </div>
        <ArrowRight className="h-4 w-4 text-zinc-400" />
        <div className="flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 dark:border-zinc-700">
          <Database className="h-4 w-4 text-amber-500" />
          <span className="font-medium">Database</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100">
          <div className="border-b border-zinc-800 bg-zinc-900 px-4 py-2 font-mono text-xs text-zinc-300">
            src/App.jsx — fetchUsers()
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-zinc-200">{`useEffect(() => {
  async function fetchUsers() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) throw new Error('Failed to fetch users')
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }
  fetchUsers()
}, [])`}</pre>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                Simulated API State
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => triggerFetch(false)}
                  className="inline-flex items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-blue-700"
                >
                  <RefreshCw className="h-3 w-3" />
                  <span>Fetch Users</span>
                </button>
                <button
                  type="button"
                  onClick={() => triggerFetch(true)}
                  className="rounded-md border border-zinc-300 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  Simulate Error
                </button>
              </div>
            </div>

            <div className="mt-3 space-y-2">
              {apiStatus === 'loading' && (
                <div className="py-6 text-center font-mono text-xs text-zinc-500">
                  Loading... (loading === true)
                </div>
              )}
              {apiStatus === 'error' && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
                  Error: Failed to fetch users. Check catch(error) & retry.
                </div>
              )}
              {apiStatus === 'success' &&
                sampleUsers.map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2 text-xs dark:border-zinc-800"
                  >
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">{u.name}</span>
                    <span className="text-zinc-500">{u.role}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 7. Roadmap / Six-Week / Concepts / Projects Interactive Decks */
const PHASES = [
  { phase: 'Phase 1', title: 'Development environment', desc: 'Node.js, npm, VS Code & CLI verification', partId: 'part-1' },
  { phase: 'Phase 2', title: 'Create a React + Vite project', desc: 'Prompts, JS/TS, templates & npm run dev', partId: 'part-1' },
  { phase: 'Phase 3', title: 'Prepare VS Code', desc: '7 extensions, settings.json & integrated terminal', partId: 'part-2' },
  { phase: 'Phase 4', title: 'Understand project structure', desc: 'src, public, package.json, main.jsx & App.jsx', partId: 'part-3' },
  { phase: 'Phase 5', title: 'React fundamentals', desc: 'JSX, components, props, state, events & hooks', partId: 'part-4' },
  { phase: 'Phase 6', title: 'Build your first website', desc: 'Header, hero, cards, stats, testimonials, contact & footer', partId: 'part-5' },
  { phase: 'Phase 7', title: 'Responsive design', desc: 'Mobile-first, breakpoints, Flexbox & CSS Grid', partId: 'part-6' },
  { phase: 'Phase 8', title: 'Styling frameworks', desc: 'Traditional CSS first, then Tailwind v4 & Material UI', partId: 'part-7' },
  { phase: 'Phase 9', title: 'Application functionality', desc: 'Routing, forms, validation, API fetch & state', partId: 'part-8' },
  { phase: 'Phase 10', title: 'Professional development', desc: 'Git/GitHub, Vitest, production build & deployment', partId: 'part-9' },
];

export const ChecklistLab: React.FC<{
  variant: 'roadmap' | 'concepts' | 'six-week' | 'projects' | 'lesson-1';
  onJumpToPart?: (partId: string) => void;
}> = ({ variant, onJumpToPart }) => {
  const [levelFilter, setLevelFilter] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [activeDemoId, setActiveDemoId] = useState<number>(PRACTICAL_PROJECTS[0].id);
  const demoStageRef = React.useRef<HTMLDivElement | null>(null);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('react-guide-week-tasks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleTask = (key: string) => {
    setCheckedTasks((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem('react-guide-week-tasks', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  if (variant === 'roadmap') {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {PHASES.map((p) => (
          <button
            key={p.phase}
            type="button"
            onClick={() => onJumpToPart?.(p.partId)}
            className="group flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-left hover:border-blue-500 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-500"
          >
            <div>
              <div className="font-mono text-xs text-blue-600 dark:text-blue-400">{p.phase}</div>
              <div className="mt-1 font-display text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {p.title}
              </div>
              <div className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{p.desc}</div>
            </div>
            <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 group-hover:text-blue-600 transition-colors" />
          </button>
        ))}
      </div>
    );
  }

  if (variant === 'six-week') {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {SIX_WEEK_PLAN.map((w) => (
          <div
            key={w.week}
            className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-blue-600 dark:text-blue-400">
                Week {w.week} · {w.subtitle}
              </span>
            </div>
            <h4 className="mt-1 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
              {w.title}
            </h4>
            <div className="mt-3 space-y-2">
              {w.tasks.map((task) => {
                const key = `w${w.week}-${task}`;
                const done = !!checkedTasks[key];
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleTask(key)}
                    className="flex w-full items-start gap-2.5 text-left text-xs text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        done
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-zinc-300 dark:border-zinc-700'
                      }`}
                    >
                      {done && <Check className="h-3 w-3" />}
                    </span>
                    <span className={done ? 'line-through text-zinc-400 dark:text-zinc-500' : ''}>
                      {task}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'projects') {
    const filteredProjects =
      levelFilter === 'All'
        ? PRACTICAL_PROJECTS
        : PRACTICAL_PROJECTS.filter((p) => p.level === levelFilter);

    const copyStarter = (id: number, cmd: string) => {
      navigator.clipboard?.writeText(cmd).catch(() => {});
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1500);
    };

    const activeProject =
      PRACTICAL_PROJECTS.find((p) => p.id === activeDemoId) || PRACTICAL_PROJECTS[0];

    const launchProjectDemo = (id: number) => {
      setActiveDemoId(id);
      demoStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
      <div className="space-y-6">
        <div ref={demoStageRef} className="scroll-mt-20">
          <ProjectDemoRunner
            project={activeProject}
            allProjects={PRACTICAL_PROJECTS}
            onSelectProject={setActiveDemoId}
            onJumpToPart={onJumpToPart}
            isBuilt={!!checkedTasks[`proj-${activeProject.id}`]}
            onToggleBuilt={() => toggleTask(`proj-${activeProject.id}`)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  levelFilter === lvl
                    ? 'bg-blue-600 text-white'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                {lvl === 'All' ? `All (${PRACTICAL_PROJECTS.length})` : lvl}
              </button>
            ))}
          </div>
          <span className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
            {PRACTICAL_PROJECTS.filter((p) => checkedTasks[`proj-${p.id}`]).length}/
            {PRACTICAL_PROJECTS.length} built
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filteredProjects.map((proj) => {
            const builtKey = `proj-${proj.id}`;
            const isBuilt = !!checkedTasks[builtKey];
            const isRunning = activeProject.id === proj.id;
            return (
              <div
                key={proj.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-4 transition-colors dark:bg-zinc-900 ${
                  isRunning
                    ? 'border-blue-500'
                    : 'border-zinc-200 dark:border-zinc-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      Project {proj.id} · {proj.level} · {proj.estimatedTime}
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleTask(builtKey)}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
                        isBuilt
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                      <span>{isBuilt ? 'Built' : 'Mark Built'}</span>
                    </button>
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {proj.title}
                  </h4>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{proj.summary}</p>
                  <ul className="mt-3 space-y-1 text-xs text-zinc-700 dark:text-zinc-300">
                    {proj.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-950">
                    <code className="truncate font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                      {proj.starterCommand}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyStarter(proj.id, proj.starterCommand)}
                      className="shrink-0 text-[11px] font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {copiedId === proj.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
                  <span className="text-[11px] text-zinc-500">{proj.skills.join(' · ')}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onJumpToPart?.(proj.recommendedPartId)}
                      className="text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:underline whitespace-nowrap dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      Open Chapter
                    </button>
                    <button
                      type="button"
                      onClick={() => launchProjectDemo(proj.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        isRunning
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      <Play className="h-3 w-3" />
                      <span>{isRunning ? 'Running Live' : 'Run Live Demo'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
};
