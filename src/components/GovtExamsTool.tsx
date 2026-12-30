import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { GOVT_PORTALS_AND_EXAMS } from '../lib/data';
import { safeExternalUrl } from '../lib/supabase';
import { TabPillGlide } from './Interactions';

export const GovtExamsTool: React.FC<{
  onLogActivity: (opts: AutoTrackOptions, extra?: { silent?: boolean }) => void;
}> = ({ onLogActivity }) => {
  const [filter, setFilter] = useState<'all' | 'IDs & Jobs' | 'Govt Exams' | 'Free Learning'>('all');

  const items =
    filter === 'all'
      ? GOVT_PORTALS_AND_EXAMS
      : GOVT_PORTALS_AND_EXAMS.filter((g) => g.category === filter);

  return (
    <div className="space-y-4">
      <p className="text-xs eh-muted">
        Official Government of India portals for student digital IDs, scholarships, free learning, GATE, PSU &amp; engineering exams.
      </p>

      <TabPillGlide
        value={filter}
        onChange={setFilter}
        options={[
          { id: 'all', label: 'All' },
          { id: 'IDs & Jobs', label: 'IDs & Aid' },
          { id: 'Govt Exams', label: 'Exams & PSU' },
          { id: 'Free Learning', label: 'Learning' },
        ]}
      />

      <div className="space-y-2.5">
        {items.map((g) => (
          <a
            key={g.id}
            href={safeExternalUrl(g.url) || '#'}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              onLogActivity(
                {
                  category: g.category === 'Free Learning' ? 'study' : 'placement',
                  label: `Opened official portal: ${g.name}`,
                  detail: g.category,
                },
                { silent: true }
              )
            }
            className="flex items-start justify-between gap-3 p-4 rounded-2xl eh-surface-2 border eh-border hover:border-[var(--eh-accent)]/50 transition-colors"
          >
            <div className="min-w-0 space-y-0.5">
              <p className="text-[11px] eh-muted font-mono">
                {g.category} · {g.window}
              </p>
              <p className="text-sm font-semibold">{g.name}</p>
              <p className="text-xs eh-muted leading-relaxed">{g.who}</p>
            </div>
            <ExternalLink size={15} className="eh-muted shrink-0 mt-1" />
          </a>
        ))}
      </div>

      <p className="text-[11px] eh-muted">
        Always verify exact annual application dates and eligibility criteria directly on each official `.gov.in` / exam portal.
      </p>
    </div>
  );
};
