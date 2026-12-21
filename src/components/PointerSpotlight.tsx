import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../context/MotionContext';
import { useViewMode } from '../context/ViewModeContext';

export function PointerSpotlight() {
  const { mode } = useViewMode();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || mode !== 'SYSTEM' || reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;
    let started = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `translate3d(${currentX - 200}px, ${currentY - 200}px, 0)`;
      if (Math.abs(targetX - currentX) < 0.3 && Math.abs(targetY - currentY) < 0.3) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!started) {
        started = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '1';
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', handleMove);
      el.style.opacity = '0';
    };
  }, [mode, reduced]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="spotlight pointer-events-none fixed left-0 top-0 z-0 h-[400px] w-[400px] rounded-full opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(circle, rgba(56,189,248,0.08) 0%, rgba(56,189,248,0.03) 40%, transparent 70%)',
      }}
    />
  );
}
