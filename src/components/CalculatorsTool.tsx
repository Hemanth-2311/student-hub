import React, { useEffect, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { uid } from '../lib/data';
import { TabPillGlide } from './Interactions';

interface SgpaRow {
  id: string;
  name: string;
  credits: string;
  grade: number;
}

const GRADES: { label: string; pts: number }[] = [
  { label: 'O (10)', pts: 10 },
  { label: 'A+ (9)', pts: 9 },
  { label: 'A (8)', pts: 8 },
  { label: 'B+ (7)', pts: 7 },
  { label: 'B (6)', pts: 6 },
  { label: 'C (5)', pts: 5 },
  { label: 'P (4)', pts: 4 },
  { label: 'F (0)', pts: 0 },
];

const CALC_STORAGE = 'eh_student_calcs_v1';

export const CalculatorsTool: React.FC = () => {
  const [mode, setMode] = useState<'attendance' | 'sgpa' | 'cgpa'>('attendance');

  // Attendance
  const [attended, setAttended] = useState('42');
  const [totalHeld, setTotalHeld] = useState('50');
  const [targetPct, setTargetPct] = useState(75);

  // SGPA
  const [rows, setRows] = useState<SgpaRow[]>([
    { id: 'r1', name: 'Core Subject 1', credits: '4', grade: 9 },
    { id: 'r2', name: 'Core Subject 2', credits: '4', grade: 8 },
    { id: 'r3', name: 'Core Subject 3', credits: '3', grade: 9 },
    { id: 'r4', name: 'Lab / Practical', credits: '2', grade: 10 },
  ]);

  // CGPA
  const [prevCgpa, setPrevCgpa] = useState('8.0');
  const [prevCredits, setPrevCredits] = useState('80');
  const [currSgpa, setCurrSgpa] = useState('8.6');
  const [currCredits, setCurrCredits] = useState('22');
  const [formula, setFormula] = useState<'aicte' | 'cbse' | 'linear'>('aicte');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CALC_STORAGE);
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p.attended) setAttended(String(p.attended));
      if (p.totalHeld) setTotalHeld(String(p.totalHeld));
      if (typeof p.targetPct === 'number') setTargetPct(p.targetPct);
      if (Array.isArray(p.rows) && p.rows.length > 0) setRows(p.rows);
      if (p.prevCgpa) setPrevCgpa(String(p.prevCgpa));
      if (p.prevCredits) setPrevCredits(String(p.prevCredits));
      if (p.currSgpa) setCurrSgpa(String(p.currSgpa));
      if (p.currCredits) setCurrCredits(String(p.currCredits));
      if (p.formula === 'aicte' || p.formula === 'cbse' || p.formula === 'linear') setFormula(p.formula);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        CALC_STORAGE,
        JSON.stringify({ attended, totalHeld, targetPct, rows, prevCgpa, prevCredits, currSgpa, currCredits, formula })
      );
    } catch {
      // ignore storage errors
    }
  }, [attended, totalHeld, targetPct, rows, prevCgpa, prevCredits, currSgpa, currCredits, formula]);

  /* --- Attendance math --- */
  const a = Math.max(0, Number(attended) || 0);
  const t = Math.max(0, Number(totalHeld) || 0);
  const validAtt = t > 0 && a <= t;
  const curAttPct = t > 0 ? (a / t) * 100 : 0;
  const ratio = targetPct / 100;

  let attStatus = 'Enter valid attended & total classes.';
  let attGood = true;
  if (validAtt) {
    if (curAttPct >= targetPct) {
      const canSkip = Math.floor(a / ratio - t);
      attGood = true;
      attStatus =
        canSkip > 0
          ? `Safe zone — you can miss up to ${canSkip} next class${canSkip === 1 ? '' : 'es'} and stay at or above ${targetPct}%.`
          : `Right on the line — attend the next class to stay above ${targetPct}%.`;
    } else {
      attGood = false;
      const needed = ratio < 1 ? Math.ceil((ratio * t - a) / (1 - ratio)) : 0;
      attStatus = `Attend the next ${Math.max(1, needed)} consecutive class${needed === 1 ? '' : 'es'} to reach ${targetPct}%.`;
    }
  } else if (a > t) {
    attGood = false;
    attStatus = 'Attended classes cannot exceed total classes held.';
  }

  /* --- SGPA math --- */
  const totalCr = rows.reduce((acc, r) => acc + Math.max(0, Number(r.credits) || 0), 0);
  const weighted = rows.reduce((acc, r) => acc + Math.max(0, Number(r.credits) || 0) * r.grade, 0);
  const sgpa = totalCr > 0 ? weighted / totalCr : 0;

  /* --- CGPA math --- */
  const pC = Math.max(0, Number(prevCgpa) || 0);
  const pCr = Math.max(0, Number(prevCredits) || 0);
  const cS = Math.max(0, Number(currSgpa) || 0);
  const cCr = Math.max(0, Number(currCredits) || 0);
  const sumCr = pCr + cCr;
  const nextCgpa = sumCr > 0 ? (pC * pCr + cS * cCr) / sumCr : 0;

  const toPercent = (g: number) => {
    const val = formula === 'aicte' ? (g - 0.75) * 10 : formula === 'cbse' ? g * 9.5 : g * 10;
    return Math.max(0, Math.min(100, val));
  };

  return (
    <div className="space-y-4">
      <TabPillGlide
        value={mode}
        onChange={setMode}
        options={[
          { id: 'attendance', label: 'Attendance' },
          { id: 'sgpa', label: 'SGPA Calc' },
          { id: 'cgpa', label: 'CGPA & %' },
        ]}
      />

      {mode === 'attendance' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="space-y-1">
              <span className="text-xs eh-muted">Classes Attended</span>
              <input
                type="number"
                min={0}
                value={attended}
                onChange={(e) => setAttended(e.target.value)}
                className="w-full min-h-[42px] rounded-xl eh-surface-2 px-3 text-sm font-mono tabular-nums outline-none focus:border-[var(--eh-accent)]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs eh-muted">Total Classes Held</span>
              <input
                type="number"
                min={0}
                value={totalHeld}
                onChange={(e) => setTotalHeld(e.target.value)}
                className="w-full min-h-[42px] rounded-xl eh-surface-2 px-3 text-sm font-mono tabular-nums outline-none focus:border-[var(--eh-accent)]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs eh-muted">Required Target</span>
              <select
                value={targetPct}
                onChange={(e) => setTargetPct(Number(e.target.value))}
                className="w-full min-h-[42px] rounded-xl eh-surface-2 px-3 text-sm outline-none focus:border-[var(--eh-accent)]"
              >
                <option value={65}>65% (Medical / condonation)</option>
                <option value={75}>75% (Standard Indian colleges)</option>
                <option value={80}>80% (Strict dept rule)</option>
                <option value={85}>85% (Honours / autonomy)</option>
              </select>
            </label>
          </div>

          <div className="p-5 rounded-2xl eh-surface-2 space-y-2">
            <p className="text-xs eh-muted">Current Attendance</p>
            <p className={`text-4xl font-bold font-display tabular-nums ${validAtt ? (attGood ? 'eh-accent-text' : 'text-amber-500') : 'eh-muted'}`}>
              {validAtt ? `${curAttPct.toFixed(1)}%` : '—'}
            </p>
            <div className="h-2 rounded-full eh-surface overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${attGood ? 'eh-accent-bg' : 'bg-amber-500'}`}
                style={{ width: `${Math.min(100, Math.max(0, curAttPct))}%` }}
              />
            </div>
            <p className="text-sm leading-relaxed pt-1">{attStatus}</p>
          </div>
        </div>
      )}

      {mode === 'sgpa' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl eh-surface-2 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs eh-muted">Estimated SGPA (10-pt CBCS)</p>
              <p className="text-3xl font-bold font-display tabular-nums eh-accent-text">
                {sgpa.toFixed(2)}
              </p>
            </div>
            <div className="text-right text-xs eh-muted font-mono tabular-nums space-y-0.5">
              <p>{totalCr} credits</p>
              <p>≈ {toPercent(sgpa).toFixed(1)}%</p>
            </div>
          </div>

          <div className="space-y-2">
            {rows.map((r) => (
              <div key={r.id} className="grid grid-cols-[1fr_76px_96px_36px] gap-2 items-center">
                <input
                  value={r.name}
                  onChange={(e) =>
                    setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, name: e.target.value } : x)))
                  }
                  placeholder="Subject"
                  className="min-h-[38px] rounded-xl eh-surface-2 px-3 text-xs outline-none"
                />
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={0.5}
                  value={r.credits}
                  onChange={(e) =>
                    setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, credits: e.target.value } : x)))
                  }
                  aria-label="Credits"
                  className="min-h-[38px] rounded-xl eh-surface-2 px-2 text-xs font-mono text-center outline-none"
                />
                <select
                  value={r.grade}
                  onChange={(e) =>
                    setRows((prev) => prev.map((x) => (x.id === r.id ? { ...x, grade: Number(e.target.value) } : x)))
                  }
                  aria-label="Grade"
                  className="min-h-[38px] rounded-xl eh-surface-2 px-2 text-xs outline-none"
                >
                  {GRADES.map((g) => (
                    <option key={g.pts} value={g.pts}>
                      {g.label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  aria-label="Remove row"
                  onClick={() => setRows((prev) => (prev.length > 1 ? prev.filter((x) => x.id !== r.id) : prev))}
                  className="min-h-[38px] rounded-xl eh-surface-2 flex items-center justify-center eh-muted hover:text-red-500 cursor-pointer"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              setRows((prev) => [
                ...prev,
                { id: uid('sg'), name: `Subject ${prev.length + 1}`, credits: '3', grade: 8 },
              ])
            }
            className="min-h-[38px] px-4 rounded-xl eh-surface-2 text-xs font-semibold flex items-center gap-1.5 hover:text-[var(--eh-accent)] cursor-pointer"
          >
            <Plus size={14} /> Add Subject
          </button>
        </div>
      )}

      {mode === 'cgpa' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="text-xs eh-muted">Previous CGPA</span>
              <input
                type="number"
                step={0.01}
                min={0}
                max={10}
                value={prevCgpa}
                onChange={(e) => setPrevCgpa(e.target.value)}
                className="w-full min-h-[42px] rounded-xl eh-surface-2 px-3 text-sm font-mono tabular-nums outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs eh-muted">Previous Total Credits</span>
              <input
                type="number"
                min={0}
                value={prevCredits}
                onChange={(e) => setPrevCredits(e.target.value)}
                className="w-full min-h-[42px] rounded-xl eh-surface-2 px-3 text-sm font-mono tabular-nums outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs eh-muted">This Semester SGPA</span>
              <input
                type="number"
                step={0.01}
                min={0}
                max={10}
                value={currSgpa}
                onChange={(e) => setCurrSgpa(e.target.value)}
                className="w-full min-h-[42px] rounded-xl eh-surface-2 px-3 text-sm font-mono tabular-nums outline-none"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs eh-muted">This Semester Credits</span>
              <input
                type="number"
                min={0}
                value={currCredits}
                onChange={(e) => setCurrCredits(e.target.value)}
                className="w-full min-h-[42px] rounded-xl eh-surface-2 px-3 text-sm font-mono tabular-nums outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs eh-muted">University Conversion Formula</span>
            <select
              value={formula}
              onChange={(e) => setFormula(e.target.value as 'aicte' | 'cbse' | 'linear')}
              className="w-full min-h-[40px] rounded-xl eh-surface-2 px-3 text-xs outline-none"
            >
              <option value="aicte">AICTE / VTU / JNTU: (CGPA − 0.75) × 10</option>
              <option value="cbse">General / CBSE style: CGPA × 9.5</option>
              <option value="linear">Direct 10-point: CGPA × 10</option>
            </select>
          </label>

          <div className="p-5 rounded-2xl eh-surface-2 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs eh-muted">Updated Cumulative CGPA</p>
              <p className="text-4xl font-bold font-display tabular-nums eh-accent-text">
                {nextCgpa.toFixed(2)}
              </p>
              <p className="text-[11px] eh-muted mt-1">Total credits: {sumCr}</p>
            </div>
            <div className="text-right">
              <p className="text-xs eh-muted">Approx %</p>
              <p className="text-2xl font-bold font-mono tabular-nums">
                {toPercent(nextCgpa).toFixed(1)}%
              </p>
            </div>
          </div>

          <p className="text-[11px] eh-muted">
            Note: Always verify your university’s official CGPA-to-percentage conversion certificate formula before filling placement or GATE forms.
          </p>
        </div>
      )}
    </div>
  );
};
