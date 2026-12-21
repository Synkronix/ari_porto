import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'framer-motion';
import { SPRING } from '../lib/motion';

export function CursorBadge() {
  const reduced = useReducedMotion();
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  );
  const [label, setLabel] = useState<string | null>(null);
  const [hot, setHot] = useState(false);
  const [moved, setMoved] = useState(false);
  const labelRef = useRef<string | null>(null);
  const hotRef = useRef(false);
  const ringX = useSpring(0, { stiffness: 240, damping: 22, mass: 0.7 });
  const ringY = useSpring(0, { stiffness: 240, damping: 22, mass: 0.7 });
  const dotX = useSpring(0, { stiffness: 620, damping: 34, mass: 0.4 });
  const dotY = useSpring(0, { stiffness: 620, damping: 34, mass: 0.4 });

  useEffect(() => {
    if (!enabled || reduced) return;
    const root = document.documentElement;
    root.classList.add('custom-cursor');

    const handleMove = (event: PointerEvent) => {
      setMoved(true);
      ringX.set(event.clientX);
      ringY.set(event.clientY);
      dotX.set(event.clientX);
      dotY.set(event.clientY);

      const target = event.target as Element | null;
      const nextLabel = target?.closest?.('[data-cursor]')?.getAttribute('data-cursor') ?? null;
      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }

      const nextHot = Boolean(
        target?.closest?.('a, button, [role="button"], [data-cursor]'),
      );
      if (nextHot !== hotRef.current) {
        hotRef.current = nextHot;
        setHot(nextHot);
      }
    };

    const handleLeave = () => {
      labelRef.current = null;
      hotRef.current = false;
      setLabel(null);
      setHot(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      root.classList.remove('custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [enabled, reduced, ringX, ringY, dotX, dotY]);

  if (!enabled || reduced) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[88] transition-opacity duration-200 ${
          moved ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ x: ringX, y: ringY }}
      >
        <div style={{ transform: 'translate(-50%, -50%)' }}>
          <motion.div
            className="h-9 w-9 rounded-full border border-accent/80"
            animate={{ scale: hot ? 1.75 : 1, opacity: hot ? 0.45 : 0.85 }}
            transition={SPRING}
          />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[89] transition-opacity duration-200 ${
          moved ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ x: dotX, y: dotY }}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-accent" style={{ transform: 'translate(-50%, -50%)' }} />
      </motion.div>

      <AnimatePresence>
        {label && (
          <motion.div
            key="cursor-badge"
            className="pointer-events-none fixed left-0 top-0 z-[90]"
            style={{ x: ringX, y: ringY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <div style={{ transform: 'translate(18px, 18px)' }}>
              <motion.span
                className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-ink px-3 py-1.5 text-mono-label text-bg shadow-elev-2"
                initial={{ scale: 0.8, rotate: -8 }}
                animate={{ scale: 1, rotate: -4 }}
                exit={{ scale: 0.8, rotate: -8 }}
                transition={SPRING}
              >
                {label}
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-spark" />
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
