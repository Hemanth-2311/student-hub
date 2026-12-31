import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckSquare,
  Copy,
  ExternalLink,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Square,
  X,
} from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import {
  EARN_AND_INVEST,
  HACKATHONS,
  INTERVIEW_BANK,
  INTERVIEW_RESOURCES,
  PLACEMENT_CALENDAR,
  PROFILE_CHECKLIST,
  PROJECT_IDEAS,
  RESOURCE_LINKS,
  RESUME_CHECKLIST,
  ROADMAP_RESOURCES,
  ROLE_ROADMAPS,
  SCHOLARSHIPS,
  WELLNESS_TIPS,
  YEAR_META,
} from '../lib/data';
import { safeExternalUrl } from '../lib/safeUrl';
import type { AppState, ResumeData } from '../types';
import { AiNewsTool } from './AiNewsTool';
import { CalculatorsTool } from './CalculatorsTool';
import { CoursesCertsTool } from './CoursesCertsTool';
import { DsaSheetTool } from './DsaSheetTool';
import { FlashcardsTool } from './FlashcardsTool';
import { GovtExamsTool } from './GovtExamsTool';
import { MagneticButton, ProgressActionButton, TabPillGlide } from './Interactions';
import { SkillAdviserTool } from './SkillAdviserTool';
import { TemplatesTool } from './TemplatesTool';
import { TestArenaTool } from './TestArenaTool';

export type StoryId =
  | 'ainews'
  | 'courses'
  | 'tests'
  | 'dsa'
  | 'cards'
  | 'adviser'
  | 'calculators'
  | 'templates'
  | 'govt'
  | 'timer'
  | 'interviews'
  | 'resume'
  | 'resources'
  | 'events'
  | 'roadmaps'
  | 'projects'
  | 'wellness'
  | 'toolkit'
  | 'share';

interface Props {
  story: StoryId;
  state: AppState;
  initialQuizId?: string;
  initialAdviserMode?: 'role' | 'company';
  initialAdviserId?: string;
  onClose: () => void;
  onSwitchStory: (id: StoryId, opts?: { quizId?: string; adviserMode?: 'role' | 'company'; adviserId?: string }) => void;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onLogActivity: (opts: AutoTrackOptions, extra?: { extraFocusMins?: number; silent?: boolean }) => void;
  onToast: (msg: string) => void;
}

const TITLES: Record<StoryId, string> = {
  ainews: 'Daily AI News',
  courses: 'Free Courses & Certifications',
  tests: 'Test Arena',
  dsa: 'DSA Practice Sheet',
  cards: 'Revision Flashcards',
  adviser: 'Role & Company Skill Adviser',
  calculators: 'CGPA, SGPA & Attendance',
  templates: 'Free Templates & Scripts',
  govt: 'Govt Portals & Exams',
  timer: 'Focus Timer',
  interviews: 'Mock Interviews',
  resume: 'Resume Builder',
  resources: 'Study Resources',
  events: 'Hackathons & Drives',
  roadmaps: 'Branch Roadmaps',
  projects: 'Projects & Profiles',
  wellness: 'Stress & Wellness',
  toolkit: 'Career Toolkit',
  share: 'Share & Study Rooms',
};

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'will', 'have', 'are', 'you', 'our', 'can', 'all', 'into', 'who', 'using', 'work', 'team', 'role',
]);

function extractKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  return Array.from(new Set(words));
}

