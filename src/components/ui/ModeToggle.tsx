import { useRef, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../context/MotionContext';
import { useViewMode } from '../../context/ViewModeContext';
import type { ViewMode } from '../../types/portfolio';
import { cn } from '../../lib/cn';
import { SPRING } from '../../lib/motion';

const options: { value: ViewMode; short: string; full: string }[] = [
  { value: 'ART', short: 'ART', full: 'ART / UI' },
  { value: 'SYSTEM', short: 'SYSTEM', full: 'SYSTEM / X-RAY' },
];

interface ModeToggleProps {
  className?: string;
}

export function ModeToggle({ className }: ModeToggleProps) {
  const { mode, setMode } = useViewMode();
  const reduced = useReducedMotion();
  const refs = useRef<Record<ViewMode, HTMLButtonElement | null>>({ ART: null, SYSTEM: null });

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next: ViewMode = mode === 'ART' ? 'SYSTEM' : 'ART';
    setMode(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="group"
      aria-label="View mode"
      onKeyDown={handleKeyDown}
      className={cn(
        'relative inline-flex items-center rounded-pill border border-line bg-surface p-1',
        className,
      )}
    >
      {options.map((option) => {
        const active = mode === option.value;
        return (
          <motion.button
            key={option.value}
            ref={(node) => {
              refs.current[option.value] = node;
            }}
            type="button"
            aria-pressed={active}
            onClick={() => setMode(option.value)}
            whileTap={{ scale: 0.96 }}
            transition={SPRING}
            className={cn(
              'relative min-h-9 rounded-pill px-3 text-mono-label transition-colors duration-150 ease-standard',
              active ? 'text-on-accent' : 'text-ink-muted hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId="mode-thumb"
                className="absolute inset-0 rounded-pill bg-accent"
                transition={reduced ? { duration: 0 } : SPRING}
              />
            )}
            <span className="relative z-10 sm:hidden">{option.short}</span>
            <span className="relative z-10 hidden whitespace-nowrap sm:inline">{option.full}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
