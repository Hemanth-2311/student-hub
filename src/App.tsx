import { useCallback, useEffect, useRef, useState } from 'react';
import { BookOpen, Briefcase, Home, Tag, User } from 'lucide-react';
import { HomeTab } from './components/HomeTab';
import { SearchExpand, SkeletonHandoff, ThemeToggleSquash } from './components/Interactions';
import { JobsTab } from './components/JobsTab';
import { OffersTab } from './components/OffersTab';
import { OnboardingModal } from './components/OnboardingModal';
import { ProfileTab } from './components/ProfileTab';
import { StoryModal, type StoryId } from './components/StoryModal';
import { SubjectsTab } from './components/SubjectsTab';
import { applyAutoTrack, type AutoTrackOptions } from './lib/autoTrack';
import { createDefaultState, todayISO, YEAR_META } from './lib/data';
import {
  fetchMyProfile,
  isSupabaseConfigured,
  loadStoredSession,
  refreshAuthSession,
  saveMyProfile,
  signOutAccount,
} from './lib/supabase';
import type { AppState, AuthSession, BranchKey, TabKey, YearKey } from './types';

const STORAGE_KEY = 'eh_app_state_v1';

const NAV_ITEMS: { id: TabKey; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'offers', label: 'Offers', icon: Tag },
  { id: 'jobs', label: 'Jobs', icon: Briefcase },
  { id: 'profile', label: 'Profile', icon: User },
];

function loadInitialState(): AppState {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...base,
      ...parsed,
      streak: { ...base.streak, ...(parsed.streak || {}) },
      resume: { ...base.resume, ...(parsed.resume || {}) },
      seenDots: { ...base.seenDots, ...(parsed.seenDots || {}) },
      subjects: Array.isArray(parsed.subjects) ? parsed.subjects : base.subjects,
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : base.tasks,
      timetable: Array.isArray(parsed.timetable) ? parsed.timetable : base.timetable,
      jobs: Array.isArray(parsed.jobs) ? parsed.jobs : base.jobs,
      savedNews: Array.isArray(parsed.savedNews) ? parsed.savedNews : base.savedNews,
      readNews: Array.isArray(parsed.readNews) ? parsed.readNews : base.readNews,
      testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : base.testHistory,
      checkedCompanySkills:
        parsed.checkedCompanySkills && typeof parsed.checkedCompanySkills === 'object'
          ? parsed.checkedCompanySkills
          : base.checkedCompanySkills,
      activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : base.activityLog,
      autoTrackTasks: typeof parsed.autoTrackTasks === 'boolean' ? parsed.autoTrackTasks : true,
    };
  } catch {
    return base;
  }
}

