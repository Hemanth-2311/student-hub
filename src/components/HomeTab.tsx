import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Calculator,
  Calendar,
  Check,
  ClipboardList,
  Code2,
  Compass,
  FileText,
  Flame,
  FolderGit2,
  HeartPulse,
  Landmark,
  Layers,
  MessageSquare,
  Newspaper,
  Plus,
  Share2,
  Shield,
  Target,
  Timer,
  Trash2,
  Trophy,
  Wrench,
} from 'lucide-react';
import { computeReadiness, DAILY_AI_NEWS, daysLeft, todayISO, uid, YEAR_META } from '../lib/data';
import type { AppState, TaskItem } from '../types';
import { AutoTrackerCard } from './AutoTrackerCard';
import { VelocityTiltCard } from './Interactions';
import type { StoryId } from './StoryModal';

const STORIES: {
  id: StoryId;
  label: string;
  keywords: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}[] = [
  { id: 'ainews', label: 'AI News', keywords: 'ai news llm models agents updates', icon: Newspaper },
  { id: 'dsa', label: 'DSA', keywords: 'dsa coding leetcode arrays dp trees graphs sql', icon: Code2 },
  { id: 'cards', label: 'Cards', keywords: 'flashcards revision formulas memory recall', icon: Layers },
  { id: 'courses', label: 'Certs', keywords: 'free courses certifications badges nptel cs50', icon: Award },
  { id: 'tests', label: 'Tests', keywords: 'mock test quiz aptitude reasoning gate tcs', icon: Trophy },
  { id: 'adviser', label: 'Adviser', keywords: 'role company skillset adviser amazon zoho tcs', icon: Target },
  { id: 'resources', label: 'Study', keywords: 'study resources textbooks notes labs pyq ostep', icon: BookOpen },
  { id: 'calculators', label: 'Calcs', keywords: 'cgpa sgpa attendance percentage calculator', icon: Calculator },
  { id: 'templates', label: 'Docs', keywords: 'templates cold email referral leave letter', icon: ClipboardList },
  { id: 'govt', label: 'Govt', keywords: 'govt gate isro drdo barc digilocker nsp ssc rrb', icon: Landmark },
  { id: 'timer', label: 'Focus', keywords: 'pomodoro focus timer deep work 25 min', icon: Timer },
  { id: 'interviews', label: 'Mocks', keywords: 'mock interview questions hr star sql oop', icon: MessageSquare },
  { id: 'resume', label: 'Resume', keywords: 'resume builder pdf cv ats template', icon: FileText },
  { id: 'events', label: 'Drives', keywords: 'hackathons scholarships placement calendar sih', icon: Calendar },
  { id: 'roadmaps', label: 'Maps', keywords: 'roadmap 12 week plan sde data embedded gate', icon: Compass },
  { id: 'projects', label: 'Projects', keywords: 'projects github linkedin portfolio checklist', icon: FolderGit2 },
  { id: 'wellness', label: 'Calm', keywords: 'stress wellness sleep tips exam', icon: HeartPulse },
  { id: 'toolkit', label: 'Toolkit', keywords: 'ats scanner keyword match earn investing', icon: Wrench },
  { id: 'share', label: 'Share', keywords: 'share link study rooms friends', icon: Share2 },
];