export const StoryModal: React.FC<Props> = ({
  story,
  state,
  initialQuizId,
  initialAdviserMode,
  initialAdviserId,
  onClose,
  onSwitchStory,
  onUpdate,
  onLogActivity,
  onToast,
}) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={TITLES[story]}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm sm:p-4 overflow-y-auto"
    >
      <div className="w-full h-[100dvh] sm:h-auto sm:max-h-[90dvh] sm:max-w-3xl eh-surface sm:rounded-3xl flex flex-col overflow-hidden eh-animate-fade">
        <div className="flex items-center justify-between px-5 py-4 border-b eh-border shrink-0 eh-no-print">
          <div>
            <h2 className="text-lg font-bold leading-tight">{TITLES[story]}</h2>
            <p className="text-xs eh-muted mt-0.5">
              {YEAR_META[state.year].label} · {state.branch} · Free for everyone
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[40px] min-w-[40px] rounded-xl eh-surface-2 flex items-center justify-center cursor-pointer hover:border-[var(--eh-accent)]"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 space-y-5">
          {story === 'ainews' && (
            <AiNewsTool
              state={state}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
            />
          )}
          {story === 'courses' && (
            <CoursesCertsTool
              onLogActivity={onLogActivity}
              onOpenAdviser={() => onSwitchStory('adviser')}
            />
          )}
          {story === 'tests' && (
            <TestArenaTool
              state={state}
              initialQuizId={initialQuizId}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
            />
          )}
          {story === 'dsa' && (
            <DsaSheetTool
              state={state}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
            />
          )}
          {story === 'cards' && (
            <FlashcardsTool
              state={state}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
            />
          )}
          {story === 'adviser' && (
            <SkillAdviserTool
              state={state}
              initialMode={initialAdviserMode}
              initialId={initialAdviserId}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
              onOpenQuiz={(quizId) => onSwitchStory('tests', { quizId })}
            />
          )}
          {story === 'timer' && (
            <FocusTimerBody
              minutesToday={state.streak.focusMinutesToday}
              onComplete={() =>
                onLogActivity(
                  {
                    category: 'study',
                    label: 'Completed 25m focus session',
                    detail: '+25 min deep work',
                    matchKeywords: ['study', 'revision', 'focus'],
                  },
                  { extraFocusMins: 25 }
                )
              }
            />
          )}
          {story === 'interviews' && (
            <InterviewsBody
              state={state}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
              onOpenQuiz={(quizId) => onSwitchStory('tests', { quizId })}
            />
          )}
          {story === 'resume' && (
            <ResumeBody
              state={state}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
            />
          )}
          {story === 'resources' && (
            <ResourcesBody
              branch={state.branch}
              onLogActivity={onLogActivity}
              onOpenCourses={() => onSwitchStory('courses')}
            />
          )}
          {story === 'events' && <EventsBody />}
          {story === 'roadmaps' && (
            <RoadmapsBody
              state={state}
              onLogActivity={onLogActivity}
              onOpenQuiz={(quizId) => onSwitchStory('tests', { quizId })}
            />
          )}
          {story === 'projects' && (
            <ProjectsBody
              state={state}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
            />
          )}
          {story === 'wellness' && <WellnessBody />}
          {story === 'toolkit' && (
            <CareerToolkitBody
              state={state}
              onUpdate={onUpdate}
              onLogActivity={onLogActivity}
              onOpenAdviser={() => onSwitchStory('adviser')}
              onOpenQuiz={(quizId) => onSwitchStory('tests', { quizId })}
            />
          )}
          {story === 'calculators' && <CalculatorsTool />}
          {story === 'templates' && (
            <TemplatesTool
              state={state}
              onLogActivity={onLogActivity}
              onToast={onToast}
            />
          )}
          {story === 'govt' && <GovtExamsTool onLogActivity={onLogActivity} />}
          {story === 'share' && <ShareRoomsBody onToast={onToast} />}
        </div>
      </div>
    </div>
  );
};

