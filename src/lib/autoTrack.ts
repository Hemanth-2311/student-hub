import type { ActivityCategory, ActivityEvent, AppState } from '../types';
import { todayISO, uid } from './data';

const MAX_LOG_ITEMS = 120;

const timeNowHHMM = (): string => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};

export interface AutoTrackOptions {
  category: ActivityCategory;
  label: string;
  detail?: string;
  /** Keywords to match pending Tasks & Deadlines for automatic completion. */
  matchKeywords?: string[];
  /** Only mark matching task done if every keyword is satisfied by the task title (otherwise any). */
  requireAll?: boolean;
}

/**
 * Pure state updater that records an automatic activity entry and optionally
 * marks matching pending tasks complete when auto-track task matching is ON.
 */
export function applyAutoTrack(
  prev: AppState,
  opts: AutoTrackOptions
): { next: AppState; autoCompletedTitle: string | null } {
  const date = todayISO();
  const time = timeNowHHMM();

  // Deduplicate identical event logged within the same minute
  const isDup =
    prev.activityLog.length > 0 &&
    prev.activityLog[0].date === date &&
    prev.activityLog[0].time === time &&
    prev.activityLog[0].label === opts.label &&
    prev.activityLog[0].category === opts.category;

  const entry: ActivityEvent = {
    id: uid('act'),
    category: opts.category,
    label: opts.label.slice(0, 90),
    detail: (opts.detail || '').slice(0, 90),
    date,
    time,
  };

  let autoCompletedTitle: string | null = null;
  let nextTasks = prev.tasks;

  if (prev.autoTrackTasks && opts.matchKeywords && opts.matchKeywords.length > 0) {
    const keys = opts.matchKeywords.map((k) => k.trim().toLowerCase()).filter((k) => k.length >= 3);
    if (keys.length > 0) {
      let matchedOnce = false;
      nextTasks = prev.tasks.map((task) => {
        if (matchedOnce || task.done) return task;
        const hay = task.title.toLowerCase();
        const hit = opts.requireAll ? keys.every((k) => hay.includes(k)) : keys.some((k) => hay.includes(k));
        if (hit) {
          matchedOnce = true;
          autoCompletedTitle = task.title;
          return { ...task, done: true, autoCompleted: true };
        }
        return task;
      });
    }
  }

  const nextLog = isDup
    ? prev.activityLog
    : [entry, ...prev.activityLog].slice(0, MAX_LOG_ITEMS);

  return {
    next: {
      ...prev,
      tasks: nextTasks,
      activityLog: nextLog,
    },
    autoCompletedTitle,
  };
}

export function computeAutoTrackStats(log: ActivityEvent[]): {
  today: { study: number; prep: number; placement: number; total: number };
  week: { study: number; prep: number; placement: number; total: number };
} {
  const today = todayISO();
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 6);
  const weekISO = weekStart.toISOString().slice(0, 10);

  const acc = {
    today: { study: 0, prep: 0, placement: 0, total: 0 },
    week: { study: 0, prep: 0, placement: 0, total: 0 },
  };

  for (const item of log) {
    if (item.date >= weekISO) {
      acc.week[item.category] += 1;
      acc.week.total += 1;
    }
    if (item.date === today) {
      acc.today[item.category] += 1;
      acc.today.total += 1;
    }
  }

  return acc;
}
