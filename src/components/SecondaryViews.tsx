import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { OFFICIAL_RESOURCES } from '../data/curriculum';
import { ChecklistLab } from './SpecializedLabs';

interface SecondaryViewProps {
  onJumpToPart: (partId: string) => void;
}

export const SixWeekView: React.FC<SecondaryViewProps> = ({ onJumpToPart }) => (
  <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-8">
    <div className="space-y-2 border-b border-zinc-200 pb-5 dark:border-zinc-800">
      <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
        Part 10 · Section 24 · 1–2 Hours/Day
      </div>
      <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
        Practical 6-Week Learning Plan
      </h1>
      <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Follow this curriculum sequentially so you build confidence in JavaScript, CLI workflows, and React fundamentals before adding styling or state libraries. Progress saves locally in your browser.
      </p>
    </div>

    <ChecklistLab variant="six-week" onJumpToPart={onJumpToPart} />
  </div>
);

export const ProjectsView: React.FC<SecondaryViewProps> = ({ onJumpToPart }) => (
  <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-8">
    <div className="space-y-2 border-b border-zinc-200 pb-5 dark:border-zinc-800">
      <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
        Part 10 · Section 25 · Hands-On Practice
      </div>
      <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
        11 Progressive React Projects
      </h1>
      <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Try every project live in the interactive workspace below, watch its starter React code type out, or copy the Vite command to build it locally on Windows.
      </p>
    </div>

    <ChecklistLab variant="projects" onJumpToPart={onJumpToPart} />
  </div>
);

export const ResourcesView: React.FC = () => (
  <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-8">
    <div className="space-y-2 border-b border-zinc-200 pb-5 dark:border-zinc-800">
      <div className="text-xs font-medium text-blue-600 dark:text-blue-400">
        Part 10 · Section 26 · Official Bookmarks &amp; Cheat Sheet
      </div>
      <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
        Official Learning Resources &amp; Quick Reference
      </h1>
      <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Bookmark these official documentation sites and keep the daily Windows CLI and VS Code shortcuts nearby. Avoid learning every library simultaneously—build confidence in JavaScript and React first.
      </p>
    </div>

    <div className="grid gap-3 sm:grid-cols-2">
      {OFFICIAL_RESOURCES.map((res) => (
        <a
          key={res.url}
          href={res.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 hover:border-blue-500 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-blue-500"
        >
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">{res.subject}</div>
            <div className="mt-0.5 font-display text-sm font-semibold text-zinc-900 group-hover:text-blue-600 dark:text-zinc-100 dark:group-hover:text-blue-400">
              {res.label}
            </div>
            <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{res.note}</div>
          </div>
          <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-400 group-hover:text-blue-600" />
        </a>
      ))}
    </div>

    {/* Quick CLI & VS Code Cheat Sheet */}
    <div className="grid gap-4 md:grid-cols-2">
      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-3 font-display text-sm font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
          Daily Windows CLI Commands
        </div>
        <div className="divide-y divide-zinc-100 text-xs dark:divide-zinc-800">
          {[
            ['npm create vite@latest my-app -- --template react', 'Create React JS app'],
            ['cd my-app && npm install', 'Enter folder & install packages'],
            ['npm run dev', 'Start local Vite dev server'],
            ['npm run build', 'Build production bundle in dist/'],
            ['code .', 'Open project in VS Code'],
          ].map(([cmd, desc]) => (
            <div key={cmd} className="flex flex-col gap-0.5 px-4 py-2.5">
              <code className="font-mono font-medium text-blue-600 dark:text-blue-400">{cmd}</code>
              <span className="text-zinc-600 dark:text-zinc-400">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="border-b border-zinc-200 px-4 py-3 font-display text-sm font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
          Essential VS Code Shortcuts
        </div>
        <div className="divide-y divide-zinc-100 text-xs dark:divide-zinc-800">
          {[
            ['Ctrl + P', 'Quickly open any file by name'],
            ['Ctrl + Shift + P', 'Open Command Palette'],
            ['Ctrl + `', 'Toggle integrated terminal'],
            ['Ctrl + Shift + X', 'Open Extensions Marketplace'],
            ['Alt + Shift + F', 'Format current document'],
          ].map(([key, desc]) => (
            <div key={key} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <kbd className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
                {key}
              </kbd>
              <span className="text-right text-zinc-600 dark:text-zinc-400">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
