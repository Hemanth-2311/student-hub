import React, { useState } from 'react';
import { CheckSquare, MoreVertical, Plus, Square, Trash2 } from 'lucide-react';
import type { AutoTrackOptions } from '../lib/autoTrack';
import { SUBJECT_SUGGESTIONS, uid } from '../lib/data';
import type { AppState } from '../types';
import { OriginMenu, VelocityTiltCard } from './Interactions';

export const SubjectsTab: React.FC<{
  state: AppState;
  query: string;
  onUpdate: (fn: (prev: AppState) => AppState) => void;
  onLogActivity: (opts: AutoTrackOptions) => void;
}> = ({ state, query, onUpdate, onLogActivity }) => {
  const [name, setName] = useState('');
  const [newItemMap, setNewItemMap] = useState<Record<string, string>>({});

  const suggestions = SUBJECT_SUGGESTIONS[state.branch].filter(
    (s) => !state.subjects.some((sub) => sub.name.toLowerCase() === s.toLowerCase())
  );

  const addSubject = (title: string) => {
    const clean = title.trim().slice(0, 70);
    if (!clean) return;
    onUpdate((prev) => ({
      ...prev,
      subjects: [
        ...prev.subjects,
        {
          id: uid('sub'),
          name: clean,
          notes: '',
          checklist: [
            { id: uid('ck'), text: 'Complete syllabus notes', done: false },
            { id: uid('ck'), text: 'Solve previous year paper', done: false },
          ],
        },
      ],
    }));
    setName('');
  };

  const q = query.trim().toLowerCase();
  const visible = state.subjects.filter((s) => !q || s.name.toLowerCase().includes(q) || s.notes.toLowerCase().includes(q));

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Subjects</h1>
        <p className="text-sm eh-muted">Add your college syllabus subjects with notes, checklists, and live progress.</p>
      </div>

      <div className="eh-surface rounded-2xl p-4 space-y-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            addSubject(name);
          }}
          className="flex gap-2"
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Add a subject (e.g. Operating Systems)…"
            maxLength={70}
            className="flex-1 min-h-[42px] rounded-xl eh-surface-2 px-3.5 text-sm outline-none focus:border-[var(--eh-accent)]"
          />
          <button
            type="submit"
            className="min-h-[42px] px-4 rounded-xl eh-accent-bg text-sm font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus size={16} /> Add
          </button>
        </form>

        {suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {suggestions.slice(0, 6).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addSubject(s)}
                className="px-3 py-1.5 rounded-xl eh-surface-2 text-xs eh-muted hover:text-[var(--eh-accent)] hover:border-[var(--eh-accent)]/40 cursor-pointer transition-colors"
              >
                + {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="eh-surface rounded-2xl p-8 text-center space-y-2">
          <p className="text-sm font-medium">No subjects added yet</p>
          <p className="text-xs eh-muted">Tap a suggestion above or type your own semester subject.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {visible.map((sub) => {
            const total = sub.checklist.length;
            const done = sub.checklist.filter((c) => c.done).length;
            const pct = total ? Math.round((done / total) * 100) : 0;
            const itemVal = newItemMap[sub.id] || '';

            return (
              <VelocityTiltCard key={sub.id} className="p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold truncate">{sub.name}</h2>
                    <p className="text-xs eh-muted tabular-nums mt-0.5">
                      {done}/{total} checklist done · {pct}%
                    </p>
                  </div>
                  <OriginMenu
                    trigger={<MoreVertical size={17} className="eh-muted" />}
                    items={[
                      {
                        label: 'Mark all complete',
                        onClick: () => {
                          onUpdate((prev) => ({
                            ...prev,
                            subjects: prev.subjects.map((x) =>
                              x.id === sub.id ? { ...x, checklist: x.checklist.map((c) => ({ ...c, done: true })) } : x
                            ),
                          }));
                          onLogActivity({
                            category: 'study',
                            label: `Finished subject: ${sub.name}`,
                            detail: `${sub.checklist.length} topics`,
                            matchKeywords: [sub.name, 'revision', 'exam'],
                          });
                        },
                      },
                      {
                        label: 'Delete subject',
                        danger: true,
                        onClick: () =>
                          onUpdate((prev) => ({
                            ...prev,
                            subjects: prev.subjects.filter((x) => x.id !== sub.id),
                          })),
                      },
                    ]}
                  />
                </div>

                <div className="h-2 rounded-full eh-surface-2 overflow-hidden">
                  <div
                    className="h-full eh-accent-bg rounded-full transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <textarea
                  rows={2}
                  value={sub.notes}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      subjects: prev.subjects.map((x) => (x.id === sub.id ? { ...x, notes: e.target.value } : x)),
                    }))
                  }
                  placeholder="Unit notes, important questions, exam weightage…"
                  className="w-full rounded-xl eh-surface-2 p-2.5 text-xs outline-none focus:border-[var(--eh-accent)] resize-y"
                />

                <div className="space-y-1.5">
                  {sub.checklist.map((ck) => (
                    <div key={ck.id} className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const turningDone = !ck.done;
                          onUpdate((prev) => ({
                            ...prev,
                            subjects: prev.subjects.map((x) =>
                              x.id === sub.id
                                ? {
                                    ...x,
                                    checklist: x.checklist.map((c) =>
                                      c.id === ck.id ? { ...c, done: !c.done } : c
                                    ),
                                  }
                                : x
                            ),
                          }));
                          if (turningDone) {
                            onLogActivity({
                              category: 'study',
                              label: `Studied: ${ck.text}`,
                              detail: sub.name,
                              matchKeywords: [ck.text, sub.name],
                            });
                          }
                        }}
                        className="flex items-center gap-2 text-left text-xs min-w-0 cursor-pointer py-1"
                      >
                        {ck.done ? (
                          <CheckSquare size={15} className="eh-accent-text shrink-0" />
                        ) : (
                          <Square size={15} className="eh-muted shrink-0" />
                        )}
                        <span className={ck.done ? 'line-through eh-muted truncate' : 'truncate'}>{ck.text}</span>
                      </button>
                      <button
                        type="button"
                        aria-label="Remove checklist item"
                        onClick={() =>
                          onUpdate((prev) => ({
                            ...prev,
                            subjects: prev.subjects.map((x) =>
                              x.id === sub.id ? { ...x, checklist: x.checklist.filter((c) => c.id !== ck.id) } : x
                            ),
                          }))
                        }
                        className="eh-muted hover:text-red-500 p-1 cursor-pointer"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!itemVal.trim()) return;
                    onUpdate((prev) => ({
                      ...prev,
                      subjects: prev.subjects.map((x) =>
                        x.id === sub.id
                          ? {
                              ...x,
                              checklist: [...x.checklist, { id: uid('ck'), text: itemVal.trim().slice(0, 80), done: false }],
                            }
                          : x
                      ),
                    }));
                    setNewItemMap((m) => ({ ...m, [sub.id]: '' }));
                  }}
                  className="flex gap-2 pt-1"
                >
                  <input
                    value={itemVal}
                    onChange={(e) => setNewItemMap((m) => ({ ...m, [sub.id]: e.target.value }))}
                    placeholder="Add exam topic…"
                    maxLength={80}
                    className="flex-1 min-h-[36px] rounded-xl eh-surface-2 px-3 text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[36px] px-3 rounded-xl eh-surface-2 text-xs font-medium hover:text-[var(--eh-accent)] cursor-pointer"
                  >
                    + Topic
                  </button>
                </form>
              </VelocityTiltCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