export default function App() {
  const [state, setState] = useState<AppState>(loadInitialState);
  const [tab, setTab] = useState<TabKey>('home');
  const [story, setStory] = useState<StoryId | null>(null);
  const [storyOpts, setStoryOpts] = useState<{
    quizId?: string;
    adviserMode?: 'role' | 'company';
    adviserId?: string;
  }>({});
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);

  const toastTimer = useRef<number | null>(null);
  const syncTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const openStory = useCallback(
    (
      id: StoryId,
      opts?: { quizId?: string; adviserMode?: 'role' | 'company'; adviserId?: string }
    ) => {
      setStoryOpts(opts || {});
      setStory(id);
    },
    []
  );

  // Apply light/dark theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#0E1113');
    } else {
      root.classList.remove('dark');
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#F3F6F5');
    }
  }, [state.theme]);

  // Persist local state
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  // Restore Supabase session once on mount
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const saved = loadStoredSession();
    if (!saved) return;
    setSession(saved);
    (async () => {
      try {
        const profile = await fetchMyProfile(saved);
        if (profile?.app_data && typeof profile.app_data === 'object') {
          setState((prev) => ({
            ...prev,
            ...profile.app_data,
            onboarded: true,
            name: profile.name || prev.name,
          }));
        }
      } catch {
        const refreshed = await refreshAuthSession(saved.refresh_token);
        setSession(refreshed);
      }
    })();
  }, []);

  const handleSessionChange = useCallback(
    async (next: AuthSession | null) => {
      if (!next) {
        await signOutAccount(session?.access_token);
        setSession(null);
        showToast('Signed out');
        return;
      }
      setSession(next);
      try {
        const profile = await fetchMyProfile(next);
        if (profile?.app_data && Object.keys(profile.app_data).length > 0) {
          setState((prev) => ({
            ...prev,
            ...profile.app_data,
            onboarded: true,
            name: profile.name || prev.name,
          }));
        }
      } catch {
        showToast('Could not fetch cloud profile yet');
      }
    },
    [session?.access_token, showToast]
  );

  // Debounced cloud sync when signed in
  useEffect(() => {
    if (!session || !isSupabaseConfigured() || !state.onboarded) return;
    if (syncTimer.current) window.clearTimeout(syncTimer.current);
    syncTimer.current = window.setTimeout(() => {
      saveMyProfile(session, state).catch(() => {
        // silent retry on next change or manual Sync Now
      });
    }, 1500);
    return () => {
      if (syncTimer.current) window.clearTimeout(syncTimer.current);
    };
  }, [session, state]);

  const updateState = useCallback((fn: (prev: AppState) => AppState) => {
    setState((prev) => fn(prev));
  }, []);

  // Streak helper: 1 task, mock test, or Pomodoro logs today; earn 1 freeze every 7 days (max 2)
  const recordStreakActivity = useCallback((extraFocusMins = 0) => {
    setState((prev) => {
      const today = todayISO();
      const alreadyDone = prev.streak.lastActiveDate === today && prev.streak.weekDots.includes(today);
      if (alreadyDone && extraFocusMins === 0) return prev;

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yIso = yesterday.toISOString().slice(0, 10);

      let nextCount = prev.streak.count;
      let nextFreezes = prev.streak.freezes;

      if (!alreadyDone) {
        if (prev.streak.lastActiveDate === yIso) {
          nextCount += 1;
        } else if (prev.streak.lastActiveDate !== today) {
          if (nextFreezes > 0) {
            nextFreezes -= 1;
            nextCount += 1;
          } else {
            nextCount = 1;
          }
        }
        if (nextCount > 0 && nextCount % 7 === 0 && nextFreezes < 2) {
          nextFreezes += 1;
        }
      }

      const weekDots = prev.streak.weekDots.includes(today)
        ? prev.streak.weekDots
        : [...prev.streak.weekDots.slice(-6), today];

      return {
        ...prev,
        streak: {
          count: nextCount,
          freezes: nextFreezes,
          lastActiveDate: today,
          weekDots,
          focusMinutesToday: prev.streak.focusMinutesToday + extraFocusMins,
        },
      };
    });
  }, []);

  const logAutoActivity = useCallback(
    (opts: AutoTrackOptions, optsExtra?: { extraFocusMins?: number; silent?: boolean }) => {
      let autoDoneTitle: string | null = null;
      setState((prev) => {
        const res = applyAutoTrack(prev, opts);
        autoDoneTitle = res.autoCompletedTitle;
        return res.next;
      });
      recordStreakActivity(optsExtra?.extraFocusMins || 0);
      if (autoDoneTitle) {
        showToast(`Auto-tracked & completed task: ${autoDoneTitle}`);
      } else if (!optsExtra?.silent) {
        showToast(`Auto-tracked: ${opts.label}`);
      }
    },
    [recordStreakActivity, showToast]
  );

  const handleCompleteTask = useCallback(
    (taskId: string) => {
      let completedTitle = '';
      let completedKind = 'study';
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((t) => {
          if (t.id !== taskId) return t;
          if (!t.done) {
            completedTitle = t.title;
            completedKind = t.kind;
          }
          return { ...t, done: !t.done, autoCompleted: false };
        }),
      }));
      if (completedTitle) {
        logAutoActivity({
          category: completedKind === 'application' ? 'placement' : completedKind === 'exam' ? 'study' : 'prep',
          label: `Completed task: ${completedTitle}`,
          detail: completedKind,
        });
      }
    },
    [logAutoActivity]
  );

  const handleSwitchTab = (next: TabKey) => {
    setTab(next);
    if (next === 'offers' && state.seenDots.offers) {
      updateState((p) => ({ ...p, seenDots: { ...p.seenDots, offers: false } }));
    }
    if (next === 'jobs' && state.seenDots.jobs) {
      updateState((p) => ({ ...p, seenDots: { ...p.seenDots, jobs: false } }));
    }
  };

  const activeIdx = Math.max(0, NAV_ITEMS.findIndex((n) => n.id === tab));

  const syncNow = async () => {
    if (!session) return;
    await saveMyProfile(session, state);
    showToast('Cloud backup synced');
  };

  const resetAll = () => {
    const fresh = createDefaultState();
    fresh.theme = state.theme;
    setState(fresh);
    showToast('All local data cleared');
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col min-[900px]:flex-row bg-[var(--eh-bg)] text-[var(--eh-text)] overflow-x-clip">
      {/* Desktop Sidebar (>=900px) with sliding highlight */}
      <aside className="hidden min-[900px]:flex flex-col w-[240px] shrink-0 sticky top-0 h-[100dvh] overflow-y-auto border-r eh-border bg-[var(--eh-surface)] px-4 py-5 eh-no-print">
        <div className="flex items-center gap-2.5 px-2 mb-8">
          <div className="w-9 h-9 rounded-xl eh-accent-bg flex items-center justify-center font-display font-bold text-sm tracking-tight shrink-0">
            EH
          </div>
          <span className="font-display font-bold text-base tracking-tight whitespace-nowrap">
            Engineers Hub
          </span>
        </div>

        <nav aria-label="Primary navigation" className="relative flex flex-col gap-1">
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 h-[44px] rounded-xl eh-accent-soft transition-transform duration-200 ease-out pointer-events-none"
            style={{ transform: `translateY(${activeIdx * 48}px)` }}
          />
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            const showDot =
              (item.id === 'offers' && state.seenDots.offers) ||
              (item.id === 'jobs' && state.seenDots.jobs);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`relative z-10 h-[44px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium cursor-pointer transition-colors ${
                  active ? 'eh-accent-text' : 'eh-muted hover:text-[var(--eh-text)]'
                }`}
              >
                <Icon size={19} className={active ? 'eh-mint-glow' : ''} />
                <span className="whitespace-nowrap">{item.label}</span>
                {showDot && (
                  <span
                    aria-label="New items"
                    className="ml-auto w-2 h-2 rounded-full eh-accent-bg"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pt-4 border-t eh-border px-2 flex items-center justify-between text-xs eh-muted">
          <span className="truncate">{state.name || 'Student'}</span>
          <span className="font-mono shrink-0">
            {YEAR_META[state.year].short} · {state.branch}
          </span>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-14 px-4 min-[900px]:px-8 flex items-center justify-between gap-4 border-b eh-border bg-[var(--eh-bg)]/90 backdrop-blur-md eh-no-print">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="min-[900px]:hidden w-8 h-8 rounded-lg eh-accent-bg flex items-center justify-center font-display font-bold text-xs tracking-tight shrink-0">
              EH
            </div>
            <span className="font-display font-bold text-sm sm:text-base whitespace-nowrap truncate min-[900px]:hidden">
              Engineers Hub
            </span>
            <span className="hidden min-[900px]:inline font-display font-semibold text-sm capitalize">
              {tab}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SearchExpand value={query} onChange={setQuery} placeholder="Search hub…" />
            <ThemeToggleSquash
              dark={state.theme === 'dark'}
              onToggle={() =>
                updateState((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' }))
              }
            />
          </div>
        </header>

        <main className="flex-1 w-full mx-auto max-w-[740px] min-[900px]:max-w-[1120px] px-4 min-[900px]:px-8 py-5 pb-24 min-[900px]:pb-10 eh-no-print">
          <SkeletonHandoff triggerKey={tab}>
            {tab === 'home' && (
              <HomeTab
                state={state}
                query={query}
                onOpenStory={openStory}
                onUpdate={updateState}
                onCompleteTask={handleCompleteTask}
              />
            )}
            {tab === 'subjects' && (
              <SubjectsTab
                state={state}
                query={query}
                onUpdate={updateState}
                onLogActivity={logAutoActivity}
                onOpenStory={openStory}
              />
            )}
            {tab === 'offers' && (
              <OffersTab
                state={state}
                query={query}
                onToggleSave={(id) =>
                  updateState((prev) => ({
                    ...prev,
                    savedOffers: prev.savedOffers.includes(id)
                      ? prev.savedOffers.filter((x) => x !== id)
                      : [...prev.savedOffers, id],
                  }))
                }
                onLogActivity={logAutoActivity}
              />
            )}
            {tab === 'jobs' && (
              <JobsTab
                state={state}
                query={query}
                onUpdate={updateState}
                onOpenCompanyAdviser={(companyId) =>
                  openStory('adviser', { adviserMode: 'company', adviserId: companyId })
                }
                onOpenQuiz={(quizId) => openStory('tests', { quizId })}
                onLogActivity={logAutoActivity}
                onToast={showToast}
              />
            )}
            {tab === 'profile' && (
              <ProfileTab
                state={state}
                session={session}
                onUpdate={updateState}
                onSessionChange={handleSessionChange}
                onSyncNow={syncNow}
                onResetAll={resetAll}
                onToast={showToast}
              />
            )}
          </SkeletonHandoff>
        </main>
      </div>

      {/* Mobile & Tablet (<900px) Instagram-style pinned bottom bar with sliding highlight */}
      <nav
        aria-label="Mobile navigation"
        className="min-[900px]:hidden fixed bottom-0 left-0 right-0 z-40 border-t eh-border bg-[var(--eh-surface)]/95 backdrop-blur-md eh-pb-safe eh-no-print"
      >
        <div className="relative grid grid-cols-5 h-16 max-w-[740px] mx-auto">
          <div
            aria-hidden="true"
            className="absolute top-0 h-[2.5px] w-1/5 flex justify-center transition-transform duration-200 ease-out pointer-events-none"
            style={{ transform: `translateX(${activeIdx * 100}%)` }}
          >
            <span className="w-10 h-full rounded-b-full eh-accent-bg" />
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            const showDot =
              (item.id === 'offers' && state.seenDots.offers) ||
              (item.id === 'jobs' && state.seenDots.jobs);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`relative flex flex-col items-center justify-center gap-1 cursor-pointer min-h-[44px] ${
                  active ? 'eh-accent-text' : 'eh-muted'
                }`}
              >
                <span className="relative">
                  <Icon size={21} className={active ? 'eh-mint-glow' : ''} />
                  {showDot && (
                    <span
                      aria-label="New items"
                      className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full eh-accent-bg"
                    />
                  )}
                </span>
                <span className="text-[10px] font-medium leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* First-use Onboarding */}
      {!state.onboarded && (
        <OnboardingModal
          initialName={state.name}
          initialYear={state.year}
          initialBranch={state.branch}
          onSave={(name: string, year: YearKey, branch: BranchKey) =>
            updateState((p) => ({
              ...p,
              onboarded: true,
              name,
              year,
              branch,
              resume: { ...p.resume, fullName: p.resume.fullName || name },
            }))
          }
        />
      )}

      {/* Full-screen Story Tool Modal */}
      {story && (
        <StoryModal
          story={story}
          state={state}
          initialQuizId={storyOpts.quizId}
          initialAdviserMode={storyOpts.adviserMode}
          initialAdviserId={storyOpts.adviserId}
          onClose={() => setStory(null)}
          onSwitchStory={openStory}
          onUpdate={updateState}
          onLogActivity={logAutoActivity}
          onToast={showToast}
        />
      )}

      {/* Lightweight toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 min-[900px]:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl eh-surface shadow-xl text-xs font-medium whitespace-nowrap eh-animate-fade eh-no-print"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
