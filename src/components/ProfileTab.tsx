import React, { useState } from 'react';
import { Cloud, Copy, Download, LogOut, Upload } from 'lucide-react';
import { BRANCHES, YEAR_META } from '../lib/data';
import {
  isSupabaseConfigured,
  sendPasswordReset,
  signInWithEmail,
  signUpWithEmail,
} from '../lib/supabase';
import type { AppState, AuthSession, BranchKey, YearKey } from '../types';
import { HoldToConfirmButton, MagneticButton, ProgressActionButton, VelocityTiltCard } from './Interactions';

export const ProfileTab: React.FC<{
  state: AppState;
  session: AuthSession | null;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onSessionChange: (s: AuthSession | null) => void;
  onSyncNow: () => Promise<void>;
  onResetAll: () => void;
  onToast: (msg: string) => void;
}> = ({
  state,
  session,
  onUpdate,
  onSessionChange,
  onSyncNow,
  onResetAll,
  onToast,
}) => {
  const configured = isSupabaseConfigured();

  // Auth form
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'reset'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authMsg, setAuthMsg] = useState('');

  // Backup / restore
  const [restoreText, setRestoreText] = useState('');
  const [showRestore, setShowRestore] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthMsg('');
    if (!configured) {
      setAuthMsg('Set SUPABASE_URL and SUPABASE_ANON_KEY in src/lib/supabase.ts to enable cloud login.');
      return;
    }
    setAuthBusy(true);
    try {
      if (authMode === 'login') {
        const s = await signInWithEmail(email, password);
        onSessionChange(s);
        setPassword('');
        onToast('Signed in');
      } else if (authMode === 'signup') {
        const res = await signUpWithEmail(email, password, state.name);
        if (res.session) {
          onSessionChange(res.session);
          onToast('Account created');
        } else {
          setAuthMsg('Check your inbox to confirm your email before signing in.');
        }
        setPassword('');
      } else {
        await sendPasswordReset(email);
        setAuthMsg('Password reset link sent (expires automatically). Check your email.');
      }
    } catch (err) {
      setAuthMsg(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setAuthBusy(false);
    }
  };

  const copyBackup = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state));
      onToast('Backup JSON copied to clipboard');
    } catch {
      onToast('Clipboard blocked — enable copy permission');
    }
  };

  const restoreBackup = () => {
    if (!restoreText.trim()) return;
    if (restoreText.length > 262144) {
      onToast('Backup exceeds 256 KB safety limit');
      return;
    }
    try {
      const parsed = JSON.parse(restoreText) as Partial<AppState>;
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.subjects)) {
        throw new Error('Invalid format');
      }
      onUpdate((prev) => ({
        ...prev,
        ...parsed,
        theme: parsed.theme === 'light' ? 'light' : 'dark',
      }));
      setRestoreText('');
      setShowRestore(false);
      onToast('Backup restored');
    } catch {
      onToast('Invalid backup JSON');
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Profile &amp; Settings</h1>
        <p className="text-sm eh-muted">Account sync, backup, and year preferences. Every feature is 100% free.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Student Details */}
        <VelocityTiltCard className="p-5 space-y-3">
          <h2 className="text-base font-semibold">Student Profile</h2>
          <label className="block space-y-1">
            <span className="text-xs eh-muted">Name</span>
            <input
              value={state.name}
              maxLength={60}
              onChange={(e) => onUpdate((p) => ({ ...p, name: e.target.value }))}
              className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
            />
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <label className="block space-y-1">
              <span className="text-xs eh-muted">Year</span>
              <select
                value={state.year}
                onChange={(e) => onUpdate((p) => ({ ...p, year: e.target.value as YearKey }))}
                className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none"
              >
                {(Object.keys(YEAR_META) as YearKey[]).map((k) => (
                  <option key={k} value={k}>{YEAR_META[k].label}</option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="text-xs eh-muted">Branch</span>
              <select
                value={state.branch}
                onChange={(e) => onUpdate((p) => ({ ...p, branch: e.target.value as BranchKey }))}
                className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none"
              >
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </label>
          </div>
          <p className="text-xs eh-muted pt-1 tabular-nums">
            Mock tests completed: {state.testHistory.length} · Saved AI news: {state.savedNews.length}
          </p>
        </VelocityTiltCard>

        {/* Account & Cloud Sync */}
        <VelocityTiltCard className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold flex items-center gap-2">
              <Cloud size={17} className="eh-accent-text" /> Account &amp; Sync
            </h2>
            <span className="text-xs eh-muted">{configured ? (session ? 'Synced' : 'Signed out') : 'Local mode'}</span>
          </div>

          {session ? (
            <div className="space-y-3">
              <p className="text-sm">{session.user.email}</p>
              <div className="flex flex-wrap gap-2">
                <ProgressActionButton
                  label="Sync Now"
                  workingLabel="Syncing…"
                  doneLabel="Saved"
                  onAction={onSyncNow}
                />
                <button
                  type="button"
                  onClick={() => onSessionChange(null)}
                  className="min-h-[42px] px-4 rounded-xl eh-surface-2 text-sm font-medium flex items-center gap-2 cursor-pointer"
                >
                  <LogOut size={15} /> Log out
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAuth} className="space-y-2.5">
              {!configured ? (
                <div className="space-y-2 py-1">
                  <p className="text-sm font-medium">Saved automatically on this device</p>
                  <p className="text-xs eh-muted leading-relaxed">
                    All your subjects, auto-tracked activity, test scores, offers, and resume data persist locally right away. Use Copy Backup or Export JSON below to move your data across devices anytime.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex gap-3 text-xs">
                    {(['login', 'signup', 'reset'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setAuthMode(m);
                          setAuthMsg('');
                        }}
                        className={`cursor-pointer pb-0.5 ${authMode === m ? 'eh-accent-text font-semibold border-b border-[var(--eh-accent)]' : 'eh-muted'}`}
                      >
                        {m === 'login' ? 'Log in' : m === 'signup' ? 'Sign up' : 'Reset password'}
                      </button>
                    ))}
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
                  />
                  {authMode !== 'reset' && (
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password (min 6 chars)"
                      className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
                    />
                  )}
                  {authMsg && <p className="text-xs eh-accent-text">{authMsg}</p>}
                  <MagneticButton
                    type="submit"
                    disabled={authBusy}
                    className="w-full min-h-[42px] rounded-xl eh-accent-bg text-sm font-semibold"
                  >
                    {authBusy ? 'Please wait…' : authMode === 'login' ? 'Log in' : authMode === 'signup' ? 'Create Account' : 'Send Reset Link'}
                  </MagneticButton>
                </>
              )}
            </form>
          )}
        </VelocityTiltCard>
      </div>

      {/* Backup, Restore & Hold-to-Confirm Reset */}
      <VelocityTiltCard className="p-5 space-y-3">
        <h2 className="text-base font-semibold">Data Backup &amp; Reset</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={copyBackup}
            className="min-h-[40px] px-4 rounded-xl eh-surface-2 text-sm font-medium flex items-center gap-2 hover:border-[var(--eh-accent)] cursor-pointer"
          >
            <Copy size={15} /> Copy Backup
          </button>
          <button
            type="button"
            onClick={() => setShowRestore((v) => !v)}
            className="min-h-[40px] px-4 rounded-xl eh-surface-2 text-sm font-medium flex items-center gap-2 hover:border-[var(--eh-accent)] cursor-pointer"
          >
            <Upload size={15} /> Restore Backup
          </button>
          <button
            type="button"
            onClick={() => {
              const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'engineers-hub-backup.json';
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="min-h-[40px] px-4 rounded-xl eh-surface-2 text-sm font-medium flex items-center gap-2 hover:border-[var(--eh-accent)] cursor-pointer"
          >
            <Download size={15} /> Export JSON
          </button>
          <HoldToConfirmButton
            label="Hold to Reset Data"
            holdingLabel="Keep holding…"
            onConfirm={onResetAll}
          />
        </div>

        {showRestore && (
          <div className="space-y-2 pt-2">
            <textarea
              rows={4}
              value={restoreText}
              onChange={(e) => setRestoreText(e.target.value)}
              placeholder="Paste your backup JSON here (max 256 KB)…"
              className="w-full rounded-xl eh-surface-2 p-3 text-xs font-mono outline-none"
            />
            <ProgressActionButton
              label="Restore Data"
              workingLabel="Validating…"
              doneLabel="Restored"
              onAction={restoreBackup}
            />
          </div>
        )}
      </VelocityTiltCard>
    </div>
  );
};
