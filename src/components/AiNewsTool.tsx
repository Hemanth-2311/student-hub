import React, { useState } from 'react';
import { Check, ExternalLink, Search } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { DAILY_AI_NEWS, type AiNewsCategory } from '../lib/data';
import { safeExternalUrl } from '../lib/supabase';
import type { AppState } from '../types';
import { LiquidHeartButton, TabPillGlide } from './Interactions';

type FilterKey = 'All' | AiNewsCategory | 'Saved';

const CATEGORIES: FilterKey[] = ['All', 'Models & LLMs', 'Dev Tools', 'Agents & APIs', 'India AI & Jobs', 'Saved'];

export const AiNewsTool: React.FC<{
  state: AppState;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onLogActivity: (opts: AutoTrackOptions) => void;
}> = ({ state, onUpdate, onLogActivity }) => {
  const [filter, setFilter] = useState<FilterKey>('All');
  const [search, setSearch] = useState('');

  const q = search.trim().toLowerCase();
  const visible = DAILY_AI_NEWS.filter((item) => {
    if (filter === 'Saved' && !state.savedNews.includes(item.id)) return false;
    if (filter !== 'All' && filter !== 'Saved' && item.category !== filter) return false;
    if (q && !`${item.title} ${item.summary} ${item.source} ${item.whyItMatters}`.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  const toggleSave = (id: string) => {
    onUpdate((prev) => ({
      ...prev,
      savedNews: prev.savedNews.includes(id)
        ? prev.savedNews.filter((x) => x !== id)
        : [...prev.savedNews, id],
    }));
  };

  const markRead = (item: (typeof DAILY_AI_NEWS)[number]) => {
    if (state.readNews.includes(item.id)) return;
    onUpdate((prev) => ({
      ...prev,
      readNews: [...prev.readNews, item.id],
    }));
    onLogActivity({
      category: 'study',
      label: `Read AI news: ${item.title}`,
      detail: item.source,
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs eh-muted">
          Curated AI &amp; AI development updates with direct official blog links. Read: {state.readNews.length}/{DAILY_AI_NEWS.length}
        </p>
        <div className="flex items-center gap-2 eh-surface-2 rounded-xl px-3 min-h-[38px] sm:w-56">
          <Search size={14} className="eh-muted shrink-0" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter AI news…"
            className="w-full bg-transparent text-xs outline-none"
          />
        </div>
      </div>

      <div className="overflow-x-auto eh-no-scrollbar">
        <TabPillGlide
          value={filter}
          onChange={setFilter}
          className="min-w-[560px]"
          options={CATEGORIES.map((c) => ({
            id: c,
            label: c === 'Saved' ? `Saved (${state.savedNews.length})` : c === 'Models & LLMs' ? 'Models' : c === 'India AI & Jobs' ? 'India AI' : c === 'Agents & APIs' ? 'Agents' : c,
          }))}
        />
      </div>

      {visible.length === 0 ? (
        <div className="p-8 rounded-2xl eh-surface-2 text-center text-sm eh-muted">
          No AI news matches this filter yet.
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((item) => {
            const saved = state.savedNews.includes(item.id);
            const isRead = state.readNews.includes(item.id);
            const href = safeExternalUrl(item.url) || '#';

            return (
              <article
                key={item.id}
                className="p-4 rounded-2xl eh-surface-2 space-y-2.5 border eh-border"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] eh-muted font-mono tabular-nums">
                      {item.date} · {item.category} · {item.source}
                      {isRead ? ' · Read' : ''}
                    </p>
                    <h3 className="text-sm sm:text-base font-semibold leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <LiquidHeartButton
                    saved={saved}
                    onToggle={() => toggleSave(item.id)}
                    label={item.title}
                  />
                </div>

                <p className="text-xs sm:text-sm eh-muted leading-relaxed">{item.summary}</p>
                <p className="text-xs leading-relaxed">
                  <span className="eh-accent-text font-medium">Why it matters:</span>{' '}
                  {item.whyItMatters}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t eh-border">
                  <button
                    type="button"
                    onClick={() => markRead(item)}
                    className={`inline-flex items-center gap-1.5 text-xs cursor-pointer ${
                      isRead ? 'eh-accent-text font-medium' : 'eh-muted hover:text-[var(--eh-text)]'
                    }`}
                  >
                    <Check size={13} />
                    {isRead ? 'Read' : 'Mark read'}
                  </button>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => markRead(item)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold eh-accent-text hover:underline"
                  >
                    Read source <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