export const HomeTab: React.FC<{
  state: AppState;
  query: string;
  onOpenStory: (id: StoryId, opts?: { quizId?: string; adviserMode?: 'role' | 'company'; adviserId?: string }) => void;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onCompleteTask: (id: string) => void;
}> = ({ state, query, onOpenStory, onUpdate, onCompleteTask }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDate, setTaskDate] = useState(todayISO());
  const [taskKind, setTaskKind] = useState<TaskItem['kind']>('deadline');
  const [slotDay, setSlotDay] = useState('Mon');
  const [slotTime, setSlotTime] = useState('18:00');
  const [slotLabel, setSlotLabel] = useState('');

  const readiness = computeReadiness(state);
  const yearMeta = YEAR_META[state.year];

  const q = query.trim().toLowerCase();
  const filteredTasks = state.tasks.filter((t) => !q || t.title.toLowerCase().includes(q));
  const matchedTools = q
    ? STORIES.filter(
        (s) => s.label.toLowerCase().includes(q) || s.keywords.includes(q)
      )
    : [];

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const iso = d.toISOString().slice(0, 10);
    return {
      iso,
      letter: d.toLocaleDateString('en-IN', { weekday: 'narrow' }),
      done: state.streak.weekDots.includes(iso),
    };
  });

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    onUpdate((prev) => ({
      ...prev,
      tasks: [
        { id: uid('tsk'), title: taskTitle.trim().slice(0, 100), dueDate: taskDate, kind: taskKind, done: false },
        ...prev.tasks,
      ],
    }));
    setTaskTitle('');
  };

  const addSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slotLabel.trim()) return;
    onUpdate((prev) => ({
      ...prev,
      timetable: [...prev.timetable, { id: uid('tt'), day: slotDay, time: slotTime, label: slotLabel.trim().slice(0, 50) }],
    }));
    setSlotLabel('');
  };

  const upcomingCount = state.tasks.filter((t) => !t.done && daysLeft(t.dueDate) <= 3).length;
  const topNews = DAILY_AI_NEWS.slice(0, 2);

  return (
    <div className="space-y-5">
      {/* Stories-style row of round icons */}
      <section aria-label="Quick tools" className="flex gap-3 overflow-x-auto eh-no-scrollbar pb-1 -mx-1 px-1">
        {STORIES.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onOpenStory(s.id)}
              className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group min-w-[60px]"
            >
              <span className="p-[2px] rounded-full eh-story-ring transition-transform duration-150 group-hover:scale-105 group-active:scale-95">
                <span className="w-13 h-13 rounded-full bg-[var(--eh-surface)] flex items-center justify-center border-2 border-[var(--eh-bg)]">
                  <Icon size={20} className="eh-accent-text" />
                </span>
              </span>
              <span className="text-[11px] font-medium eh-muted group-hover:text-[var(--eh-text)] whitespace-nowrap">
                {s.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* Instant Quick-Tool Launcher when user searches */}
      {q && (
        <section aria-label="Search results" className="eh-surface rounded-2xl p-4 space-y-2.5">
          <p className="text-xs eh-muted">
            {matchedTools.length > 0
              ? `Matching tools for “${query.trim()}”`
              : `No quick tools match “${query.trim()}” — showing matching tasks below`}
          </p>
          {matchedTools.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {matchedTools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onOpenStory(tool.id)}
                    className="min-h-[38px] px-3.5 rounded-xl eh-surface-2 border eh-border hover:border-[var(--eh-accent)] text-xs font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Icon size={14} className="eh-accent-text" />
                    {tool.label}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Greeting + Year Plan Focus */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Hey {state.name || 'Engineer'}
          </h1>
          <p className="text-sm eh-muted">
            {yearMeta.label} · {state.branch} · {yearMeta.focus}
            {upcomingCount > 0 ? ` · ${upcomingCount} due soon` : ''}
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenStory('tests')}
            className="min-h-[38px] px-3.5 rounded-xl eh-accent-bg text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            Start Mock Test
          </button>
          <button
            type="button"
            onClick={() => onOpenStory('adviser', { adviserMode: 'company' })}
            className="min-h-[38px] px-3.5 rounded-xl eh-surface-2 text-xs font-medium cursor-pointer hover:border-[var(--eh-accent)] whitespace-nowrap"
          >
            Skill Adviser
          </button>
        </div>
      </section>

      {/* Desktop 2-col: Full Readiness Score & Daily Streak */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <VelocityTiltCard className="p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs eh-muted">Readiness Score</p>
              <p className="text-4xl font-bold font-display tabular-nums mt-1 eh-accent-text">
                {readiness.score}
                <span className="text-base eh-muted font-normal"> / 100</span>
              </p>
              <p className="text-xs eh-muted mt-1 tabular-nums">
                {state.subjects.reduce((a, s) => a + s.checklist.filter((c) => c.done).length, 0)} checks ·{' '}
                {state.testHistory.length} tests · {state.solvedDsaIds.length} DSA ·{' '}
                {Object.values(state.flashcardStatus).filter((v) => v === 'known').length} cards ·{' '}
                {state.jobs.filter((j) => j.status !== 'Saved').length} applied
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenStory('toolkit')}
              className="min-h-[34px] px-2.5 rounded-lg eh-surface-2 text-xs font-medium cursor-pointer hover:border-[var(--eh-accent)] whitespace-nowrap"
            >
              ATS Check
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2 border-t eh-border">
            {readiness.breakdown.map((b) => (
              <div key={b.label} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="eh-muted truncate">{b.label}</span>
                  <span className="font-mono tabular-nums">{b.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full eh-surface-2 overflow-hidden">
                  <div
                    className="h-full eh-accent-bg rounded-full transition-all duration-300"
                    style={{ width: `${b.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </VelocityTiltCard>

        <VelocityTiltCard className="p-5 flex flex-col justify-between gap-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs eh-muted">Daily Streak</p>
              <div className="flex items-center gap-2 mt-1">
                <Flame size={26} className="eh-accent-text" />
                <span className="text-4xl font-bold font-display tabular-nums">
                  {state.streak.count}
                </span>
                <span className="text-sm eh-muted">day{state.streak.count === 1 ? '' : 's'}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="inline-flex items-center gap-1 text-xs font-medium eh-muted">
                <Shield size={14} className="eh-accent-text" />
                <span className="tabular-nums">{state.streak.freezes}/2 freezes</span>
              </div>
              <p className="text-[11px] eh-muted mt-0.5">Earn 1 every 7 days</p>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 pt-2 border-t eh-border">
            {last7.map((d) => (
              <div key={d.iso} className="flex flex-col items-center gap-1.5">
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                    d.done ? 'eh-accent-bg' : 'eh-surface-2 eh-muted'
                  }`}
                >
                  {d.done ? <Check size={14} /> : d.letter}
                </span>
                <span className="text-[10px] eh-muted">{d.letter}</span>
              </div>
            ))}
          </div>
          <p className="text-xs eh-muted">
            Finish any task, mock test, or 25-min Focus timer to keep your streak alive.
          </p>
        </VelocityTiltCard>
      </div>

      {/* Compact Daily AI News preview strip */}
      <VelocityTiltCard className="p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Daily AI &amp; Dev News</h2>
          <button
            type="button"
            onClick={() => onOpenStory('ainews')}
            className="text-xs eh-accent-text cursor-pointer hover:underline whitespace-nowrap"
          >
            Read all ({DAILY_AI_NEWS.length})
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {topNews.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenStory('ainews')}
              className="text-left p-3.5 rounded-xl eh-surface-2 hover:border-[var(--eh-accent)]/40 border eh-border transition-colors cursor-pointer space-y-1"
            >
              <p className="text-[11px] eh-muted font-mono tabular-nums">
                {item.date} · {item.category} · {item.source}
              </p>
              <p className="text-sm font-medium leading-snug">{item.title}</p>
            </button>
          ))}
        </div>
      </VelocityTiltCard>

      {/* Auto-Tracked Study, Prep & Placement Activity */}
      <AutoTrackerCard
        state={state}
        onToggleAutoTasks={() =>
          onUpdate((p) => ({ ...p, autoTrackTasks: !p.autoTrackTasks }))
        }
        onClearLog={() => onUpdate((p) => ({ ...p, activityLog: [] }))}
      />

      {/* Year Milestones + Tasks & Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <VelocityTiltCard className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">{yearMeta.label} Priorities</h2>
            <button
              type="button"
              onClick={() => onOpenStory('roadmaps')}
              className="text-xs eh-accent-text cursor-pointer hover:underline"
            >
              12-week roadmaps
            </button>
          </div>
          <ul className="space-y-2.5 text-sm">
            {yearMeta.milestones.map((m, i) => (
              <li key={m} className="flex items-start gap-3">
                <span className="font-mono text-xs eh-accent-text mt-0.5">0{i + 1}</span>
                <span className="leading-snug">{m}</span>
              </li>
            ))}
          </ul>
        </VelocityTiltCard>

        <VelocityTiltCard className="p-5 space-y-3">
          <h2 className="text-base font-semibold">Tasks &amp; Deadlines</h2>
          <form onSubmit={addTask} className="flex flex-col sm:flex-row gap-2">
            <input
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Add exam or deadline…"
              maxLength={100}
              className="flex-1 min-h-[40px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
            />
            <div className="flex gap-2">
              <input
                type="date"
                value={taskDate}
                onChange={(e) => setTaskDate(e.target.value)}
                aria-label="Due date"
                className="min-h-[40px] rounded-xl eh-surface-2 px-2 text-xs outline-none"
              />
              <select
                value={taskKind}
                onChange={(e) => setTaskKind(e.target.value as TaskItem['kind'])}
                aria-label="Task type"
                className="min-h-[40px] rounded-xl eh-surface-2 px-2 text-xs outline-none"
              >
                <option value="deadline">Deadline</option>
                <option value="exam">Exam</option>
                <option value="study">Study</option>
                <option value="application">App</option>
              </select>
              <button
                type="submit"
                aria-label="Add task"
                className="min-h-[40px] min-w-[40px] rounded-xl eh-accent-bg flex items-center justify-center cursor-pointer"
              >
                <Plus size={18} />
              </button>
            </div>
          </form>

          <div className="divide-y eh-border max-h-60 overflow-y-auto pr-1">
            {filteredTasks.length === 0 && (
              <p className="text-xs eh-muted py-4 text-center">No tasks match yet. Add your next exam or application deadline.</p>
            )}
            {filteredTasks.map((t) => {
              const dl = daysLeft(t.dueDate);
              const urgent = !t.done && dl <= 2;
              return (
                <div key={t.id} className="flex items-center justify-between gap-2 py-2.5">
                  <button
                    type="button"
                    onClick={() => onCompleteTask(t.id)}
                    className="flex items-center gap-2.5 text-left min-w-0 cursor-pointer"
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        t.done ? 'eh-accent-bg border-transparent' : 'eh-border'
                      }`}
                    >
                      {t.done && <Check size={12} />}
                    </span>
                    <div className="min-w-0">
                      <p className={`text-sm truncate ${t.done ? 'line-through eh-muted' : ''}`}>{t.title}</p>
                      <p className={`text-[11px] tabular-nums ${urgent ? 'text-amber-500' : 'eh-muted'}`}>
                        {t.kind} · {t.dueDate} · {dl < 0 ? `${Math.abs(dl)}d overdue` : dl === 0 ? 'Today' : `${dl}d left`}
                        {t.done && t.autoCompleted ? ' · Auto-tracked' : ''}
                      </p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate((p) => ({ ...p, tasks: p.tasks.filter((x) => x.id !== t.id) }))}
                    aria-label="Delete task"
                    className="eh-muted hover:text-red-500 p-1.5 cursor-pointer shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </VelocityTiltCard>
      </div>

      {/* Timetable & Quick Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <VelocityTiltCard className="p-5 space-y-3">
          <h2 className="text-base font-semibold">Weekly Timetable</h2>
          <form onSubmit={addSlot} className="flex flex-wrap gap-2">
            <select
              value={slotDay}
              onChange={(e) => setSlotDay(e.target.value)}
              className="min-h-[38px] rounded-xl eh-surface-2 px-2 text-xs outline-none"
            >
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
            <input
              type="time"
              value={slotTime}
              onChange={(e) => setSlotTime(e.target.value)}
              className="min-h-[38px] rounded-xl eh-surface-2 px-2 text-xs outline-none"
            />
            <input
              value={slotLabel}
              onChange={(e) => setSlotLabel(e.target.value)}
              placeholder="Class or study block"
              maxLength={50}
              className="flex-1 min-w-[120px] min-h-[38px] rounded-xl eh-surface-2 px-3 text-xs outline-none"
            />
            <button
              type="submit"
              aria-label="Add timetable slot"
              className="min-h-[38px] px-3 rounded-xl eh-accent-bg text-xs font-semibold cursor-pointer"
            >
              Add
            </button>
          </form>
          <div className="divide-y eh-border">
            {state.timetable.map((slot) => (
              <div key={slot.id} className="flex items-center justify-between py-2 text-sm gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs eh-accent-text shrink-0 w-18">
                    {slot.day} {slot.time}
                  </span>
                  <span className="truncate">{slot.label}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onUpdate((p) => ({ ...p, timetable: p.timetable.filter((s) => s.id !== slot.id) }))}
                  aria-label="Remove slot"
                  className="eh-muted hover:text-red-500 p-1 cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </VelocityTiltCard>

        <VelocityTiltCard className="p-5 space-y-3">
          <h2 className="text-base font-semibold">Quick Notes</h2>
          <textarea
            rows={6}
            value={state.quickNotes}
            onChange={(e) => onUpdate((p) => ({ ...p, quickNotes: e.target.value }))}
            placeholder="Exam hints, formulas, interview reminders…"
            className="w-full rounded-xl eh-surface-2 p-3 text-sm leading-relaxed outline-none focus:border-[var(--eh-accent)] resize-y"
          />
        </VelocityTiltCard>
      </div>
    </div>
  );
};
