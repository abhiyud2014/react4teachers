import React from 'react';
import { Menu, Search } from 'lucide-react';

export type AppView = 'curriculum' | 'six-week' | 'projects' | 'resources';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  onOpenLessonOne: () => void;
  onOpenCommandPalette: () => void;
  onToggleMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onSelectView,
  onOpenLessonOne,
  onOpenCommandPalette,
  onToggleMobileMenu,
}) => {
  const navItems: { id: AppView; label: string }[] = [
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'six-week', label: '6-Week Plan' },
    { id: 'projects', label: 'Projects' },
    { id: 'resources', label: 'Resources' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/95">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Toggle chapter navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 lg:hidden dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onSelectView('curriculum')}
            className="font-display text-lg font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 dark:text-zinc-100"
          >
            React + Vite Studio
          </button>
        </div>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors ${
                activeView === item.id
                  ? 'text-zinc-950 underline underline-offset-8 decoration-2 decoration-blue-600 dark:text-zinc-50 dark:decoration-blue-500'
                  : 'hover:text-zinc-950 dark:hover:text-zinc-100'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenLessonOne}
            className="whitespace-nowrap shrink-0 pb-0.5 hover:text-zinc-950 transition-colors dark:hover:text-zinc-100"
          >
            Lesson 1
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-zinc-800 whitespace-nowrap shrink-0 transition-colors dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <Search className="h-3.5 w-3.5" />
            <span>Jump</span>
            <kbd className="hidden sm:inline font-mono text-[10px] opacity-75">Ctrl K</kbd>
          </button>
        </div>
      </div>
    </header>
  );
};
