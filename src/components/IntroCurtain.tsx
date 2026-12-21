import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import { site } from '../content';

const STORAGE_KEY = 'synx.intro';

export function IntroCurtain() {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      return;
    }
    const timeout = window.setTimeout(() => setShow(false), 1050);
    return () => window.clearTimeout(timeout);
  }, [show]);

  const visible = show && !reduced;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          aria-hidden="true"
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-ink text-bg"
          initial={{ y: 0 }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="flex w-full max-w-lg flex-col gap-5 px-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-mono-label text-spark">CREATIVE TECHNOLOGIST / 2D ARTIST</p>
                <p className="mt-2 font-mono text-4xl font-semibold tracking-tight sm:text-5xl">
                  {site.name}
                </p>
              </div>
              <span className="text-mono-label text-bg/60">STUDIO</span>
            </div>
            <div className="h-px w-full overflow-hidden bg-bg/15">
              <motion.div
                className="h-full w-full origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <p className="text-mono-label text-bg/60">LOADING SKETCHBOOK…</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
