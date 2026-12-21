import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';
import { ArrowUpRight, Palette } from 'lucide-react';
import { useViewMode } from '../context/ViewModeContext';
import { artwork, site } from '../data/portfolio';
import { cn } from '../lib/cn';
import { SPRING } from '../lib/motion';
import type { ArtworkItem, ViewMode } from '../types/portfolio';
import { AmbientBackdrop } from './ui/AmbientBackdrop';
import { Button } from './ui/Button';
import { CornerBrackets } from './ui/CornerBrackets';
import { Magnetic } from './ui/Magnetic';
import { SectionHeader } from './ui/SectionHeader';
import { StatusDot } from './ui/StatusDot';
import { Tilt } from './ui/Tilt';

interface StudioShowcaseProps {
  onOpenSketchbook: () => void;
}

interface ArtworkCardProps {
  item: ArtworkItem;
  index: number;
  mode: ViewMode;
  reduced: boolean | null;
  onOpenSketchbook: () => void;
}

const restRotations = [-1.4, 1.1, -0.8, 1.3, -0.6, 1.0, -1.2, 0.7];

function ArtworkCard({ item, index, mode, reduced, onOpenSketchbook }: ArtworkCardProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? ['-3.5%', '3.5%'] : ['3.5%', '-3.5%'],
  );
  const restRotate = restRotations[index % restRotations.length];

  const tileVariants: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 32, rotate: restRotate },
    visible: {
      opacity: 1,
      y: 0,
      rotate: restRotate,
      transition: {
        ...SPRING,
        delay: reduced ? 0 : Math.min(index * 0.06, 0.36),
      },
    },
  };

  return (
    <div ref={wrapRef} className="mb-5 break-inside-avoid">
      <Tilt maxTilt={3} className="block">
        <motion.button
          type="button"
          data-cursor="INSPECT ART"
          onClick={onOpenSketchbook}
          aria-label={`Open ${item.title} in sketchbook`}
          variants={tileVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          whileHover={reduced ? undefined : { y: -6, rotate: 0, transition: SPRING }}
          whileTap={{ scale: 0.98, transition: SPRING }}
          className="group relative block w-full overflow-hidden rounded-card border-2 border-line bg-surface-muted text-left transition-colors duration-150 hover:border-accent"
        >
          <div className="relative overflow-hidden">
            <span aria-hidden="true" className="sheen" />
            <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
              <motion.img
                src={item.imageUrl}
                alt={item.imageAlt}
                width={item.width}
                height={item.height}
                loading="lazy"
                draggable={false}
                style={{ y: reduced ? 0 : imageY, scale: 1.08 }}
                className="block h-auto w-full will-change-transform"
              />
            </div>
          </div>

          {index % 3 === 0 && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-6 top-2 z-20 h-3.5 w-14 rotate-[-4deg] border border-line/40 bg-warm/80 shadow-elev-1"
            />
          )}

          <span className="absolute left-3 top-3 z-20 -rotate-2 rounded-xs border border-line bg-surface/90 px-2 py-1 text-mono-label text-ink backdrop-blur-sm">
            {item.category.replace('_', ' ')}
          </span>

          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute inset-0 z-10 transition-opacity duration-300',
              mode === 'SYSTEM' ? 'opacity-100' : 'opacity-0',
            )}
          >
            <CornerBrackets className="m-3" />
            <span className="absolute right-3 top-3 rounded-xs border border-accent/50 bg-bg/85 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-accent opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
              {item.dimensions}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-line bg-surface p-3.5">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink transition-colors duration-150 group-hover:text-accent">
                {item.title}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-muted">
                {item.year} • {item.dimensions}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span aria-hidden="true" className="hidden items-center gap-1 sm:flex">
                {item.palette.slice(0, 3).map((color) => (
                  <span
                    key={color}
                    className="h-3 w-3 rounded-full border border-line"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-ink-muted transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
          </div>
        </motion.button>
      </Tilt>
    </div>
  );
}

export function StudioShowcase({ onOpenSketchbook }: StudioShowcaseProps) {
  const { mode } = useViewMode();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const wordX = useTransform(scrollYProgress, [0, 1], ['6%', '-30%']);

  return (
    <section
      ref={sectionRef}
      id="studio"
      className={cn(
        'paper-noise relative overflow-hidden border-y border-line bg-tint',
        mode === 'SYSTEM' && 'blueprint-grid',
      )}
      aria-labelledby="studio-title"
    >
      <AmbientBackdrop variant="studio" className="z-0" />

      <motion.div
        aria-hidden="true"
        style={{ x: reduced ? 0 : wordX }}
        className="pointer-events-none absolute left-0 top-8 z-0 select-none whitespace-nowrap text-[22vw] font-bold leading-none tracking-[-0.06em] text-accent/[0.07]"
      >
        STUDIO ART STUDIO ART STUDIO
      </motion.div>

      <div className="container-page section-y relative z-10">
        <SectionHeader id="studio-title" eyebrow={site.studio.eyebrow} title={site.studio.title}>
          <StatusDot label={site.studio.commissionLabel} />
          <Magnetic>
            <Button variant="primary" onClick={onOpenSketchbook}>
              <Palette className="h-4 w-4" aria-hidden="true" />
              {site.studio.cta}
            </Button>
          </Magnetic>
        </SectionHeader>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {artwork.map((item, index) => (
            <ArtworkCard
              key={item.id}
              item={item}
              index={index}
              mode={mode}
              reduced={reduced}
              onOpenSketchbook={onOpenSketchbook}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
