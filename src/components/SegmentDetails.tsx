import React from 'react';
import { AlertTriangle, Info, Lightbulb } from 'lucide-react';
import { Segment } from '../types/curriculum';

interface SegmentDetailsProps {
  segment: Segment;
}

export const SegmentDetails: React.FC<SegmentDetailsProps> = ({ segment }) => {
  return (
    <div className="space-y-6">
      {/* Explanation prose */}
      <div className="space-y-3 text-[15px] leading-relaxed text-zinc-700 dark:text-zinc-300">
        {segment.explanation.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {/* Bullet points if any */}
      {segment.bullets && segment.bullets.length > 0 && (
        <ul className="space-y-2 rounded-xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          {segment.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Callout without thick left accent bar */}
      {segment.callout && (
        <div
          className={`rounded-xl border p-4 text-sm ${
            segment.callout.tone === 'warning'
              ? 'border-amber-200 bg-amber-50/70 text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100'
              : 'border-zinc-200 bg-white text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200'
          }`}
        >
          <div className="flex items-center gap-2 font-display text-sm font-semibold">
            {segment.callout.tone === 'warning' ? (
              <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            ) : segment.callout.tone === 'tip' ? (
              <Lightbulb className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            ) : (
              <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            )}
            <span>{segment.callout.title}</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed opacity-90">{segment.callout.body}</p>
        </div>
      )}

      {/* Reference table */}
      {segment.table && (
        <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          {segment.table.title && (
            <div className="border-b border-zinc-200 px-4 py-3 font-display text-sm font-semibold text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
              {segment.table.title}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-zinc-50 text-xs font-semibold text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                <tr>
                  {segment.table.headers.map((h) => (
                    <th key={h} className="px-4 py-2.5 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm dark:divide-zinc-800">
                {segment.table.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-zinc-50/70 dark:hover:bg-zinc-800/40">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-2.5 ${
                          cIdx === 0
                            ? 'font-mono text-xs font-medium text-zinc-900 dark:text-zinc-100'
                            : 'text-zinc-600 dark:text-zinc-300'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
