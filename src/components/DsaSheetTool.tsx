import React, { useMemo, useState } from 'react';
import { CheckSquare, ExternalLink, RotateCcw, Square } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { DSA_PROBLEMS, DSA_TOPICS, type DsaDifficulty, type DsaTopic } from '../lib/prepContent';
import { safeExternalUrl } from '../lib/safeUrl';
import type { AppState } from '../types';

export const DsaSheetTool: React.FC<{
  state: AppState;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onLogActivity: (opts: AutoTrackOptions) => void;
}> = ({ state, onUpdate, onLogActivity }) => {
  const [topic, setTopic] = useState<'All' | DsaTopic>('All');
  const [diff, setDiff] = useState<'All' | DsaDifficulty>('All');
  const [search, setSearch] = useState('');

  const solvedSet = useMemo(() => new Set(state.solvedDsaIds), [state.solvedDsaIds]);
  const totalSolved = DSA_PROBLEMS.filter((p) => solvedSet.has(p.id)).length;
  const pct = Math.round((totalSolved / DSA_PROBLEMS.length) * 100);

  const q = search.trim().toLowerCase();
  const rows = DSA_PROBLEMS.filter((p) => {
    if (topic !== 'All' && p.topic !== topic) return false;
    if (diff !== 'All' && p.difficulty !== diff) return false;
    if (q && !`${p.title} ${p.topic} ${p.pattern}`.toLowerCase().includes(q)) return false;
    return true;
  });

  const toggleSolved = (id: string, title: string, pTopic: string) => {
    const turningSolved = !solvedSet.has(id);
    onUpdate((prev) => ({
      ...prev,
      solvedDsaIds: turningSolved
        ? Array.from(new Set([...prev.solvedDsaIds, id]))
        : prev.solvedDsaIds.filter((x) => x !== id),
    }));
    if (turningSolved) {
      onLogActivity({
        category: 'prep',
        label: `Solved DSA: ${title}`,
        detail: pTopic,
        matchKeywords: ['dsa', 'coding', 'leetcode', pTopic],
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-2xl eh-surface-2 space-y-2.5">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs eh-muted">Curated Placement DSA Sheet</p>
            <p className="text-2xl font-bold font-display tabular-nums eh-accent-text">
              {totalSolved} / {DSA_PROBLEMS.length} <span className="text-sm font-normal eh-muted">({pct}%)</span>
            </p>
          </div>
          {totalSolved > 0 && (
            <button
              type="button"
              onClick={() => onUpdate((p) => ({ ...p, solvedDsaIds: [] }))}
              className="min-h-[34px] px-3 rounded-xl eh-surface border eh-border text-xs eh-muted hover:text-[var(--eh-text)] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw size={13} /> Reset
            </button>
          )}
        </div>
        <div className="h-2 rounded-full eh-surface overflow-hidden">
          <div
            className="h-full eh-accent-bg rounded-full transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_140px] gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search problem or pattern (e.g. DP, HashMap, SQL)…"
          className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
        />
        <select
          value={diff}
          onChange={(e) => setDiff(e.target.value as 'All' | DsaDifficulty)}
          aria-label="Filter by difficulty"
          className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-xs outline-none"
        >
          <option value="All">All Levels</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      <div className="flex gap-2 overflow-x-auto eh-no-scrollbar pb-1">
        {(['All', ...DSA_TOPICS] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              topic === t ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="p-6 rounded-2xl eh-surface-2 text-center text-sm eh-muted">
          No DSA problems match your filters.
        </div>
      ) : (
        <div className="divide-y eh-border rounded-2xl eh-surface-2 overflow-hidden">
          {rows.map((p) => {
            const done = solvedSet.has(p.id);
            return (
              <div key={p.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <button
                  type="button"
                  onClick={() => toggleSolved(p.id, p.title, p.topic)}
                  className="flex items-start gap-3 text-left min-w-0 cursor-pointer flex-1"
                >
                  {done ? (
                    <CheckSquare size={18} className="eh-accent-text shrink-0 mt-0.5" />
                  ) : (
                    <Square size={18} className="eh-muted shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <p className={`text-sm font-medium ${done ? 'line-through eh-muted' : ''}`}>
                      {p.title}
                    </p>
                    <p className="text-[11px] eh-muted mt-0.5">
                      {p.topic} · {p.difficulty} · {p.pattern}
                    </p>
                  </div>
                </button>
                <a
                  href={safeExternalUrl(p.url) || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[34px] px-3 rounded-lg eh-surface border eh-border hover:border-[var(--eh-accent)]/50 text-xs font-medium inline-flex items-center gap-1.5 shrink-0"
                >
                  Solve <ExternalLink size={12} />
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
