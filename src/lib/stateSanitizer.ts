import type { AppState, BranchKey, YearKey } from '../types';
import { BRANCHES, createDefaultState, YEAR_META } from './data';

const VALID_YEARS = new Set<string>(Object.keys(YEAR_META));
const VALID_BRANCHES = new Set<string>(BRANCHES);

function isStringArray(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((item) => typeof item === 'string');
}

function isStringRecord(v: unknown): v is Record<string, string[]> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  return Object.values(v).every((arr) => isStringArray(arr));
}

function isFlashcardStatusMap(v: unknown): v is Record<string, 'known' | 'review'> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const out = Object.values(v);
  return out.every((val) => val === 'known' || val === 'review');
}

/**
 * Safely merges untrusted localStorage or restored backup JSON onto a fresh
 * default AppState so missing, corrupted, or unexpected fields never crash the UI.
 */
export function sanitizeAppState(raw: unknown, fallback?: AppState): AppState {
  const base = fallback || createDefaultState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base;
  const p = raw as Partial<AppState>;

  const year: YearKey =
    typeof p.year === 'string' && VALID_YEARS.has(p.year) ? (p.year as YearKey) : base.year;
  const branch: BranchKey =
    typeof p.branch === 'string' && VALID_BRANCHES.has(p.branch)
      ? (p.branch as BranchKey)
      : base.branch;

  return {
    onboarded: typeof p.onboarded === 'boolean' ? p.onboarded : base.onboarded,
    name: typeof p.name === 'string' ? p.name.slice(0, 60) : base.name,
    year,
    branch,
    theme: p.theme === 'light' ? 'light' : p.theme === 'dark' ? 'dark' : base.theme,
    subjects: Array.isArray(p.subjects) ? p.subjects : base.subjects,
    tasks: Array.isArray(p.tasks) ? p.tasks : base.tasks,
    timetable: Array.isArray(p.timetable) ? p.timetable : base.timetable,
    quickNotes: typeof p.quickNotes === 'string' ? p.quickNotes : base.quickNotes,
    streak:
      p.streak && typeof p.streak === 'object'
        ? {
            count: typeof p.streak.count === 'number' && Number.isFinite(p.streak.count) ? Math.max(0, p.streak.count) : base.streak.count,
            freezes: typeof p.streak.freezes === 'number' && Number.isFinite(p.streak.freezes) ? Math.min(2, Math.max(0, p.streak.freezes)) : base.streak.freezes,
            lastActiveDate: typeof p.streak.lastActiveDate === 'string' ? p.streak.lastActiveDate : base.streak.lastActiveDate,
            weekDots: isStringArray(p.streak.weekDots) ? p.streak.weekDots : base.streak.weekDots,
            focusMinutesToday: typeof p.streak.focusMinutesToday === 'number' && Number.isFinite(p.streak.focusMinutesToday) ? Math.max(0, p.streak.focusMinutesToday) : base.streak.focusMinutesToday,
          }
        : base.streak,
    savedOffers: isStringArray(p.savedOffers) ? p.savedOffers : base.savedOffers,
    savedNews: isStringArray(p.savedNews) ? p.savedNews : base.savedNews,
    readNews: isStringArray(p.readNews) ? p.readNews : base.readNews,
    jobs: Array.isArray(p.jobs) ? p.jobs : base.jobs,
    checkedInterviews: isStringArray(p.checkedInterviews) ? p.checkedInterviews : base.checkedInterviews,
    checkedResume: isStringArray(p.checkedResume) ? p.checkedResume : base.checkedResume,
    checkedProfiles: isStringArray(p.checkedProfiles) ? p.checkedProfiles : base.checkedProfiles,
    checkedSkills: isStringRecord(p.checkedSkills) ? p.checkedSkills : base.checkedSkills,
    checkedCompanySkills: isStringRecord(p.checkedCompanySkills) ? p.checkedCompanySkills : base.checkedCompanySkills,
    testHistory: Array.isArray(p.testHistory) ? p.testHistory : base.testHistory,
    activityLog: Array.isArray(p.activityLog) ? p.activityLog : base.activityLog,
    autoTrackTasks: typeof p.autoTrackTasks === 'boolean' ? p.autoTrackTasks : base.autoTrackTasks,
    solvedDsaIds: isStringArray(p.solvedDsaIds) ? p.solvedDsaIds : base.solvedDsaIds,
    flashcardStatus: isFlashcardStatusMap(p.flashcardStatus) ? p.flashcardStatus : base.flashcardStatus,
    resume:
      p.resume && typeof p.resume === 'object'
        ? {
            ...base.resume,
            fullName: typeof p.resume.fullName === 'string' ? p.resume.fullName : base.resume.fullName,
            email: typeof p.resume.email === 'string' ? p.resume.email : base.resume.email,
            phone: typeof p.resume.phone === 'string' ? p.resume.phone : base.resume.phone,
            location: typeof p.resume.location === 'string' ? p.resume.location : base.resume.location,
            linkedin: typeof p.resume.linkedin === 'string' ? p.resume.linkedin : base.resume.linkedin,
            github: typeof p.resume.github === 'string' ? p.resume.github : base.resume.github,
            summary: typeof p.resume.summary === 'string' ? p.resume.summary : base.resume.summary,
            education: typeof p.resume.education === 'string' ? p.resume.education : base.resume.education,
            skills: typeof p.resume.skills === 'string' ? p.resume.skills : base.resume.skills,
            projects: typeof p.resume.projects === 'string' ? p.resume.projects : base.resume.projects,
            experience: typeof p.resume.experience === 'string' ? p.resume.experience : base.resume.experience,
            achievements: typeof p.resume.achievements === 'string' ? p.resume.achievements : base.resume.achievements,
            template:
              p.resume.template === 'modern' || p.resume.template === 'compact' || p.resume.template === 'classic'
                ? p.resume.template
                : base.resume.template,
          }
        : base.resume,
    seenDots:
      p.seenDots && typeof p.seenDots === 'object'
        ? {
            offers: typeof p.seenDots.offers === 'boolean' ? p.seenDots.offers : base.seenDots.offers,
            jobs: typeof p.seenDots.jobs === 'boolean' ? p.seenDots.jobs : base.seenDots.jobs,
          }
        : base.seenDots,
  };
}
