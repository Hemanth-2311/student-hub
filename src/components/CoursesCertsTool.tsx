import React, { useMemo, useState } from 'react';
import { Award, ExternalLink, Search } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import {
  COURSE_CATEGORIES,
  FREE_COURSES_AND_CERTS,
  type CertType,
  type CourseCategory,
} from '../lib/data';
import { safeExternalUrl } from '../lib/supabase';
import { TabPillGlide } from './Interactions';

export const CoursesCertsTool: React.FC<{
  onLogActivity: (opts: AutoTrackOptions, extra?: { silent?: boolean }) => void;
  onOpenAdviser?: () => void;
}> = ({ onLogActivity, onOpenAdviser }) => {
  const [certFilter, setCertFilter] = useState<'all' | 'cert' | 'badge' | 'course'>('all');
  const [category, setCategory] = useState<'All' | CourseCategory>('All');
  const [search, setSearch] = useState('');

  const q = search.trim().toLowerCase();

  const items = useMemo(() => {
    return FREE_COURSES_AND_CERTS.filter((c) => {
      if (certFilter === 'cert' && c.certType !== 'Free Certificate') return false;
      if (certFilter === 'badge' && c.certType !== 'Free Badge') return false;
      if (certFilter === 'course' && c.certType !== 'Free Course' && c.certType !== 'Financial Aid') return false;
      if (category !== 'All' && c.category !== category) return false;
      if (q) {
        const hay = `${c.title} ${c.platform} ${c.category} ${c.branch} ${c.note} ${c.certType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [certFilter, category, q]);

  const certLabelColor = (t: CertType) => {
    if (t === 'Free Certificate') return 'eh-accent-text';
    if (t === 'Free Badge') return 'text-sky-500';
    return 'eh-muted';
  };

  const freeCertCount = FREE_COURSES_AND_CERTS.filter((c) => c.certType === 'Free Certificate').length;
  const freeBadgeCount = FREE_COURSES_AND_CERTS.filter((c) => c.certType === 'Free Badge').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs eh-muted">
          {FREE_COURSES_AND_CERTS.length} curated free programs · {freeCertCount} free certificates · {freeBadgeCount} free badges
        </p>
        {onOpenAdviser && (
          <button
            type="button"
            onClick={onOpenAdviser}
            className="text-xs eh-accent-text hover:underline cursor-pointer text-left sm:text-right whitespace-nowrap"
          >
            Pick via Skill Adviser
          </button>
        )}
      </div>

      <TabPillGlide
        value={certFilter}
        onChange={setCertFilter}
        options={[
          { id: 'all', label: 'All' },
          { id: 'cert', label: 'Free Cert' },
          { id: 'badge', label: 'Free Badge' },
          { id: 'course', label: 'Free Course' },
        ]}
      />

      <div className="relative">
        <Search size={15} className="eh-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search CS50, Infosys, TCS iON, AI, SQL, CAD…"
          className="w-full min-h-[40px] rounded-xl eh-surface-2 pl-9 pr-3 text-sm outline-none focus:border-[var(--eh-accent)]"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto eh-no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => setCategory('All')}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
            category === 'All' ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
          }`}
        >
          All Categories
        </button>
        {COURSE_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              category === cat ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="p-6 rounded-2xl eh-surface-2 text-center text-sm eh-muted">
          No free courses match this filter.
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((c) => (
            <a
              key={c.id}
              href={safeExternalUrl(c.url) || '#'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                onLogActivity(
                  {
                    category: 'study',
                    label: `Opened course: ${c.title}`,
                    detail: `${c.platform} · ${c.certType}`,
                    matchKeywords: [c.category, c.title, 'course', 'cert'],
                  },
                  { silent: true }
                )
              }
              className="block p-4 rounded-2xl eh-surface-2 border eh-border hover:border-[var(--eh-accent)]/50 transition-colors space-y-1.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] eh-muted">
                    {c.platform} · {c.category} · {c.duration} · {c.branch}
                  </p>
                  <p className="text-sm font-semibold leading-snug">{c.title}</p>
                </div>
                <ExternalLink size={15} className="eh-muted shrink-0 mt-1" />
              </div>
              <p className="text-xs eh-muted leading-relaxed">{c.note}</p>
              <p className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${certLabelColor(c.certType)}`}>
                <Award size={12} />
                {c.certType} · {c.level}
              </p>
            </a>
          ))}
        </div>
      )}

      <p className="text-[11px] eh-muted">
        Always verify certificate rules on the official portal (e.g., Harvard CS50 grants free PDF certs directly via CS50’s portal; NPTEL exams have optional nominal fees with SC/ST waivers).
      </p>
    </div>
  );
};
