import React, { useEffect, useRef, useState } from 'react';
import { Heart, Search, Sun, Moon, X } from 'lucide-react';

/** 1. Toggle Squash — theme switch with springy squash animation */
export const ThemeToggleSquash: React.FC<{ dark: boolean; onToggle: () => void }> = ({ dark, onToggle }) => {
  const [anim, setAnim] = useState(false);
  const handle = () => {
    setAnim(false);
    requestAnimationFrame(() => setAnim(true));
    onToggle();
  };
  return (
    <button
      type="button"
      onClick={handle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className={`eh-surface-2 min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--eh-accent)] ${
        anim ? 'eh-animate-squash' : ''
      }`}
    >
      {dark ? <Sun size={18} className="eh-accent-text" /> : <Moon size={18} />}
    </button>
  );
};

/** 2. Hold to Confirm — press & hold for destructive actions like reset */
export const HoldToConfirmButton: React.FC<{
  label: string;
  holdingLabel?: string;
  durationMs?: number;
  onConfirm: () => void;
  className?: string;
}> = ({ label, holdingLabel = 'Keep holding…', durationMs = 1200, onConfirm, className = '' }) => {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const stop = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    setHolding(false);
    setProgress(0);
  };

  const start = () => {
    setHolding(true);
    startRef.current = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - startRef.current) / durationMs);
      setProgress(p);
      if (p >= 1) {
        stop();
        onConfirm();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <button
      type="button"
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !holding) start();
      }}
      onKeyUp={stop}
      className={`relative overflow-hidden select-none min-h-[42px] px-4 py-2 rounded-xl text-sm font-medium border border-red-500/40 text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-red-500/20 origin-left transition-none"
        style={{ transform: `scaleX(${progress})` }}
      />
      <span className="relative z-10">{holding ? holdingLabel : label}</span>
    </button>
  );
};

/** 3. Magnetic Button — main CTA gently tracks pointer on desktop */
export const MagneticButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { strength?: number }
> = ({ children, className = '', strength = 0.22, onMouseMove, onMouseLeave, ...rest }) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia('(pointer: fine)').matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
      setOffset({ x, y });
    }
    onMouseMove?.(e);
  };
  const handleLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOffset({ x: 0, y: 0 });
    onMouseLeave?.(e);
  };
  return (
    <button
      {...rest}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      className={`transition-transform duration-150 ease-out active:scale-[0.97] cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
};

