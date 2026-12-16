import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_SEGMENTS } from '../data/curriculum';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectSegment: (segmentId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectSegment,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_SEGMENTS;
    return ALL_SEGMENTS.filter(({ part, sectionTitle, segment }) => {
      const haystack = `${part.label} ${part.title} ${sectionTitle} ${segment.code} ${segment.title} ${segment.summary}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/50 px-4 pt-20 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any chapter, Vite method, hook, shortcut, or command..."
            aria-label="Search chapters and segments"
            className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump"
            className="rounded-md p-1 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[400px] overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/80">
          {matches.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-zinc-500">
              No matching chapters or segments found.
            </div>
          ) : (
            matches.map(({ part, sectionTitle, segment }) => (
              <button
                key={segment.id}
                type="button"
                onClick={() => {
                  onSelectSegment(segment.id);
                  onClose();
                }}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left hover:bg-zinc-50 transition-colors dark:hover:bg-zinc-800/60"
              >
                <div className="min-w-0">
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {part.label} · {sectionTitle} · <span className="font-mono">{segment.code}</span>
                  </div>
                  <div className="mt-0.5 truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {segment.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
