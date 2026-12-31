import React, { useMemo, useRef, useState } from 'react';
import { Copy, Download, FileUp, HardDrive, ShieldCheck, Upload } from 'lucide-react';
import { BRANCHES, createDefaultState, YEAR_META } from '../lib/data';
import { sanitizeAppState } from '../lib/stateSanitizer';
import type { AppState, BranchKey, YearKey } from '../types';
import { HoldToConfirmButton, ProgressActionButton, VelocityTiltCard } from './Interactions';

const MAX_BACKUP_BYTES = 262144; // 256 KB safety limit

function computeLocalStorageKB(): string {
  try {
    let bytes = 0;
    for (const key of ['eh_app_state_v1', 'eh_student_calcs_v1']) {
      const val = localStorage.getItem(key);
      if (val) bytes += val.length * 2;
    }
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  } catch {
    return '—';
  }
}

export const ProfileTab: React.FC<{
  state: AppState;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onResetAll: () => void;
  onToast: (msg: string) => void;
}> = ({ state, onUpdate, onResetAll, onToast }) => {
  const [restoreText, setRestoreText] = useState('');
  const [showRestore, setShowRestore] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const storageUsed = useMemo(
    () => computeLocalStorageKB(),
    // recompute when major collections change
    [state.subjects.length, state.tasks.length, state.activityLog.length, state.testHistory.length, state.solvedDsaIds.length]
  );

  const masteredCards = Object.values(state.flashcardStatus).filter((v) => v === 'known').length;

  const copyBackup = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state));
      onToast('Backup JSON copied to clipboard');
    } catch {
      onToast('Clipboard blocked — use Export JSON instead');
    }
  };

  const applyParsedBackup = (rawText: string) => {
    if (!rawText.trim()) return;
    if (rawText.length > MAX_BACKUP_BYTES) {
      onToast('Backup exceeds 256 KB safety limit');
      return;
    }
    try {
      const parsed = JSON.parse(rawText) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Invalid JSON object');
      }
      const clean = sanitizeAppState(parsed, createDefaultState());
      onUpdate(() => clean);
      setRestoreText('');
      setShowRestore(false);
      onToast('Backup restored safely');
    } catch {
      onToast('Invalid backup JSON — file was not applied');
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_BACKUP_BYTES) {
      onToast('Selected file exceeds 256 KB limit');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        applyParsedBackup(reader.result);
      }
    };
    reader.onerror = () => onToast('Could not read the selected file');
    reader.readAsText(file);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'engineers-hub-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    onToast('Backup file downloaded');
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Profile &amp; Settings</h1>
        <p className="text-sm eh-muted">
          100% free and stored privately on this device—no login or account required.
        </p>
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
                  <option key={k} value={k}>
                    {YEAR_META[k].label}
                  </option>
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
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="text-xs eh-muted pt-1 tabular-nums">
            Tests: {state.testHistory.length} · DSA solved: {state.solvedDsaIds.length} · Cards mastered: {masteredCards} · Saved news: {state.savedNews.length}
          </p>
        </VelocityTiltCard>

        {/* Local Device Storage Summary */}
        <VelocityTiltCard className="p-5 flex flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <h2 className="text-base font-semibold flex items-center gap-2">
                <HardDrive size={17} className="eh-accent-text" /> Local Device Storage
              </h2>
              <p className="text-xs eh-muted leading-relaxed">
                Every subject, DSA problem, flashcard, mock test score, calculator entry, saved offer, and resume stays strictly inside this browser.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl eh-surface-2 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] eh-muted">Space used on this device</p>
              <p className="text-lg font-bold font-mono tabular-nums eh-accent-text">{storageUsed}</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs eh-muted">
              <ShieldCheck size={15} className="eh-accent-text shrink-0" />
              <span>Private · Zero tracking</span>
            </div>
          </div>

          <p className="text-[11px] eh-muted">
            Switching phones or clearing browser cache? Export a JSON backup below and import it on your next device anytime.
          </p>
        </VelocityTiltCard>
      </div>

      {/* Backup, Restore & Hold-to-Confirm Reset */}
      <VelocityTiltCard className="p-5 space-y-3">
        <h2 className="text-base font-semibold">Backup, Import &amp; Reset</h2>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileImport}
          className="hidden"
          aria-label="Import backup JSON file"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportJson}
            className="min-h-[40px] px-4 rounded-xl eh-accent-bg text-sm font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Download size={15} /> Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[40px] px-4 rounded-xl eh-surface-2 border eh-border text-sm font-medium flex items-center gap-2 hover:border-[var(--eh-accent)] cursor-pointer"
          >
            <FileUp size={15} /> Import File
          </button>
          <button
            type="button"
            onClick={copyBackup}
            className="min-h-[40px] px-4 rounded-xl eh-surface-2 border eh-border text-sm font-medium flex items-center gap-2 hover:border-[var(--eh-accent)] cursor-pointer"
          >
            <Copy size={15} /> Copy JSON
          </button>
          <button
            type="button"
            onClick={() => setShowRestore((v) => !v)}
            className="min-h-[40px] px-4 rounded-xl eh-surface-2 border eh-border text-sm font-medium flex items-center gap-2 hover:border-[var(--eh-accent)] cursor-pointer"
          >
            <Upload size={15} /> Paste JSON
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
              disabled={!restoreText.trim()}
              onAction={() => applyParsedBackup(restoreText)}
            />
          </div>
        )}
      </VelocityTiltCard>
    </div>
  );
};