/* ---------- Focus Timer (25-min Forest-style Pomodoro) ---------- */
const FocusTimerBody: React.FC<{ minutesToday: number; onComplete: () => void }> = ({
  minutesToday,
  onComplete,
}) => {
  const TOTAL = 25 * 60;
  const [secs, setSecs] = useState(TOTAL);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      setSecs((s) => {
        if (s <= 1) {
          setRunning(false);
          onComplete();
          return TOTAL;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [running, onComplete]);

  const pct = (TOTAL - secs) / TOTAL;
  const mins = String(Math.floor(secs / 60)).padStart(2, '0');
  const rem = String(secs % 60).padStart(2, '0');
  const r = 82;
  const c = 2 * Math.PI * r;

  return (
    <div className="flex flex-col items-center text-center py-4 space-y-6">
      <div className="relative w-52 h-52 flex items-center justify-center">
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          <circle cx="100" cy="100" r={r} fill="none" stroke="var(--eh-surface-2)" strokeWidth="10" />
          <circle
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke="var(--eh-accent)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - pct)}
            className="transition-all duration-300"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono tabular-nums text-4xl font-semibold">
            {mins}:{rem}
          </span>
          <span className="text-xs eh-muted mt-1">
            {pct < 0.25 ? 'Planting seed' : pct < 0.7 ? 'Growing focus' : 'Almost rooted'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <MagneticButton
          type="button"
          onClick={() => setRunning((v) => !v)}
          className="min-h-[44px] px-6 rounded-xl eh-accent-bg font-semibold text-sm flex items-center gap-2"
        >
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running ? 'Pause' : 'Start 25m Focus'}
        </MagneticButton>
        <button
          type="button"
          onClick={() => {
            setRunning(false);
            setSecs(TOTAL);
          }}
          aria-label="Reset timer"
          className="min-h-[44px] min-w-[44px] rounded-xl eh-surface-2 flex items-center justify-center cursor-pointer"
        >
          <RotateCcw size={17} />
        </button>
      </div>

      <div className="space-y-1">
        <p className="text-sm font-medium tabular-nums">Focused today: {minutesToday} min</p>
        <p className="text-xs eh-muted">Completing one session logs your streak for today.</p>
        <button
          type="button"
          onClick={onComplete}
          className="text-xs eh-accent-text underline underline-offset-4 mt-2 cursor-pointer"
        >
          Finished a session offline? Log +25 min
        </button>
      </div>
    </div>
  );
};

/* ---------- Mock Interview Bank (links to matching Drive/Skill quiz) ---------- */
const InterviewsBody: React.FC<{
  state: AppState;
  onUpdate: Props['onUpdate'];
  onLogActivity: Props['onLogActivity'];
  onOpenQuiz: (quizId: string) => void;
}> = ({ state, onUpdate, onLogActivity, onOpenQuiz }) => {
  const companies = ['All', ...Array.from(new Set(INTERVIEW_BANK.map((i) => i.company)))];
  const [filter, setFilter] = useState('All');
  const rows = filter === 'All' ? INTERVIEW_BANK : INTERVIEW_BANK.filter((i) => i.company === filter);

  const toggle = (item: (typeof INTERVIEW_BANK)[number]) => {
    const turningDone = !state.checkedInterviews.includes(item.id);
    onUpdate((prev) => ({
      ...prev,
      checkedInterviews: prev.checkedInterviews.includes(item.id)
        ? prev.checkedInterviews.filter((x) => x !== item.id)
        : [...prev.checkedInterviews, item.id],
    }));
    if (turningDone) {
      onLogActivity({
        category: 'prep',
        label: `Mock interview Q (${item.topic})`,
        detail: item.company,
        matchKeywords: ['mock', 'interview', item.topic],
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto eh-no-scrollbar pb-1">
        {companies.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              filter === c ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="divide-y eh-border rounded-2xl eh-surface-2 overflow-hidden">
        {rows.map((item) => {
          const done = state.checkedInterviews.includes(item.id);
          return (
            <div key={item.id} className="flex items-start justify-between gap-3 p-4">
              <button
                type="button"
                onClick={() => toggle(item)}
                className="flex items-start gap-3 text-left min-w-0 cursor-pointer"
              >
                {done ? (
                  <CheckSquare size={18} className="eh-accent-text shrink-0 mt-0.5" />
                ) : (
                  <Square size={18} className="eh-muted shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <p className={`text-sm font-medium ${done ? 'line-through eh-muted' : ''}`}>{item.q}</p>
                  <p className="text-xs eh-muted mt-1">
                    {item.company} · {item.topic}
                  </p>
                </div>
              </button>
              <div className="flex flex-col items-end gap-1 shrink-0 mt-0.5">
                <button
                  type="button"
                  onClick={() => onOpenQuiz(item.quizId)}
                  className="text-xs eh-accent-text font-medium whitespace-nowrap hover:underline cursor-pointer"
                >
                  Practice quiz
                </button>
                {INTERVIEW_RESOURCES[item.topic] && (
                  <a
                    href={safeExternalUrl(INTERVIEW_RESOURCES[item.topic].url) || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      onLogActivity(
                        {
                          category: 'prep',
                          label: `Revised interview topic: ${item.topic}`,
                          detail: INTERVIEW_RESOURCES[item.topic].label,
                        },
                        { silent: true }
                      )
                    }
                    className="inline-flex items-center gap-1 text-[11px] eh-muted hover:text-[var(--eh-accent)] whitespace-nowrap"
                  >
                    Revise <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- Resume Builder (All 3 templates unlocked!) ---------- */
const ResumeBody: React.FC<{
  state: AppState;
  onUpdate: Props['onUpdate'];
  onLogActivity: Props['onLogActivity'];
}> = ({ state, onUpdate, onLogActivity }) => {
  const [view, setView] = useState<'edit' | 'preview' | 'checklist'>('edit');
  const r = state.resume;

  const setField = (k: keyof ResumeData, v: string) =>
    onUpdate((prev) => ({ ...prev, resume: { ...prev.resume, [k]: v } }));

  const toggleCheck = (item: string) => {
    const turningDone = !state.checkedResume.includes(item);
    onUpdate((prev) => ({
      ...prev,
      checkedResume: prev.checkedResume.includes(item)
        ? prev.checkedResume.filter((x) => x !== item)
        : [...prev.checkedResume, item],
    }));
    if (turningDone) {
      onLogActivity({
        category: 'placement',
        label: `Resume check: ${item}`,
        detail: `${state.checkedResume.length + 1}/${RESUME_CHECKLIST.length} done`,
        matchKeywords: ['resume'],
      });
    }
  };

  const templates: { id: ResumeData['template']; label: string }[] = [
    { id: 'classic', label: 'Classic' },
    { id: 'modern', label: 'Modern' },
    { id: 'compact', label: 'Compact' },
  ];

  return (
    <div className="space-y-4">
      <div className="eh-no-print">
        <TabPillGlide
          value={view}
          onChange={setView}
          options={[
            { id: 'edit', label: 'Edit Form' },
            { id: 'preview', label: '1-Page Preview' },
            { id: 'checklist', label: `Checklist (${state.checkedResume.length}/${RESUME_CHECKLIST.length})` },
          ]}
        />
      </div>

      {view === 'edit' && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {templates.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setField('template', t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${
                  r.template === t.id ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(
              [
                ['fullName', 'Full Name', state.name || 'Your Name'],
                ['email', 'Email', 'you@college.edu'],
                ['phone', 'Phone', '+91 98XXXXXX10'],
                ['location', 'City, State', 'Hyderabad, India'],
                ['linkedin', 'LinkedIn URL', 'linkedin.com/in/you'],
                ['github', 'GitHub URL', 'github.com/you'],
              ] as const
            ).map(([k, label, ph]) => (
              <label key={k} className="block space-y-1">
                <span className="text-xs eh-muted">{label}</span>
                <input
                  value={r[k]}
                  onChange={(e) => setField(k, e.target.value)}
                  placeholder={ph}
                  className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
                />
              </label>
            ))}
          </div>
          {(
            [
              ['summary', 'Short Summary'],
              ['education', 'Education & CGPA'],
              ['skills', 'Technical Skills'],
              ['projects', 'Projects (Title — 1 line impact)'],
              ['experience', 'Internships / Experience (optional)'],
              ['achievements', 'Achievements & Activities'],
            ] as const
          ).map(([k, label]) => (
            <label key={k} className="block space-y-1">
              <span className="text-xs eh-muted">{label}</span>
              <textarea
                rows={2}
                value={r[k]}
                onChange={(e) => setField(k, e.target.value)}
                className="w-full rounded-xl eh-surface-2 p-3 text-sm outline-none focus:border-[var(--eh-accent)] resize-y"
              />
            </label>
          ))}
        </div>
      )}

      {view === 'preview' && (
        <div className="space-y-4">
          <div className="flex justify-end eh-no-print">
            <MagneticButton
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] px-4 rounded-xl eh-accent-bg text-xs font-semibold flex items-center gap-2"
            >
              <Printer size={15} /> Print / Save PDF
            </MagneticButton>
          </div>
          <div
            className={`eh-print-area bg-white text-neutral-900 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4 text-sm leading-relaxed ${
              r.template === 'compact' ? 'text-[12.5px] leading-snug space-y-3' : ''
            }`}
          >
            <div className={r.template === 'modern' ? 'border-b-2 border-emerald-600 pb-3' : 'border-b border-neutral-300 pb-3'}>
              <h3 className="text-2xl font-bold tracking-tight text-neutral-900">
                {r.fullName || state.name || 'Your Full Name'}
              </h3>
              <p className="text-xs text-neutral-600 mt-1">
                {[r.email, r.phone, r.location, r.linkedin, r.github].filter(Boolean).join(' · ') ||
                  'email@example.com · +91 · India'}
              </p>
            </div>
            {r.summary && (
              <section>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${r.template === 'modern' ? 'text-emerald-700' : 'text-neutral-700'}`}>Summary</h4>
                <p className="text-neutral-800 whitespace-pre-line">{r.summary}</p>
              </section>
            )}
            <section>
              <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${r.template === 'modern' ? 'text-emerald-700' : 'text-neutral-700'}`}>Education</h4>
              <p className="text-neutral-800 whitespace-pre-line">{r.education}</p>
            </section>
            <section>
              <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${r.template === 'modern' ? 'text-emerald-700' : 'text-neutral-700'}`}>Skills</h4>
              <p className="text-neutral-800">{r.skills}</p>
            </section>
            <section>
              <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${r.template === 'modern' ? 'text-emerald-700' : 'text-neutral-700'}`}>Projects</h4>
              <p className="text-neutral-800 whitespace-pre-line">{r.projects}</p>
            </section>
            {r.experience && (
              <section>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${r.template === 'modern' ? 'text-emerald-700' : 'text-neutral-700'}`}>Experience</h4>
                <p className="text-neutral-800 whitespace-pre-line">{r.experience}</p>
              </section>
            )}
            {r.achievements && (
              <section>
                <h4 className={`text-xs font-bold uppercase tracking-wider mb-1 ${r.template === 'modern' ? 'text-emerald-700' : 'text-neutral-700'}`}>Achievements</h4>
                <p className="text-neutral-800 whitespace-pre-line">{r.achievements}</p>
              </section>
            )}
          </div>
        </div>
      )}

      {view === 'checklist' && (
        <div className="divide-y eh-border rounded-2xl eh-surface-2 overflow-hidden">
          {RESUME_CHECKLIST.map((item) => {
            const done = state.checkedResume.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleCheck(item)}
                className="w-full text-left flex items-center gap-3 p-4 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              >
                {done ? <CheckSquare size={18} className="eh-accent-text shrink-0" /> : <Square size={18} className="eh-muted shrink-0" />}
                <span className={`text-sm ${done ? 'line-through eh-muted' : ''}`}>{item}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ---------- Resources (complete subject-specific directory, never hosted) ---------- */
const RESOURCE_TYPES = ['All', 'Textbook', 'Notes', 'Video', 'Course', 'Interactive', 'Lab', 'PYQ', 'Roadmap'] as const;

const ResourcesBody: React.FC<{
  branch: AppState['branch'];
  onLogActivity: Props['onLogActivity'];
  onOpenCourses: () => void;
}> = ({ branch, onLogActivity, onOpenCourses }) => {
  const subjects = ['All', ...Array.from(new Set(RESOURCE_LINKS.map((r) => r.subject)))];
  const [sub, setSub] = useState('All');
  const [resType, setResType] = useState<string>('All');
  const [onlyMine, setOnlyMine] = useState(false);
  const [search, setSearch] = useState('');
  const q = search.trim().toLowerCase();

  const rows = RESOURCE_LINKS.filter((r) => {
    if (sub !== 'All' && r.subject !== sub) return false;
    if (resType !== 'All' && r.type !== resType) return false;
    if (onlyMine && !r.branches.includes(branch) && !r.branches.includes('All')) return false;
    if (q && !`${r.title} ${r.source} ${r.type} ${r.subject} ${r.keywords.join(' ')}`.toLowerCase().includes(q)) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p className="text-xs eh-muted tabular-nums">
          {rows.length} of {RESOURCE_LINKS.length} verified free links across {subjects.length - 1} engineering subjects.
        </p>
        <button
          type="button"
          onClick={onOpenCourses}
          className="text-xs eh-accent-text font-medium hover:underline cursor-pointer whitespace-nowrap text-left sm:text-right"
        >
          Looking for free certs? Open Courses
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_190px_auto] gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search OS, Compiler, Thermo, VLSI, SQL…"
          className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
        />
        <select
          value={sub}
          onChange={(e) => setSub(e.target.value)}
          aria-label="Filter by subject"
          className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-xs outline-none"
        >
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s === 'All' ? 'All Subjects' : s}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setOnlyMine((v) => !v)}
          className={`min-h-[40px] px-3 rounded-xl text-xs font-medium whitespace-nowrap cursor-pointer border ${
            onlyMine ? 'eh-accent-bg border-transparent' : 'eh-surface-2 eh-border eh-muted'
          }`}
        >
          {onlyMine ? `Showing ${branch}` : `My Branch (${branch})`}
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto eh-no-scrollbar pb-1">
        {RESOURCE_TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setResType(t)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              resType === t ? 'eh-accent-bg' : 'eh-surface-2 eh-muted'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="p-6 rounded-2xl eh-surface-2 text-center text-sm eh-muted">
          No study resources match these filters. Try clearing your search or switching to All Subjects.
        </div>
      ) : (
        <div className="space-y-2.5">
          {rows.map((r) => (
            <a
              key={`${r.subject}-${r.title}`}
              href={safeExternalUrl(r.url) || '#'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                onLogActivity(
                  {
                    category: 'study',
                    label: `Opened resource: ${r.title}`,
                    detail: `${r.subject} · ${r.type}`,
                  },
                  { silent: true }
                )
              }
              className="flex items-center justify-between gap-3 p-4 rounded-2xl eh-surface-2 hover:border-[var(--eh-accent)]/50 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{r.title}</p>
                <p className="text-xs eh-muted mt-0.5">
                  {r.subject} · {r.source} · {r.type}
                </p>
              </div>
              <ExternalLink size={16} className="eh-muted shrink-0" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Hackathons, Scholarships, Placement Calendar ---------- */
const EventsBody: React.FC = () => {
  const [tab, setTab] = useState<'hackathons' | 'scholarships' | 'calendar'>('hackathons');
  return (
    <div className="space-y-4">
      <TabPillGlide
        value={tab}
        onChange={setTab}
        options={[
          { id: 'hackathons', label: 'Hackathons' },
          { id: 'scholarships', label: 'Scholarships' },
          { id: 'calendar', label: 'Placement Cal' },
        ]}
      />
      {tab === 'hackathons' && (
        <div className="space-y-2.5">
          {HACKATHONS.map((h) => (
            <a
              key={h.name}
              href={safeExternalUrl(h.url) || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl eh-surface-2 hover:border-[var(--eh-accent)]/50"
            >
              <div>
                <p className="text-sm font-medium">{h.name}</p>
                <p className="text-xs eh-muted mt-0.5">
                  {h.window} · {h.prize}
                </p>
              </div>
              <ExternalLink size={16} className="eh-muted shrink-0" />
            </a>
          ))}
        </div>
      )}
      {tab === 'scholarships' && (
        <div className="space-y-2.5">
          {SCHOLARSHIPS.map((s) => (
            <a
              key={s.name}
              href={safeExternalUrl(s.url) || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-2xl eh-surface-2 hover:border-[var(--eh-accent)]/50"
            >
              <div>
                <p className="text-sm font-medium">{s.name}</p>
                <p className="text-xs eh-muted mt-0.5">{s.who}</p>
              </div>
              <ExternalLink size={16} className="eh-muted shrink-0" />
            </a>
          ))}
        </div>
      )}
      {tab === 'calendar' && (
        <div className="divide-y eh-border rounded-2xl eh-surface-2 overflow-hidden">
          {PLACEMENT_CALENDAR.map((p) => (
            <div key={p.month} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
              <span className="font-mono text-xs eh-accent-text shrink-0 w-24">{p.month}</span>
              <div>
                <p className="text-sm font-medium">{p.title}</p>
                <p className="text-xs eh-muted mt-0.5">{p.note}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- Branch Roadmaps (All 12-week tracks + free study resources) ---------- */
const RoadmapsBody: React.FC<{
  state: AppState;
  onLogActivity: Props['onLogActivity'];
  onOpenQuiz: (quizId: string) => void;
}> = ({ state, onLogActivity, onOpenQuiz }) => {
  const keys = Object.keys(ROLE_ROADMAPS);
  const [role, setRole] = useState(keys[0]);
  const resPack = ROADMAP_RESOURCES[role];

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-2xl eh-surface-2 space-y-2">
        <h3 className="text-sm font-semibold">{YEAR_META[state.year].label} Plan ({state.branch})</h3>
        <ul className="space-y-1.5 text-sm eh-muted list-disc pl-5">
          {YEAR_META[state.year].milestones.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold">12-Week Target Role Roadmaps</h3>
        <div className="flex gap-2 overflow-x-auto eh-no-scrollbar">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setRole(k)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                role === k ? 'eh-accent-bg' : 'eh-surface-2 eh-muted hover:text-[var(--eh-text)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="divide-y eh-border rounded-2xl eh-surface-2 overflow-hidden">
          {ROLE_ROADMAPS[role].map((step) => (
            <div key={step} className="p-3.5 text-sm">{step}</div>
          ))}
        </div>

        {resPack && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold eh-muted uppercase tracking-wider">Free Study Resources for this Track</h4>
              <button
                type="button"
                onClick={() => onOpenQuiz(resPack.quizId)}
                className="text-xs eh-accent-text font-medium hover:underline cursor-pointer"
              >
                Practice track quiz
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {resPack.links.map((lk) => (
                <a
                  key={lk.label}
                  href={safeExternalUrl(lk.url) || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    onLogActivity(
                      {
                        category: 'study',
                        label: `Opened roadmap resource: ${lk.label}`,
                        detail: `${role} · ${lk.source}`,
                      },
                      { silent: true }
                    )
                  }
                  className="flex items-center justify-between gap-2 p-3 rounded-xl eh-surface-2 hover:border-[var(--eh-accent)]/50 border eh-border text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">{lk.label}</p>
                    <p className="text-[11px] eh-muted">{lk.source}</p>
                  </div>
                  <ExternalLink size={13} className="eh-muted shrink-0" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- Projects & GitHub/LinkedIn Checklist ---------- */
const ProjectsBody: React.FC<{
  state: AppState;
  onUpdate: Props['onUpdate'];
  onLogActivity: Props['onLogActivity'];
}> = ({ state, onUpdate, onLogActivity }) => {
  const toggleProfile = (item: string) => {
    const turningDone = !state.checkedProfiles.includes(item);
    onUpdate((prev) => ({
      ...prev,
      checkedProfiles: prev.checkedProfiles.includes(item)
        ? prev.checkedProfiles.filter((x) => x !== item)
        : [...prev.checkedProfiles, item],
    }));
    if (turningDone) {
      onLogActivity({
        category: 'prep',
        label: `Profile polish: ${item}`,
        detail: 'GitHub / LinkedIn',
        matchKeywords: ['github', 'linkedin', 'profile'],
      });
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold">Resume Project Ideas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROJECT_IDEAS.map((p) => (
            <div key={p.title} className="p-4 rounded-2xl eh-surface-2 space-y-1">
              <p className="text-xs eh-accent-text">{p.level}</p>
              <p className="text-sm font-semibold">{p.title}</p>
              <p className="text-xs eh-muted">{p.stack}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5">
        <h3 className="text-sm font-semibold">GitHub &amp; LinkedIn Checklist</h3>
        <div className="divide-y eh-border rounded-2xl eh-surface-2 overflow-hidden">
          {PROFILE_CHECKLIST.map((item) => {
            const done = state.checkedProfiles.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleProfile(item)}
                className="w-full text-left flex items-center gap-3 p-3.5 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
              >
                {done ? <CheckSquare size={18} className="eh-accent-text shrink-0" /> : <Square size={18} className="eh-muted shrink-0" />}
                <span className={`text-sm ${done ? 'line-through eh-muted' : ''}`}>{item}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ---------- Wellness ---------- */
const WellnessBody: React.FC = () => (
  <div className="space-y-3">
    <p className="text-xs eh-muted">Placements and exam seasons are stressful. Keep it steady.</p>
    {WELLNESS_TIPS.map((t, i) => (
      <div key={t} className="p-4 rounded-2xl eh-surface-2 flex gap-3">
        <span className="font-mono text-xs eh-accent-text mt-0.5">0{i + 1}</span>
        <p className="text-sm leading-relaxed">{t}</p>
      </div>
    ))}
  </div>
);

/* ---------- Career Toolkit (100% Free: ATS Check, Skill Adviser, Courses, Earn & Invest) ---------- */
const CareerToolkitBody: React.FC<{
  state: AppState;
  onUpdate: Props['onUpdate'];
  onLogActivity: Props['onLogActivity'];
  onOpenAdviser: () => void;
  onOpenQuiz: (quizId: string) => void;
}> = ({ state, onUpdate, onLogActivity, onOpenAdviser, onOpenQuiz }) => {
  const [sub, setSub] = useState<'ats' | 'adviser' | 'courses' | 'earn'>('ats');
  const [resText, setResText] = useState('');
  const [jdText, setJdText] = useState('');
  const [atsResult, setAtsResult] = useState<{ score: number; matched: string[]; missing: string[] } | null>(null);

  const runAts = () => {
    const jdKeys = extractKeywords(jdText).slice(0, 40);
    const resKeys = new Set(extractKeywords(resText));
    if (jdKeys.length === 0) return;
    const matched = jdKeys.filter((k) => resKeys.has(k));
    const missing = jdKeys.filter((k) => !resKeys.has(k));
    const score = Math.round((matched.length / jdKeys.length) * 100);
    setAtsResult({ score, matched, missing });
    onLogActivity({
      category: 'placement',
      label: `ATS resume scan (${score}%)`,
      detail: `${matched.length} matched`,
      matchKeywords: ['resume', 'ats'],
    });
  };

  return (
    <div className="space-y-4">
      <TabPillGlide
        value={sub}
        onChange={setSub}
        options={[
          { id: 'ats', label: 'ATS Check' },
          { id: 'adviser', label: 'Skill Adviser' },
          { id: 'courses', label: 'Courses' },
          { id: 'earn', label: 'Earn & Edu' },
        ]}
      />

      {sub === 'ats' && (
        <div className="space-y-3">
          <textarea
            rows={4}
            value={resText}
            onChange={(e) => setResText(e.target.value)}
            placeholder="Paste your resume text here…"
            className="w-full rounded-xl eh-surface-2 p-3 text-sm outline-none focus:border-[var(--eh-accent)]"
          />
          <textarea
            rows={4}
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Paste the job description here…"
            className="w-full rounded-xl eh-surface-2 p-3 text-sm outline-none focus:border-[var(--eh-accent)]"
          />
          <ProgressActionButton
            label="Analyze Match"
            workingLabel="Scanning keywords…"
            doneLabel="Scored"
            disabled={!resText.trim() || !jdText.trim()}
            onAction={runAts}
          />
          {atsResult && (
            <div className="p-4 rounded-2xl eh-surface-2 space-y-2">
              <p className="text-lg font-bold tabular-nums eh-accent-text">
                Keyword Match: {atsResult.score}%
              </p>
              <p className="text-xs eh-muted">
                Matched ({atsResult.matched.length}): {atsResult.matched.slice(0, 15).join(', ') || 'None'}
              </p>
              <p className="text-xs">
                <span className="font-medium">Missing ({atsResult.missing.length}):</span>{' '}
                <span className="eh-muted">{atsResult.missing.slice(0, 18).join(', ') || 'None'}</span>
              </p>
            </div>
          )}
        </div>
      )}

      {sub === 'adviser' && (
        <SkillAdviserTool
          state={state}
          onUpdate={onUpdate}
          onLogActivity={onLogActivity}
          onOpenQuiz={onOpenQuiz}
        />
      )}

      {sub === 'courses' && (
        <CoursesCertsTool
          onLogActivity={onLogActivity}
          onOpenAdviser={onOpenAdviser}
        />
      )}

      {sub === 'earn' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Earn as a Student (Realistic Ranges)</h4>
            {EARN_AND_INVEST.earning.map((e) => (
              <div key={e.idea} className="p-3.5 rounded-2xl eh-surface-2">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-medium">{e.idea}</p>
                  <span className="font-mono text-xs eh-accent-text shrink-0">{e.range}</span>
                </div>
                <p className="text-xs eh-muted mt-1">{e.note}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Basic Investing Education</h4>
            <p className="text-xs eh-muted">
              Education only — not financial advice. We do not recommend specific stocks, funds, or apps to buy.
            </p>
            {EARN_AND_INVEST.investing.map((item) => (
              <div key={item.title} className="p-3.5 rounded-2xl eh-surface-2">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs eh-muted mt-1">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------- Clean Community Share Link & Planned Study Rooms ---------- */
const ShareRoomsBody: React.FC<{ onToast: (m: string) => void }> = ({ onToast }) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = typeof window !== 'undefined' ? window.location.origin : 'https://engineers-hub.netlify.app';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        `Check out Engineers Hub — a 100% free toolkit for BTech students (AI news, skill adviser, aptitude/drive mock tests, offers, resume builder & job tracker): ${shareUrl}`
      );
      setCopied(true);
      onToast('Share link copied');
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast('Copy failed — share the site URL manually');
    }
  };

  return (
    <div className="space-y-4">
      <div className="p-5 rounded-2xl eh-surface-2 space-y-3">
        <h3 className="text-sm font-semibold">Share Engineers Hub with Classmates</h3>
        <p className="text-xs eh-muted">
          Every tool is free forever — no codes, no paywalls, no sign-up required to start practicing.
        </p>
        <div className="flex items-center justify-between gap-3 p-3 rounded-xl eh-surface border eh-border">
          <span className="font-mono text-xs truncate eh-accent-text">{shareUrl}</span>
          <button
            type="button"
            onClick={copy}
            className="min-h-[36px] px-3 rounded-lg eh-accent-bg text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy Link'}
          </button>
        </div>
      </div>

      <div className="p-5 rounded-2xl eh-surface-2 space-y-1">
        <h3 className="text-sm font-semibold">Group Study Rooms</h3>
        <p className="text-xs eh-muted">
          Planned for a future update: quiet 25-min Pomodoro rooms grouped by branch and exam season.
        </p>
      </div>
    </div>
  );
};
