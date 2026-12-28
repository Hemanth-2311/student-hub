import React, { useMemo, useState } from 'react';
import { computeAutoTrackStats } from '../lib/autoTrack';
import type { ActivityCategory, AppState } from '../types';
import { TabPillGlide, VelocityTiltCard } from './Interactions';

const CATEGORY_LABEL: Record<ActivityCategory, string> = {
  study: 'Study',
  prep: 'Prep',
  placement: 'Placement',
};

export const AutoTrackerCard: React.FC<{
  state: AppState;
  onToggleAutoTasks: () => void;
  onClearLog: () => void;
}> = ({ state, onToggleAutoTasks, onClearLog }) => {
  const [filter, setFilter] = useState<'all' | ActivityCategory>('all');
  const stats = useMemo(() => computeAutoTrackStats(state.activityLog), [state.activityLog]);

  const rows = useMemo(
    () =>
      state.activityLog
        .filter((item) => filter === 'all' || item.category === filter)
        .slice(0, 8),
    [state.activityLog, filter]
  );

  return (
    <VelocityTiltCard className="p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold">Auto-Tracked Activity</h2>
          <p className="text-xs eh-muted mt-0.5">
            Automatically logs study, prep, and placement progress as you use the hub.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 text-xs cursor-pointer select-none shrink-0">
          <input
            type="checkbox"
            checked={state.autoTrackTasks}
            onChange={onToggleAutoTasks}
            className="accent-[var(--eh-accent)]"
          />
          <span className="eh-muted">Auto-complete matching tasks</span>
        </label>
      </div>

      {/* Live today / 7-day automatic rollup */}
      <div className="grid grid-cols-3 gap-3">
        {(
          [
            ['Study', stats.today.study, stats.week.study],
            ['Prep', stats.today.prep, stats.week.prep],
            ['Placements', stats.today.placement, stats.week.placement],
          ] as const
        ).map(([label, todayCount, weekCount]) => (
          <div key={label} className="p-3 rounded-xl eh-surface-2 space-y-0.5">
            <p className="text-[11px] eh-muted">{label}</p>
            <p className="text-xl font-bold font-display tabular-nums eh-accent-text">
              {todayCount}
              <span className="text-[11px] font-sans font-normal eh-muted"> today</span>
            </p>
            <p className="text-[11px] font-mono tabular-nums eh-muted">{weekCount} in 7d</p>
          </div>
        ))}
      </div>

      <TabPillGlide
        value={filter}
        onChange={setFilter}
        options={[
          { id: 'all', label: `All (${stats.week.total})` },
          { id: 'study', label: 'Study' },
          { id: 'prep', label: 'Prep' },
          { id: 'placement', label: 'Placements' },
        ]}
      />

      {rows.length === 0 ? (
        <p className="text-xs eh-muted py-4 text-center">
          Nothing logged yet—complete a focus timer, subject topic, mock test, skill check, or job application to see it appear automatically.
        </p>
      ) : (
        <div className="space-y-2">
          <div className="divide-y eh-border max-h-56 overflow-y-auto pr-1">
            {rows.map((item) => (
              <div key={item.id} className="py-2.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm leading-snug truncate">{item.label}</p>
                  <p className="text-[11px] eh-muted font-mono tabular-nums mt-0.5">
                    {CATEGORY_LABEL[item.category]} · {item.date} {item.time}
                    {item.detail ? ` · ${item.detail}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClearLog}
              className="text-xs eh-muted hover:text-red-500 cursor-pointer"
            >
              Clear activity log
            </button>
          </div>
        </div>
      )}
    </VelocityTiltCard>
  );
};
