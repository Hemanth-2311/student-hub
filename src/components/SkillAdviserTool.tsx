import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckSquare, ExternalLink, Square } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { COMPANY_ADVISER, getResourcesForSubject, ROLE_ADVISER } from '../lib/data';
import { safeExternalUrl } from '../lib/supabase';
import type { AppState } from '../types';
import { MagneticButton, TabPillGlide } from './Interactions';

export const SkillAdviserTool: React.FC<{
  state: AppState;
  initialMode?: 'role' | 'company';
  initialId?: string;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onLogActivity: (opts: AutoTrackOptions, extra?: { silent?: boolean }) => void;
  onOpenQuiz: (quizId: string) => void;
}> = ({ state, initialMode = 'role', initialId, onUpdate, onLogActivity, onOpenQuiz }) => {
  const [mode, setMode] = useState<'role' | 'company'>(initialMode);
  const list = mode === 'role' ? ROLE_ADVISER : COMPANY_ADVISER;

  const [selectedRoleId, setSelectedRoleId] = useState(
    initialMode === 'role' && initialId && ROLE_ADVISER.some((r) => r.id === initialId)
      ? initialId
      : ROLE_ADVISER[0].id
  );
  const [selectedCoId, setSelectedCoId] = useState(
    initialMode === 'company' && initialId && COMPANY_ADVISER.some((c) => c.id === initialId)
      ? initialId
      : COMPANY_ADVISER[0].id
  );

  const selectedId = mode === 'role' ? selectedRoleId : selectedCoId;
  const profile = useMemo(
    () => list.find((item) => item.id === selectedId) || list[0],
    [list, selectedId]
  );

  const checkedMap = mode === 'role' ? state.checkedSkills : state.checkedCompanySkills;
  const checked = checkedMap[profile.id] || [];

  const coreDone = profile.coreSkills.filter((s) => checked.includes(s)).length;
  const bonusDone = profile.bonusSkills.filter((s) => checked.includes(s)).length;
  // Weighted readiness: 75% core must-haves + 25% bonus
  const corePct = profile.coreSkills.length ? coreDone / profile.coreSkills.length : 1;
  const bonusPct = profile.bonusSkills.length ? bonusDone / profile.bonusSkills.length : 1;
  const readinessPct = Math.round((corePct * 0.75 + bonusPct * 0.25) * 100);

  const missingCore = profile.coreSkills.filter((s) => !checked.includes(s));
  const missingBonus = profile.bonusSkills.filter((s) => !checked.includes(s));
  const studyQuery = missingCore.slice(0, 2).join(' ') || profile.name;
  const studyResources = getResourcesForSubject(studyQuery, state.branch).resources.slice(0, 3);

  const toggleSkill = (skill: string) => {
    const turningOn = !checked.includes(skill);
    onUpdate((prev) => {
      const target = mode === 'role' ? prev.checkedSkills : prev.checkedCompanySkills;
      const cur = target[profile.id] || [];
      const next = cur.includes(skill) ? cur.filter((x) => x !== skill) : [...cur, skill];
      return mode === 'role'
        ? { ...prev, checkedSkills: { ...prev.checkedSkills, [profile.id]: next } }
        : { ...prev, checkedCompanySkills: { ...prev.checkedCompanySkills, [profile.id]: next } };
    });
    if (turningOn) {
      onLogActivity({
        category: 'prep',
        label: `Skill checked: ${skill}`,
        detail: profile.name,
        matchKeywords: [skill, profile.name],
      });
    }
  };

  return (
    <div className="space-y-4">
      <TabPillGlide
        value={mode}
        onChange={setMode}
        className="max-w-xs"
        options={[
          { id: 'role', label: 'By Role' },
          { id: 'company', label: 'By Company' },
        ]}
      />

      <div className="flex gap-2 overflow-x-auto eh-no-scrollbar pb-1">
        {list.map((item) => {
          const active = item.id === profile.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => (mode === 'role' ? setSelectedRoleId(item.id) : setSelectedCoId(item.id))}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Summary & Match Score */}
      <div className="p-4 rounded-2xl eh-surface-2 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-base font-bold">{profile.name}</h3>
            <p className="text-xs eh-muted leading-relaxed">{profile.summary}</p>
          </div>
          <div className="shrink-0 sm:text-right">
            <p className="text-2xl font-bold font-display tabular-nums eh-accent-text">
              {readinessPct}%
            </p>
            <p className="text-[11px] eh-muted">Skill match</p>
          </div>
        </div>

        <div className="h-2 rounded-full eh-surface overflow-hidden">
          <div
            className="h-full eh-accent-bg rounded-full transition-all duration-300"
            style={{ width: `${readinessPct}%` }}
          />
        </div>

        <p className="text-xs leading-relaxed">
          <span className="eh-accent-text font-medium">Prep tip:</span> {profile.focusTip}
        </p>
      </div>

      {/* Core Skills */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">Must-Have Skills (75% weight)</span>
          <span className="font-mono eh-muted tabular-nums">
            {coreDone}/{profile.coreSkills.length}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {profile.coreSkills.map((skill) => {
            const has = checked.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`flex items-center gap-2.5 p-3 rounded-xl text-xs font-medium cursor-pointer border text-left transition-colors ${
                  has ? 'eh-accent-soft border-[var(--eh-accent)]/40' : 'eh-surface-2 eh-border eh-muted hover:text-[var(--eh-text)]'
                }`}
              >
                {has ? <CheckSquare size={15} className="shrink-0" /> : <Square size={15} className="shrink-0" />}
                <span className="truncate">{skill}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bonus Skills */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold">Standout Bonus Skills (25% weight)</span>
          <span className="font-mono eh-muted tabular-nums">
            {bonusDone}/{profile.bonusSkills.length}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {profile.bonusSkills.map((skill) => {
            const has = checked.includes(skill);
            return (
              <button
                key={skill}
                type="button"
                onClick={() => toggleSkill(skill)}
                className={`flex items-center gap-2.5 p-3 rounded-xl text-xs font-medium cursor-pointer border text-left transition-colors ${
                  has ? 'eh-accent-soft border-[var(--eh-accent)]/40' : 'eh-surface-2 eh-border eh-muted hover:text-[var(--eh-text)]'
                }`}
              >
                {has ? <CheckSquare size={15} className="shrink-0" /> : <Square size={15} className="shrink-0" />}
                <span className="truncate">{skill}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Study Next Plan + Free Study Links + Jump to Matching Test */}
      <div className="p-4 rounded-2xl eh-surface-2 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold">Study Next Priority</p>
            <p className="text-xs eh-muted leading-relaxed">
              {missingCore.length > 0
                ? `Focus first on: ${missingCore.slice(0, 3).join(', ')}${missingCore.length > 3 ? ` (+${missingCore.length - 3} more)` : ''}.`
                : missingBonus.length > 0
                ? `Core complete! Level up with: ${missingBonus.slice(0, 2).join(', ')}.`
                : 'All tracked skills checked! Run a timed mock test to lock speed.'}
            </p>
          </div>
          <MagneticButton
            type="button"
            onClick={() => onOpenQuiz(profile.recommendedQuizId)}
            className="min-h-[40px] px-4 rounded-xl eh-accent-bg text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap"
          >
            Take Matching Test <ArrowRight size={14} />
          </MagneticButton>
        </div>

        <div className="pt-2.5 border-t eh-border space-y-1.5">
          <p className="text-[11px] font-medium eh-muted">Recommended free study links</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {studyResources.map((res) => (
              <a
                key={res.title}
                href={safeExternalUrl(res.url) || '#'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onLogActivity(
                    {
                      category: 'study',
                      label: `Studied for ${profile.name}: ${res.title}`,
                      detail: res.source,
                    },
                    { silent: true }
                  )
                }
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl eh-surface border eh-border hover:border-[var(--eh-accent)]/50 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-medium truncate">{res.source}</p>
                  <p className="text-[11px] eh-muted truncate">{res.type}</p>
                </div>
                <ExternalLink size={12} className="eh-muted shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
