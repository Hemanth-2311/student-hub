import React, { useState } from 'react';
import { ExternalLink, Mail, Plus, Target, Trash2 } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { COMPANY_ADVISER, JOB_PORTALS, todayISO, uid, YEAR_META } from '../lib/data';
import { safeExternalUrl } from '../lib/supabase';
import type { AppState, JobStatus } from '../types';
import { LiquidHeartButton, ProgressActionButton, TabPillGlide, VelocityTiltCard } from './Interactions';

const STATUSES: JobStatus[] = ['Saved', 'Applied', 'Interview', 'Offer'];

function matchCompanyAdviserId(companyName: string): string | undefined {
  const lower = companyName.toLowerCase();
  const match = COMPANY_ADVISER.find((c) =>
    c.name
      .toLowerCase()
      .split(/[\s/]+/)
      .some((token) => token.length >= 3 && lower.includes(token))
  );
  return match?.id;
}

export const JobsTab: React.FC<{
  state: AppState;
  query: string;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onOpenCompanyAdviser: (companyId?: string) => void;
  onLogActivity: (opts: AutoTrackOptions) => void;
  onToast: (msg: string) => void;
}> = ({ state, query, onUpdate, onOpenCompanyAdviser, onLogActivity, onToast }) => {
  const [filter, setFilter] = useState<'All' | JobStatus>('All');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [link, setLink] = useState('');

  // Cover note helper (NOT auto-sending)
  const [helperRole, setHelperRole] = useState('');
  const [helperEmail, setHelperEmail] = useState('');
  const [helperNote, setHelperNote] = useState('');

  const addJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    const validLink = safeExternalUrl(link) || '';
    const savedCompany = company.trim().slice(0, 60);
    const savedRole = role.trim().slice(0, 70);
    onUpdate((prev) => ({
      ...prev,
      jobs: [
        {
          id: uid('job'),
          company: savedCompany,
          role: savedRole,
          link: validLink,
          status: 'Saved',
          notes: '',
          saved: true,
          updatedAt: todayISO(),
        },
        ...prev.jobs,
      ],
    }));
    setCompany('');
    setRole('');
    setLink('');
    onLogActivity({
      category: 'placement',
      label: `Tracked role: ${savedRole}`,
      detail: savedCompany,
    });
  };

  const generateDraft = () => {
    const target = helperRole.trim() || 'Engineering Intern';
    const studentName = state.name || 'BTech Student';
    const skillsLine = state.resume.skills ? state.resume.skills.split(',').slice(0, 5).join(', ') : state.branch;
    const draft = [
      `Hi Hiring Team,`,
      ``,
      `I am ${studentName}, a ${YEAR_META[state.year].label} ${state.branch} student applying for the ${target} opportunity.`,
      `I have hands-on experience with ${skillsLine} and have built practical projects listed in my resume.`,
      ``,
      `I would appreciate the chance to contribute and learn with your team. Happy to share my GitHub and resume PDF.`,
      ``,
      `Best regards,`,
      `${studentName}`,
      state.resume.phone || '',
    ]
      .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
      .join('\n');
    setHelperNote(draft);
    onLogActivity({
      category: 'placement',
      label: `Drafted cover note: ${target}`,
      detail: 'Manual email draft',
      matchKeywords: [target, 'cover', 'apply'],
    });
  };

  const openMailDraft = () => {
    const subject = encodeURIComponent(`Application: ${helperRole.trim() || 'Engineering Role'} — ${state.name || 'Student'}`);
    const body = encodeURIComponent(helperNote);
    const to = encodeURIComponent(helperEmail.trim());
    const a = document.createElement('a');
    a.href = `mailto:${to}?subject=${subject}&body=${body}`;
    a.click();
    onToast('Opened email draft — review and hit send');
  };

  const q = query.trim().toLowerCase();
  const visible = state.jobs.filter((j) => {
    if (filter !== 'All' && j.status !== filter) return false;
    if (q && !`${j.company} ${j.role} ${j.status}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Jobs &amp; Internships</h1>
        <p className="text-sm eh-muted">Track every application, open matching company skill checklists, and draft manual cover emails.</p>
      </div>

      {/* Add job + Application helper */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <VelocityTiltCard className="p-5 space-y-3">
          <h2 className="text-base font-semibold">Add Application</h2>
          <form onSubmit={addJob} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
                maxLength={60}
                className="min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
              />
              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Role (e.g. Frontend Intern)"
                maxLength={70}
                className="min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
              />
            </div>
            <div className="flex gap-2">
              <input
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https:// job link (optional)"
                className="flex-1 min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
              />
              <button
                type="submit"
                className="min-h-[40px] px-4 rounded-xl eh-accent-bg text-sm font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus size={16} /> Track
              </button>
            </div>
          </form>
        </VelocityTiltCard>

        <VelocityTiltCard className="p-5 space-y-3">
          <h2 className="text-base font-semibold">Cover Note Helper (Manual Send)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              value={helperRole}
              onChange={(e) => setHelperRole(e.target.value)}
              placeholder="Role or job link"
              className="min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
            />
            <input
              type="email"
              value={helperEmail}
              onChange={(e) => setHelperEmail(e.target.value)}
              placeholder="Recruiter email (optional)"
              className="min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <ProgressActionButton
              label="Write Cover Note"
              workingLabel="Drafting…"
              doneLabel="Ready"
              onAction={generateDraft}
            />
            {helperNote && (
              <button
                type="button"
                onClick={openMailDraft}
                className="min-h-[42px] px-4 rounded-xl eh-surface-2 text-sm font-medium flex items-center gap-2 hover:border-[var(--eh-accent)] cursor-pointer"
              >
                <Mail size={15} className="eh-accent-text" /> Open Email Draft
              </button>
            )}
          </div>
          {helperNote && (
            <textarea
              rows={5}
              value={helperNote}
              onChange={(e) => setHelperNote(e.target.value)}
              className="w-full rounded-xl eh-surface-2 p-3 text-xs leading-relaxed outline-none"
            />
          )}
        </VelocityTiltCard>
      </div>

      {/* Tracker */}
      <div className="space-y-3">
        <TabPillGlide
          value={filter}
          onChange={setFilter}
          options={[
            { id: 'All', label: 'All' },
            ...STATUSES.map((s) => ({ id: s, label: s })),
          ]}
        />

        {visible.length === 0 ? (
          <div className="eh-surface rounded-2xl p-8 text-center text-sm eh-muted">
            No applications in this stage yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {visible.map((j) => {
              const href = safeExternalUrl(j.link);
              const matchedCoId = matchCompanyAdviserId(j.company);
              return (
                <VelocityTiltCard key={j.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-base font-semibold truncate">{j.role}</p>
                      <p className="text-xs eh-muted">
                        {j.company} · Updated {j.updatedAt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <LiquidHeartButton
                        saved={j.saved}
                        label={j.role}
                        onToggle={() =>
                          onUpdate((p) => ({
                            ...p,
                            jobs: p.jobs.map((x) => (x.id === j.id ? { ...x, saved: !x.saved } : x)),
                          }))
                        }
                      />
                      <button
                        type="button"
                        aria-label="Delete application"
                        onClick={() => onUpdate((p) => ({ ...p, jobs: p.jobs.filter((x) => x.id !== j.id) }))}
                        className="eh-muted hover:text-red-500 p-2 cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t eh-border">
                    <select
                      value={j.status}
                      aria-label="Application status"
                      onChange={(e) => {
                        const next = e.target.value as JobStatus;
                        onUpdate((p) => ({
                          ...p,
                          jobs: p.jobs.map((x) =>
                            x.id === j.id ? { ...x, status: next, updatedAt: todayISO() } : x
                          ),
                        }));
                        if (next !== 'Saved') {
                          onLogActivity({
                            category: 'placement',
                            label: `${next}: ${j.role}`,
                            detail: j.company,
                            matchKeywords: [j.company, j.role, 'apply', 'application'],
                          });
                        }
                      }}
                      className="min-h-[34px] rounded-lg eh-surface-2 px-2.5 text-xs font-medium outline-none"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenCompanyAdviser(matchedCoId)}
                        className="inline-flex items-center gap-1 text-xs eh-muted hover:text-[var(--eh-accent)] cursor-pointer"
                      >
                        <Target size={12} /> Skill prep
                      </button>
                      {href && (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs eh-accent-text hover:underline"
                        >
                          Open link <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </VelocityTiltCard>
              );
            })}
          </div>
        )}
      </div>

      {/* External Portals (linked only, never copied) */}
      <section className="space-y-3 pt-2">
        <h2 className="text-base font-semibold">Official Job &amp; Internship Portals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {JOB_PORTALS.map((portal) => (
            <a
              key={portal.name}
              href={safeExternalUrl(portal.url) || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="eh-surface rounded-2xl p-4 flex items-start justify-between gap-3 hover:border-[var(--eh-accent)]/50 transition-colors"
            >
              <div>
                <p className="text-sm font-semibold">{portal.name}</p>
                <p className="text-xs eh-muted mt-0.5">{portal.desc}</p>
              </div>
              <ExternalLink size={15} className="eh-muted shrink-0 mt-0.5" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
