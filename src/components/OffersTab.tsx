import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { daysLeft, OFFERS_LIST } from '../lib/data';
import { safeExternalUrl } from '../lib/supabase';
import type { AppState } from '../types';
import { LiquidHeartButton, TabPillGlide, VelocityTiltCard } from './Interactions';

export const OffersTab: React.FC<{
  state: AppState;
  query: string;
  onToggleSave: (offerId: string) => void;
}> = ({ state, query, onToggleSave }) => {
  const [filter, setFilter] = useState<'all' | 'saved' | 'active'>('all');
  const q = query.trim().toLowerCase();

  const items = OFFERS_LIST.filter((o) => {
    const expired = daysLeft(o.validTill) < 0;
    if (filter === 'saved' && !state.savedOffers.includes(o.id)) return false;
    if (filter === 'active' && expired) return false;
    if (q && !`${o.title} ${o.provider} ${o.perk} ${o.category}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Student Offers</h1>
        <p className="text-sm eh-muted">Every deal shows its valid-till date. Expired promos automatically grey out.</p>
      </div>

      <TabPillGlide
        value={filter}
        onChange={setFilter}
        className="max-w-sm"
        options={[
          { id: 'all', label: 'All Deals' },
          { id: 'active', label: 'Active' },
          { id: 'saved', label: `Saved (${state.savedOffers.length})` },
        ]}
      />

      {items.length === 0 ? (
        <div className="eh-surface rounded-2xl p-8 text-center text-sm eh-muted">
          No offers match this filter yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {items.map((o) => {
            const dl = daysLeft(o.validTill);
            const expired = dl < 0;
            const saved = state.savedOffers.includes(o.id);
            const href = safeExternalUrl(o.link) || '#';

            return (
              <VelocityTiltCard
                key={o.id}
                className={`p-5 flex flex-col justify-between gap-4 ${expired ? 'opacity-50 grayscale' : ''}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1">
                    <p className="text-xs eh-muted">
                      {o.provider} · {o.category}
                    </p>
                    <h2 className="text-base font-semibold leading-snug">{o.title}</h2>
                    <p className="text-sm eh-muted leading-relaxed">{o.perk}</p>
                  </div>
                  <LiquidHeartButton
                    saved={saved}
                    onToggle={() => onToggleSave(o.id)}
                    label={o.title}
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t eh-border gap-3">
                  <span className={`text-xs font-mono tabular-nums ${expired ? 'text-red-500' : 'eh-muted'}`}>
                    {expired ? `Expired · ${o.validTill}` : `Valid till ${o.validTill}`}
                  </span>
                  {expired ? (
                    <span className="text-xs eh-muted">Closed</span>
                  ) : (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold eh-accent-text hover:underline whitespace-nowrap"
                    >
                      Claim <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </VelocityTiltCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
