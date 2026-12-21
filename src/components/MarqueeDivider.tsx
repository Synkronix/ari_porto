import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useInView, useMotionValue } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import { site } from '../content';

interface MarqueeRowProps {
  items: string[];
  direction: 1 | -1;
  durationMs: number;
  hoveredRef: { current: boolean };
  inView: boolean;
  reduced: boolean | null;
  outline?: boolean;
}

export function MarqueeRow({
  items,
  direction,
  durationMs,
  hoveredRef,
  inView,
  reduced,
  outline = false,
}: MarqueeRowProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const widthRef = useRef(0);
  const offsetRef = useRef(0);
  const speedRef = useRef(1);

  useEffect(() => {
    const node = groupRef.current;
    if (!node || reduced) return;
    const update = () => {
      widthRef.current = node.getBoundingClientRect().width;
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced]);

  useAnimationFrame((_, delta) => {
    const width = widthRef.current;
    if (reduced || !inView || width <= 0) return;
    const target = hoveredRef.current ? 0.2 : 1;
    const clampedDelta = Math.min(delta, 48);
    speedRef.current += (target - speedRef.current) * Math.min(1, clampedDelta / 160);
    const baseSpeed = width / durationMs;
    offsetRef.current = (offsetRef.current + baseSpeed * speedRef.current * clampedDelta) % width;
    x.set(direction === 1 ? -offsetRef.current : offsetRef.current - width);
  });

  const textClass = outline
    ? 'text-outline text-xs font-semibold uppercase tracking-wide opacity-70'
    : 'text-accent text-sm font-semibold uppercase tracking-wide';

  if (reduced) {
    return (
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-6">
        {items.map((item) => (
          <span key={item} className={`whitespace-nowrap font-mono ${textClass}`}>
            // {item}
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="marquee-mask overflow-hidden">
      <motion.div style={{ x }} className="flex w-max items-center">
        <div ref={groupRef} className="flex shrink-0 items-center gap-8 pr-8">
          {items.map((item) => (
            <span key={item} className={`whitespace-nowrap font-mono ${textClass}`}>
              // {item}
            </span>
          ))}
        </div>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-8 pr-8">
          {items.map((item) => (
            <span key={item} className={`whitespace-nowrap font-mono ${textClass}`}>
              // {item}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function MarqueeDivider() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.1 });
  const hoveredRef = useRef(false);

  return (
    <div
      ref={ref}
      role="presentation"
      className="relative overflow-hidden border-y border-line bg-tint section-y-tight"
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
      }}
      onFocus={() => {
        hoveredRef.current = true;
      }}
      onBlur={() => {
        hoveredRef.current = false;
      }}
    >
      <span
        aria-hidden="true"
        className="seam-highlight pointer-events-none absolute left-0 top-0 h-px w-1/4 bg-accent/60"
      />

      <div className="flex flex-col gap-3">
        <MarqueeRow
          items={site.marquee}
          direction={1}
          durationMs={24000}
          hoveredRef={hoveredRef}
          inView={inView}
          reduced={reduced}
        />
        <MarqueeRow
          items={site.marqueeSecondary}
          direction={-1}
          durationMs={36000}
          hoveredRef={hoveredRef}
          inView={inView}
          reduced={reduced}
          outline
        />
      </div>
    </div>
  );
}
