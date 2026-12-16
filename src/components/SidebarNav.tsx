import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronRight, X } from 'lucide-react';
import { CURRICULUM_PARTS } from '../data/curriculum';

interface SidebarNavProps {
  activeSegmentId: string;
  completedIds: Record<string, boolean>;
  onSelectSegment: (segmentId: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeSegmentId,
  completedIds,
  onSelectSegment,
  mobileOpen,
  onCloseMobile,
}) => {
  const [filter, setFilter] = useState<'all' | 'remaining' | 'done'>('all');
  const [openParts, setOpenParts] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    CURRICULUM_PARTS.forEach((p) => {
      initial[p.id] = true;
    });
    return initial;
  });

  // Ensure the active segment's parent part is always expanded
  useEffect(() => {
    for (const part of CURRICULUM_PARTS) {
      if (part.sections.some((sec) => sec.segments.some((seg) => seg.id === activeSegmentId))) {
        setOpenParts((prev) => ({ ...prev, [part.id]: true }));
        break;
      }
    }
  }, [activeSegmentId]);

  const togglePart = (partId: string) => {
    setOpenParts((prev) => ({ ...prev, [partId]: !prev[partId] }));
  };

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
        <span className="font-display text-xs font-semibold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          Chapters & Segments
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation drawer"
          className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100 lg:hidden dark:hover:bg-zinc-800"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Filter control */}
      <div className="border-b border-zinc-200 px-3 py-2.5 dark:border-zinc-800">
        <div className="grid grid-cols-3 gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-900">
          {(
            [
              ['all', 'All'],
              ['remaining', 'To Do'],
              ['done', 'Done'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-md py-1 text-xs font-medium transition-colors ${
                filter === key
                  ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-100'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Tree list */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-2">
        {CURRICULUM_PARTS.map((part) => {
          const isOpen = !!openParts[part.id];
          const filteredSections = part.sections
            .map((sec) => ({
              ...sec,
              segments: sec.segments.filter((seg) => {
                const isDone = !!completedIds[seg.id];
                if (filter === 'done') return isDone;
                if (filter === 'remaining') return !isDone;
                return true;
              }),
            }))
            .filter((sec) => sec.segments.length > 0);

          if (filteredSections.length === 0) return null;

          return (
            <div key={part.id} className="space-y-1">
              <button
                type="button"
                onClick={() => togglePart(part.id)}
                className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold text-zinc-900 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                <span className="truncate">
                  <span className="text-blue-600 dark:text-blue-400">{part.label}</span>
                  {' · '}
                  {part.title}
                </span>
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                )}
              </button>

              {isOpen && (
                <div className="space-y-2 pl-2">
                  {filteredSections.map((section) => (
                    <div key={section.id} className="space-y-0.5">
                      <div className="px-2.5 pt-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                        {section.number}. {section.title}
                      </div>
                      {section.segments.map((seg) => {
                        const isActive = seg.id === activeSegmentId;
                        const isDone = !!completedIds[seg.id];
                        return (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => {
                              onSelectSegment(seg.id);
                              onCloseMobile();
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                              isActive
                                ? 'bg-blue-600 text-white font-medium'
                                : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900'
                            }`}
                          >
                            <span className="truncate">
                              <span
                                className={`mr-1.5 font-mono text-[11px] ${
                                  isActive ? 'text-blue-100' : 'text-zinc-400'
                                }`}
                              >
                                {seg.code}
                              </span>
                              {seg.title}
                            </span>
                            {isDone && (
                              <Check
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  isActive ? 'text-white' : 'text-emerald-600 dark:text-emerald-400'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-80 shrink-0 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="sticky top-[61px] h-[calc(100vh-61px)]">{navContent}</div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-zinc-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white shadow-xl dark:bg-zinc-950">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