/** 4. Tab Pill Glide — sliding highlight segmented control */
export function TabPillGlide<T extends string>({
  options,
  value,
  onChange,
  className = '',
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  const activeIdx = Math.max(0, options.findIndex((o) => o.id === value));
  const widthPct = 100 / Math.max(1, options.length);
  return (
    <div
      role="tablist"
      className={`relative grid p-1 rounded-xl eh-surface-2 ${className}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <div
        aria-hidden="true"
        className="absolute top-1 bottom-1 left-1 rounded-lg eh-accent-bg transition-transform duration-200 ease-out"
        style={{
          width: `calc(${widthPct}% - 4px)`,
          transform: `translateX(calc(${activeIdx * 100}% + ${activeIdx * 2}px))`,
        }}
      />
      {options.map((o) => {
        const active = o.id === value;
        return (
          <button
            key={o.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(o.id)}
            className={`relative z-10 min-h-[36px] px-2 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap truncate cursor-pointer transition-colors ${
              active ? 'text-[var(--eh-accent-ink)]' : 'eh-muted hover:text-[var(--eh-text)]'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/** 5. Skeleton Handoff — brief loading shimmer then fades in content */
export const SkeletonHandoff: React.FC<{ triggerKey: string; children: React.ReactNode }> = ({
  triggerKey,
  children,
}) => {
  const [ready, setReady] = useState(true);
  const firstRef = useRef(true);

  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    setReady(false);
    const t = window.setTimeout(() => setReady(true), 120);
    return () => window.clearTimeout(t);
  }, [triggerKey]);

  if (!ready) {
    return (
      <div className="space-y-4 animate-pulse" aria-busy="true">
        <div className="h-24 rounded-2xl eh-surface-2" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="h-36 rounded-2xl eh-surface-2" />
          <div className="h-36 rounded-2xl eh-surface-2" />
        </div>
      </div>
    );
  }
  return <div className="eh-animate-fade">{children}</div>;
};

/** 6. Button to Progress — submit/generate button fills like a progress bar */
export const ProgressActionButton: React.FC<{
  label: string;
  workingLabel?: string;
  doneLabel?: string;
  onAction: () => void | Promise<void>;
  className?: string;
  disabled?: boolean;
}> = ({ label, workingLabel = 'Working…', doneLabel = 'Done', onAction, className = '', disabled }) => {
  const [phase, setPhase] = useState<'idle' | 'working' | 'done'>('idle');
  const [pct, setPct] = useState(0);

  const run = async () => {
    if (phase !== 'idle' || disabled) return;
    setPhase('working');
    setPct(15);
    const step1 = window.setTimeout(() => setPct(65), 140);
    try {
      await Promise.resolve(onAction());
      setPct(100);
      setPhase('done');
    } catch {
      setPct(0);
      setPhase('idle');
    } finally {
      window.clearTimeout(step1);
      window.setTimeout(() => {
        setPhase('idle');
        setPct(0);
      }, 900);
    }
  };

  return (
    <button
      type="button"
      onClick={run}
      disabled={disabled || phase === 'working'}
      className={`relative overflow-hidden min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold eh-accent-bg disabled:opacity-50 cursor-pointer transition-transform active:scale-[0.98] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-black/20 origin-left transition-transform duration-200 ease-out"
        style={{ transform: `scaleX(${phase === 'idle' ? 0 : pct / 100})` }}
      />
      <span className="relative z-10 whitespace-nowrap">
        {phase === 'working' ? workingLabel : phase === 'done' ? doneLabel : label}
      </span>
    </button>
  );
};

/** 7. Origin-Aware Menu — menu pops from trigger button corner */
export const OriginMenu: React.FC<{
  trigger: React.ReactNode;
  items: { label: string; onClick: () => void; danger?: boolean }[];
  align?: 'right' | 'left';
}> = ({ trigger, items, align = 'right' }) => {
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  return (
    <div ref={boxRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-xl hover:bg-[var(--eh-surface-2)] cursor-pointer transition-colors"
      >
        {trigger}
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute top-full mt-1.5 z-40 min-w-[160px] rounded-xl eh-surface shadow-xl p-1.5 eh-animate-menu ${
            align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left'
          }`}
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                item.onClick();
              }}
              className={`w-full text-left px-3 py-2 text-sm rounded-lg cursor-pointer transition-colors ${
                item.danger
                  ? 'text-red-500 hover:bg-red-500/10'
                  : 'hover:bg-[var(--eh-surface-2)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/** 8. Search Expand — search icon expands smoothly into an input bar */
export const SearchExpand: React.FC<{
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}> = ({ value, onChange, placeholder = 'Search hub…' }) => {
  const [open, setOpen] = useState(Boolean(value));
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search"
        className="eh-surface-2 min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center cursor-pointer hover:border-[var(--eh-accent)] transition-colors"
      >
        <Search size={18} />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 eh-surface-2 rounded-xl px-3 min-h-[40px] w-44 sm:w-56 transition-all">
      <Search size={16} className="eh-muted shrink-0" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none"
      />
      <button
        type="button"
        aria-label="Close search"
        onClick={() => {
          onChange('');
          setOpen(false);
        }}
        className="eh-muted hover:text-[var(--eh-text)] cursor-pointer"
      >
        <X size={15} />
      </button>
    </div>
  );
};

/** 9. Velocity Tilt Card — subtle pointer-velocity tilt on desktop only */
export const VelocityTiltCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const lastRef = useRef({ x: 0, y: 0, t: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const now = performance.now();
    const dt = Math.max(8, now - lastRef.current.t);
    const vx = (e.clientX - lastRef.current.x) / dt;
    const vy = (e.clientY - lastRef.current.y) / dt;
    lastRef.current = { x: e.clientX, y: e.clientY, t: now };
    const ry = Math.max(-3.5, Math.min(3.5, vx * 4));
    const rx = Math.max(-3.5, Math.min(3.5, -vy * 4));
    setTilt({ rx, ry });
  };

  const isTilted = tilt.rx !== 0 || tilt.ry !== 0;

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={
        isTilted
          ? { transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }
          : undefined
      }
      className={`eh-surface rounded-2xl transition-transform duration-200 ease-out hover:border-[var(--eh-accent)]/40 ${className}`}
    >
      {children}
    </div>
  );
};

/** 10. Liquid Heart — save offers and internships with ring burst */
export const LiquidHeartButton: React.FC<{
  saved: boolean;
  onToggle: () => void;
  label?: string;
}> = ({ saved, onToggle, label = 'Save item' }) => {
  const [burst, setBurst] = useState(0);
  const handle = () => {
    if (!saved) setBurst((b) => b + 1);
    onToggle();
  };
  return (
    <button
      type="button"
      onClick={handle}
      aria-label={saved ? `Unsave ${label}` : `Save ${label}`}
      aria-pressed={saved}
      className="relative min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center hover:bg-[var(--eh-surface-2)] cursor-pointer transition-colors"
    >
      {burst > 0 && (
        <span
          key={burst}
          aria-hidden="true"
          className="absolute inset-1.5 rounded-full border-2 border-[var(--eh-accent)] eh-animate-heart-ring pointer-events-none"
        />
      )}
      <Heart
        size={19}
        key={saved ? `on-${burst}` : 'off'}
        className={`${saved ? 'fill-[var(--eh-accent)] eh-accent-text eh-animate-heart' : 'eh-muted'}`}
      />
    </button>
  );
};
