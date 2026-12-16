import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Moon,
  Sun,
} from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { InteractiveStage } from './components/InteractiveStage';
import { ProjectsView, ResourcesView, SixWeekView } from './components/SecondaryViews';
import { SegmentDetails } from './components/SegmentDetails';
import { SidebarNav } from './components/SidebarNav';
import { AppView, TopBar } from './components/TopBar';
import { ALL_SEGMENTS, CURRICULUM_PARTS } from './data/curriculum';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('curriculum');
  const [activeSegmentId, setActiveSegmentId] = useState<string>(() => {
    try {
      return localStorage.getItem('react-guide-active-seg') || ALL_SEGMENTS[0].segment.id;
    } catch {
      return ALL_SEGMENTS[0].segment.id;
    }
  });
  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('react-guide-completed');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('react-guide-theme');
      if (saved) return saved === 'dark';
      return false;
    } catch {
      return false;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('react-guide-theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Persist active segment
  useEffect(() => {
    try {
      localStorage.setItem('react-guide-active-seg', activeSegmentId);
    } catch {
      // ignore storage errors
    }
  }, [activeSegmentId]);

  const currentIdx = useMemo(() => {
    const idx = ALL_SEGMENTS.findIndex((item) => item.segment.id === activeSegmentId);
    return idx === -1 ? 0 : idx;
  }, [activeSegmentId]);

  const currentItem = ALL_SEGMENTS[currentIdx];
  const prevItem = currentIdx > 0 ? ALL_SEGMENTS[currentIdx - 1] : null;
  const nextItem = currentIdx < ALL_SEGMENTS.length - 1 ? ALL_SEGMENTS[currentIdx + 1] : null;

  const currentSection = useMemo(() => {
    return currentItem.part.sections.find((s) => s.id === currentItem.sectionId);
  }, [currentItem]);

  const completedCount = useMemo(
    () => ALL_SEGMENTS.filter((item) => completedIds[item.segment.id]).length,
    [completedIds]
  );

  // Keyboard shortcuts: Ctrl/Cmd+K, Left/Right arrows outside inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
        return;
      }
      if (paletteOpen) {
        if (e.key === 'Escape') setPaletteOpen(false);
        return;
      }
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (activeView === 'curriculum') {
        if (e.key === 'ArrowRight' && nextItem) {
          setActiveSegmentId(nextItem.segment.id);
        } else if (e.key === 'ArrowLeft' && prevItem) {
          setActiveSegmentId(prevItem.segment.id);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paletteOpen, activeView, nextItem, prevItem]);

  const selectSegment = (segId: string) => {
    setActiveSegmentId(segId);
    setActiveView('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToPart = (partId: string) => {
    const part = CURRICULUM_PARTS.find((p) => p.id === partId);
    const firstSeg = part?.sections[0]?.segments[0];
    if (firstSeg) {
      selectSegment(firstSeg.id);
    }
  };

  const toggleCompleted = (segId: string) => {
    setCompletedIds((prev) => {
      const next = { ...prev, [segId]: !prev[segId] };
      try {
        localStorage.setItem('react-guide-completed', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const isCurrentDone = !!completedIds[currentItem.segment.id];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <TopBar
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenLessonOne={() => selectSegment('seg-27-1')}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      {activeView === 'six-week' && <SixWeekView onJumpToPart={jumpToPart} />}
      {activeView === 'projects' && <ProjectsView onJumpToPart={jumpToPart} />}
      {activeView === 'resources' && <ResourcesView />}

      {activeView === 'curriculum' && (
        <div className="mx-auto flex max-w-[1440px]">
          <SidebarNav
            activeSegmentId={currentItem.segment.id}
            completedIds={completedIds}
            onSelectSegment={selectSegment}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main className="min-w-0 flex-1">
            {/* Workspace Toolbar: Breadcrumbs, Progress, & Theme Toggle */}
            <div className="border-b border-zinc-200 bg-white px-4 py-2.5 sm:px-8 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Part & Section selector breadcrumbs */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <select
                    aria-label="Select Part"
                    value={currentItem.part.id}
                    onChange={(e) => jumpToPart(e.target.value)}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {CURRICULUM_PARTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}: {p.title}
                      </option>
                    ))}
                  </select>
                  <span aria-hidden="true">/</span>
                  <select
                    aria-label="Select Section"
                    value={currentItem.sectionId}
                    onChange={(e) => {
                      const sec = currentItem.part.sections.find((s) => s.id === e.target.value);
                      if (sec?.segments[0]) selectSegment(sec.segments[0].id);
                    }}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    {currentItem.part.sections.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.number}. {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                    {completedCount}/{ALL_SEGMENTS.length} completed
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsDark((d) => !d)}
                    aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                    <span>{isDark ? 'Light' : 'Dark'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Active Segment Content */}
            <div className="mx-auto max-w-5xl space-y-8 px-4 py-7 sm:px-8">
              {/* Segment Header & Intra-Section Segment Switcher */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="text-xs text-zinc-500 dark:text-zinc-400">
                      <span>{currentItem.part.label}</span>
                      <span aria-hidden="true"> · </span>
                      <span>Section {currentSection?.number}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono">{currentItem.segment.code}</span>
                    </div>
                    <h1 className="font-display text-2xl font-bold tracking-tight text-zinc-900 text-balance sm:text-3xl dark:text-zinc-100">
                      {currentItem.segment.title}
                    </h1>
                    <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {currentItem.segment.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleCompleted(currentItem.segment.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isCurrentDone
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {isCurrentDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Check className="h-3.5 w-3.5" />
                    )}
                    <span>{isCurrentDone ? 'Completed' : 'Mark Complete'}</span>
                  </button>
                </div>

                {/* Intra-section segment tabs when section has multiple segments */}
                {currentSection && currentSection.segments.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                    {currentSection.segments.map((seg) => {
                      const active = seg.id === currentItem.segment.id;
                      return (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => selectSegment(seg.id)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                            active
                              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                              : 'border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                          }`}
                        >
                          <span className="mr-1.5 font-mono opacity-75">{seg.code}</span>
                          {seg.title}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Interactive Typing & Live Result Stage */}
              <InteractiveStage segment={currentItem.segment} onJumpToPart={jumpToPart} />

              {/* Explanations, Notes & Reference Tables */}
              <SegmentDetails segment={currentItem.segment} />

              {/* Bottom Prev / Next Chapter Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                {prevItem ? (
                  <button
                    type="button"
                    onClick={() => selectSegment(prevItem.segment.id)}
                    className="group flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-left hover:border-blue-500 transition-colors dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <ArrowLeft className="h-4 w-4 text-zinc-400 group-hover:text-blue-600" />
                    <div>
                      <div className="text-[11px] text-zinc-500">Previous</div>
                      <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {prevItem.segment.code} · {prevItem.segment.title}
                      </div>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextItem ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isCurrentDone) toggleCompleted(currentItem.segment.id);
                      selectSegment(nextItem.segment.id);
                    }}
                    className="group flex items-center gap-3 rounded-xl bg-blue-600 px-4 py-3 text-right text-white hover:bg-blue-700 transition-colors"
                  >
                    <div>
                      <div className="text-[11px] text-blue-100">Next Segment</div>
                      <div className="text-xs font-semibold">
                        {nextItem.segment.code} · {nextItem.segment.title}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-100" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveView('projects')}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <span>Explore Capstone Projects</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </main>
        </div>
      )}

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectSegment={selectSegment}
      />
    </div>
  );
}
