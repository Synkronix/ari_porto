import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import { artwork, site } from '../content';
import type { ArtworkItem } from '../types/portfolio';
import { MarqueeRow } from './MarqueeDivider';
import { CornerBrackets } from './ui/CornerBrackets';
import { GraphBackdrop } from './ui/GraphBackdrop';

const collageItems = [
  {
    art: artwork[0],
    className: 'right-[7%] top-[13%] w-28 rotate-[6deg] md:w-36',
    parallax: 0,
  },
  {
    art: artwork[1],
    className: 'right-[30%] bottom-[13%] w-32 rotate-[-5deg] md:w-44',
    parallax: 1,
  },
  {
    art: artwork[3],
    className: 'left-[7%] top-[18%] hidden w-24 rotate-[-8deg] md:block md:w-28',
    parallax: 2,
  },
].filter(
  (item): item is { art: ArtworkItem; className: string; parallax: number } =>
    item.art !== undefined,
);

export function ZoneTransition() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.1 });
  const hoveredRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const panelX = useTransform(scrollYProgress, [0.12, 0.68], ['0%', '-120%']);
  const panelRotate = useTransform(scrollYProgress, [0.12, 0.68], [0, -7]);
  const artX = useTransform(scrollYProgress, [0.1, 0.9], ['9%', '-9%']);
  const artScale = useTransform(scrollYProgress, [0.1, 0.9], [1.12, 1]);
  const engineeringX = useTransform(scrollYProgress, [0.1, 0.75], ['10%', '-40%']);
  const artTitleX = useTransform(scrollYProgress, [0.1, 0.9], ['-16%', '10%']);
  const collageY0 = useTransform(scrollYProgress, [0, 1], ['-14%', '14%']);
  const collageY1 = useTransform(scrollYProgress, [0, 1], ['16%', '-16%']);
  const collageY2 = useTransform(scrollYProgress, [0, 1], ['8%', '-12%']);
  const collageY = [collageY0, collageY1, collageY2];

  return (
    <section
      ref={sectionRef}
      aria-label="Transition from engineering to art studio"
      className="relative isolate overflow-hidden border-y border-line bg-tint"
      onPointerEnter={() => {
        hoveredRef.current = true;
      }}
      onPointerLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div className="relative min-h-[68vh] overflow-hidden md:min-h-[74vh]">
        <motion.div
          style={{ x: reduced ? 0 : artX, scale: reduced ? 1 : artScale }}
          className="relative min-h-[68vh] overflow-hidden bg-tint md:min-h-[74vh]"
        >
          <GraphBackdrop className="opacity-45" />

          <motion.div
            aria-hidden="true"
            style={{ x: reduced ? 0 : artTitleX }}
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-center"
          >
            <span className="font-sans text-[18vw] font-bold leading-none tracking-[-0.06em] text-accent/10">
              ART STUDIO
            </span>
          </motion.div>

          <div className="relative z-10 flex min-h-[68vh] items-end justify-between p-6 md:min-h-[74vh] md:p-10">
            <div>
              <p className="text-mono-label text-accent">02 // ART STUDIO</p>
              <p className="mt-3 max-w-[24ch] font-sans text-2xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-4xl">
                Systems stop. Stories begin.
              </p>
            </div>
            <p className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted sm:block">
              Keep scrolling ↓            </p>
          </div>

          {collageItems.map((item) => (
            <motion.div
              key={item.art.id}
              aria-hidden="true"
              style={{ y: reduced ? 0 : collageY[item.parallax] }}
              className={`pointer-events-none absolute z-10 rounded-md border border-line bg-surface p-1.5 pb-2 shadow-elev-2 ${item.className}`}
            >
              <img
                src={item.art.imageUrl}
                alt=""
                width={item.art.width}
                height={item.art.height}
                loading="lazy"
                draggable={false}
                className="block h-auto w-full rounded-xs"
              />
              <p className="mt-1.5 text-center font-mono text-[8px] uppercase tracking-wider text-ink-muted">
                {item.art.title}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          style={{
            x: reduced ? '-120%' : panelX,
            rotate: reduced ? 0 : panelRotate,
          }}
          className="absolute inset-0 z-20 origin-left overflow-hidden bg-[#0B1120] text-[#F8FAFC]"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0 100%)' }}
          >
            <div className="blueprint-grid absolute inset-0 opacity-70" />
            <CornerBrackets className="m-6 text-[#38BDF8] opacity-60" />

            <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-10">
              <div className="flex items-center justify-between text-mono-label text-[#38BDF8]">
                <span>01 // ENGINEERING</span>
                <span className="hidden sm:inline">SYSTEMS / ARCHITECTURE</span>
              </div>

              <motion.div
                style={{ x: reduced ? 0 : engineeringX }}
                className="pointer-events-none select-none whitespace-nowrap"
              >
                <span className="font-sans text-[14vw] font-bold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_#38BDF8] opacity-80">
                  ENGINEERING
                </span>
              </motion.div>

              <div className="flex items-center justify-between text-mono-label text-[#94A3B8]">
                <span>Scroll to cross over</span>
                <span aria-hidden="true">→</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative z-20 border-t border-line bg-tint">
        <div className="flex flex-col gap-2 py-3">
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
    </section>
  );
}
