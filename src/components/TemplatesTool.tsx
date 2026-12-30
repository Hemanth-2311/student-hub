import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { STUDENT_TEMPLATES, YEAR_META } from '../lib/data';
import type { AppState } from '../types';
import { TabPillGlide } from './Interactions';

export const TemplatesTool: React.FC<{
  state: AppState;
  onLogActivity: (opts: AutoTrackOptions, extra?: { silent?: boolean }) => void;
  onToast: (msg: string) => void;
}> = ({ state, onLogActivity, onToast }) => {
  const [filter, setFilter] = useState<'all' | 'Placements' | 'College Letters' | 'Projects & Interviews'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [company, setCompany] = useState('[Company Name]');
  const [role, setRole] = useState('Software Intern');
  const [recipient, setRecipient] = useState('Hiring Team');

  const fill = (raw: string) =>
    raw
      .replaceAll('{{NAME}}', state.name || '[Your Name]')
      .replaceAll('{{YEAR}}', YEAR_META[state.year].label)
      .replaceAll('{{BRANCH}}', state.branch)
      .replaceAll('{{COMPANY}}', company || '[Company Name]')
      .replaceAll('{{ROLE}}', role || '[Role]')
      .replaceAll('{{RECIPIENT}}', recipient || 'Hiring Team');

  const items =
    filter === 'all' ? STUDENT_TEMPLATES : STUDENT_TEMPLATES.filter((t) => t.category === filter);

  const copyText = async (id: string, title: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      onToast(`Copied: ${title}`);
      onLogActivity(
        {
          category: 'prep',
          label: `Copied template: ${title}`,
          detail: 'Ready to send',
        },
        { silent: true }
      );
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1800);
    } catch {
      onToast('Could not copy automatically — select text manually');
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-xs eh-muted">
        Ready-to-use cold emails, referral DMs, college letters, intro scripts &amp; README skeletons — auto-filled with your name, year &amp; branch.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Target company"
          className="min-h-[38px] rounded-xl eh-surface-2 px-3 text-xs outline-none focus:border-[var(--eh-accent)]"
        />
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="Target role"
          className="min-h-[38px] rounded-xl eh-surface-2 px-3 text-xs outline-none focus:border-[var(--eh-accent)]"
        />
        <input
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="Recipient name"
          className="min-h-[38px] rounded-xl eh-surface-2 px-3 text-xs outline-none focus:border-[var(--eh-accent)]"
        />
      </div>

      <TabPillGlide
        value={filter}
        onChange={setFilter}
        options={[
          { id: 'all', label: 'All' },
          { id: 'Placements', label: 'Placements' },
          { id: 'College Letters', label: 'Letters' },
          { id: 'Projects & Interviews', label: 'Prep' },
        ]}
      />

      <div className="space-y-3">
        {items.map((tpl) => {
          const filled = fill(tpl.body);
          const copied = copiedId === tpl.id;
          return (
            <div key={tpl.id} className="p-4 rounded-2xl eh-surface-2 border eh-border space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] eh-muted">{tpl.category} · {tpl.useCase}</p>
                  <h3 className="text-sm font-semibold">{tpl.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(tpl.id, tpl.title, filled)}
                  className="shrink-0 min-h-[34px] px-3 rounded-lg eh-accent-bg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check size={13} /> : <Copy size={13} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="whitespace-pre-wrap font-sans text-xs eh-muted bg-[var(--eh-surface)] border eh-border rounded-xl p-3 leading-relaxed">
                {filled}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
};
