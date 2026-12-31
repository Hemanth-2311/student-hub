import React, { useEffect, useState } from 'react';
import { BRANCHES, YEAR_META } from '../lib/data';
import type { BranchKey, YearKey } from '../types';
import { MagneticButton } from './Interactions';

export const OnboardingModal: React.FC<{
  initialName?: string;
  initialYear?: YearKey;
  initialBranch?: BranchKey;
  onSave: (name: string, year: YearKey, branch: BranchKey) => void;
}> = ({ initialName = '', initialYear = '2', initialBranch = 'CSE', onSave }) => {
  const [name, setName] = useState(initialName);
  const [year, setYear] = useState<YearKey>(initialYear);
  const [branch, setBranch] = useState<BranchKey>(initialBranch);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim() || 'Engineer';
    onSave(clean.slice(0, 60), year, branch);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto overscroll-contain">
      <form
        onSubmit={submit}
        className="w-full max-w-md max-h-[92dvh] overflow-y-auto my-auto eh-surface rounded-3xl p-6 space-y-5 shadow-2xl eh-animate-fade"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl eh-accent-bg flex items-center justify-center font-bold font-display text-sm tracking-tight shrink-0">
            EH
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight">Welcome to Engineers Hub</h1>
            <p className="text-xs eh-muted mt-0.5">Personalize your BTech plan in 10 seconds.</p>
          </div>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium eh-muted">Your Name</span>
          <input
            type="text"
            required
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav Kumar"
            className="w-full min-h-[44px] rounded-xl eh-surface-2 px-3.5 text-sm outline-none focus:border-[var(--eh-accent)]"
          />
        </label>

        <div className="space-y-1.5">
          <span className="text-xs font-medium eh-muted block">Current Stage</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {(Object.keys(YEAR_META) as YearKey[]).map((k) => {
              const active = year === k;
              return (
                <button
                  key={k}
                  type="button"
                  onClick={() => setYear(k)}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap truncate ${
                    active
                      ? 'eh-accent-bg border-transparent'
                      : 'eh-surface-2 eh-border hover:border-[var(--eh-accent)]/50'
                  }`}
                >
                  {k === 'grad' ? 'Graduate' : YEAR_META[k].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium eh-muted block">Branch</span>
          <div className="grid grid-cols-4 gap-2">
            {BRANCHES.map((b) => {
              const active = branch === b;
              return (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBranch(b)}
                  className={`min-h-[40px] px-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'eh-accent-bg border-transparent'
                      : 'eh-surface-2 eh-border hover:border-[var(--eh-accent)]/50'
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>
        </div>

        <MagneticButton
          type="submit"
          className="w-full min-h-[46px] rounded-xl eh-accent-bg font-semibold text-sm"
        >
          Open My Hub
        </MagneticButton>
      </form>
    </div>
  );
};
