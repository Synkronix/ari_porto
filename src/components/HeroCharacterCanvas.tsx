import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useViewMode } from '../context/ViewModeContext';
import { heroArtwork } from '../data/portfolio';
import { cn } from '../lib/cn';
import { SPRING, SPRING_CONFIG } from '../lib/motion';
import { CornerBrackets } from './ui/CornerBrackets';

const stickerLayout = [
  'right-0 top-2 w-24 sm:w-28 rotate-[7deg]',
  '-left-2 bottom-20 w-24 sm:w-28 rotate-[-6deg]',
  '-bottom-2 right-8 hidden w-24 rotate-[-5deg] md:block',
];

interface HeroCharacterCanvasProps {
  onOpenSketchbook: () => void;
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.7 6.3 5.7 11.3 12 12-6.3.7-11.3 5.7-12 12-.7-6.3-5.7-11.3-12-12C6.3 11.3 11.3 6.3 12 0Z" />
    </svg>
  );
}

export function HeroCharacterCanvas({ onOpenSketchbook }: HeroCharacterCanvasProps) {
  const { mode } = useViewMode();
  const reduced = useReducedMotion();
  const boundsRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const [finePointer, setFinePointer] = useState(false);

  const rotateX = useSpring(0, SPRING_CONFIG);
  const rotateY = useSpring(0, SPRING_CONFIG);

  const backX = useTransform(rotateY, (value) => value * 0.15);
  const backY = useTransform(rotateX, (value) => value * -0.15);
  const midX = useTransform(rotateY, (value) => value * 0.3);
  const midY = useTransform(rotateX, (value) => value * -0.3);
  const charX = useTransform(rotateY, (value) => value * 0.45);
  const charY = useTransform(rotateX, (value) => value * -0.45);

  const interactive = finePointer && !reduced;

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const update = () => setFinePointer(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const node = containerRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    coordsRef.current = { x: Math.round(x), y: Math.round(y) };
    if (!frameRef.current) {
      frameRef.current = requestAnimationFrame(() => {
        if (hudRef.current) {
          hudRef.current.textContent = `POS: ${coordsRef.current.x}, ${coordsRef.current.y} • ZOOM: 100%`;
        }
        frameRef.current = null;
      });
    }

    if (!interactive) return;

    const px = (x / rect.width) * 2 - 1;
    const py = (y / rect.height) * 2 - 1;
    rotateY.set(px * 5);
    rotateX.set(-py * 5);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div ref={boundsRef} className="relative mx-auto w-full max-w-[560px] px-6 pb-12 pt-10 sm:px-10">
      {[
        { className: 'left-[46%] -top-1 h-3.5 w-3.5 bg-warm', delay: 0 },
        { className: '-right-1 top-[34%] h-2.5 w-2.5 border-2 border-accent bg-surface', delay: 0.8 },
        { className: '-left-1 top-[46%] h-3 w-3 bg-hydro', delay: 1.5 },
        { className: 'right-[18%] -bottom-1 h-2.5 w-2.5 bg-spark', delay: 2.1 },
      ].map((diamond) => (
        <motion.div
          key={diamond.className}
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 ${diamond.className}`}
          animate={
            reduced
              ? undefined
              : {
                  rotate: [45, 135, 45],
                  y: [0, -10, 0],
                  scale: [1, 1.18, 1],
                }
          }
          transition={
            reduced
              ? undefined
              : { duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: diamond.delay }
          }
        />
      ))}

      <motion.button
        type="button"
        onClick={onOpenSketchbook}
        aria-label="Open illustration sketchbook"
        data-cursor="OPEN ART"
        whileHover={reduced ? undefined : { scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        transition={SPRING}
        className="absolute -left-1 -top-2 z-30 flex h-20 w-20 items-center justify-center rounded-full border border-line bg-surface/95 text-accent shadow-elev-2 backdrop-blur-sm sm:h-24 sm:w-24"
      >
        <svg viewBox="0 0 120 120" className="spin-slow h-full w-full p-1.5" aria-hidden="true">
          <defs>
            <path
              id="hero-badge-circle"
              d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9.5"
            letterSpacing="1.4"
          >
            <textPath href="#hero-badge-circle">
              2D ILLUSTRATOR • OPEN COMMISSIONS •
            </textPath>
          </text>
        </svg>
        <Sparkle className="absolute h-4 w-4 text-spark" />
      </motion.button>

      <motion.div
        aria-hidden="true"
        className="absolute right-8 top-0 z-20 text-warm"
        animate={reduced ? undefined : { y: [0, -10, 0], rotate: [0, 12, 0] }}
        transition={reduced ? undefined : { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
      >
        <Sparkle className="h-8 w-8" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-0 z-20 text-hydro"
        animate={reduced ? undefined : { y: [0, 8, 0], rotate: [0, -14, 0] }}
        transition={reduced ? undefined : { duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
      >
        <Sparkle className="h-5 w-5" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute right-3 bottom-28 z-20 h-3 w-3 rounded-full border-2 border-spark"
        animate={reduced ? undefined : { y: [0, -9, 0], x: [0, 4, 0] }}
        transition={reduced ? undefined : { duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      />

      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative aspect-square w-full overflow-hidden rounded-media border border-line bg-surface-muted shadow-elev-2"
      >
        <motion.div
          className="absolute inset-0"
          style={{
            rotateX: interactive ? rotateX : 0,
            rotateY: interactive ? rotateY : 0,
            transformPerspective: 1000,
          }}
        >
          <motion.div aria-hidden="true" className="absolute -inset-4" style={{ x: backX, y: backY }}>
            <div
              className={cn(
                'blueprint-grid absolute inset-0 transition-opacity duration-300',
                mode === 'SYSTEM' ? 'opacity-100' : 'opacity-0',
              )}
            />
            <div
              className={cn(
                'blueprint-crosshairs absolute inset-0 transition-opacity duration-300',
                mode === 'SYSTEM' ? 'opacity-100' : 'opacity-0',
              )}
            />
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="absolute left-4 top-4 z-20 flex gap-2"
            style={{ x: midX, y: midY }}
            animate={{ opacity: mode === 'ART' ? 1 : 0 }}
            transition={{ duration: reduced ? 0.01 : 0.22 }}
          >
            {heroArtwork.palette.map((color) => (
              <span
                key={color}
                className="h-6 w-6 rounded-full border-2 border-surface shadow-elev-1"
                style={{ backgroundColor: color }}
              />
            ))}
          </motion.div>

          <div className="absolute left-1/2 top-4 z-20 -translate-x-1/2 whitespace-nowrap text-center font-mono text-[10px] tracking-wide text-ink-muted sm:text-[11px]">
            {mode === 'ART' ? 'LAYER 01: MITA.PNG' : 'VIEW: ELEVATION // NODE 0x1A'}
          </div>

          <motion.div className="absolute inset-0 z-10" style={{ x: charX, y: charY }}>
            <motion.div
              className="absolute inset-0"
              animate={reduced ? undefined : { y: [0, -8, 0] }}
              transition={reduced ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <motion.img
                src={heroArtwork.imageUrl}
                alt={heroArtwork.imageAlt}
                width={heroArtwork.width}
                height={heroArtwork.height}
                className="absolute inset-0 h-full w-full scale-[1.02] object-cover"
                animate={{ opacity: mode === 'ART' ? 1 : 0 }}
                transition={{ duration: reduced ? 0.01 : 0.32 }}
                draggable={false}
              />
              <motion.img
                aria-hidden="true"
                src={heroArtwork.imageUrl}
                alt=""
                className="xray-image absolute inset-0 h-full w-full scale-[1.02] object-cover"
                animate={{ opacity: mode === 'SYSTEM' ? 1 : 0 }}
                transition={{ duration: reduced ? 0.01 : 0.32 }}
                draggable={false}
              />
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 bg-hydro/25 mix-blend-color"
                animate={{ opacity: mode === 'SYSTEM' ? 1 : 0 }}
                transition={{ duration: reduced ? 0.01 : 0.32 }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            animate={{ opacity: mode === 'SYSTEM' ? 1 : 0 }}
            transition={{ duration: reduced ? 0.01 : 0.32 }}
          >
            <svg className="absolute inset-0 h-full w-full text-accent" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M50 0V100M0 50H100" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="2 2" opacity="0.5" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.2" strokeDasharray="1.5 2.5" opacity="0.45" />
            </svg>
            <div className="draft-spin absolute right-4 top-12 h-12 w-12 text-accent">
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M24 4V44M4 24H44" />
                <circle cx="24" cy="24" r="14" strokeDasharray="3 5" />
              </svg>
            </div>
            <CornerBrackets className="m-4 opacity-80" />
            <span className="absolute right-4 top-[22%] font-mono text-[10px] tracking-wide text-accent">
              AXIS 0x1A
            </span>
            <span className="absolute bottom-[24%] left-4 font-mono text-[10px] tracking-wide text-accent">
              SCALE 1:1
            </span>
          </motion.div>
        </motion.div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 text-accent">
          <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
            <g className="orbit-spin">
              <circle cx="100" cy="100" r="86" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 9" opacity="0.45" />
              <circle cx="100" cy="14" r="2.6" fill="var(--mode-spark)" />
              <rect x="96" y="10" width="8" height="8" stroke="currentColor" strokeWidth="0.8" transform="rotate(45 100 14)" opacity="0.7" />
            </g>
            <g className="orbit-spin-rev">
              <circle cx="100" cy="100" r="72" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1 13" opacity="0.35" />
              <circle cx="100" cy="28" r="2" fill="currentColor" opacity="0.8" />
            </g>
          </svg>
        </div>

        <button
          type="button"
          onClick={onOpenSketchbook}
          aria-label="Open illustration sketchbook"
          data-cursor="OPEN ART"
          className="absolute inset-0 z-20 rounded-media"
        />

        <div
          ref={hudRef}
          className={cn(
            'pointer-events-none absolute bottom-4 left-4 z-30 rounded-xs border border-line bg-surface/80 px-2 py-1 font-mono text-[10px] tracking-wide text-ink-muted backdrop-blur-sm sm:text-[11px]',
            finePointer ? 'block' : 'hidden',
          )}
        >
          POS: 0, 0 • ZOOM: 100%
        </div>
      </div>

      {heroArtwork.stickers.map((sticker, index) => {
        const isCircle = index === 1;
        return (
          <motion.div
            key={sticker.id}
            className={cn('absolute z-30', stickerLayout[index % stickerLayout.length])}
            animate={{ opacity: mode === 'ART' ? 1 : 0 }}
            transition={{ duration: reduced ? 0.01 : 0.28 }}
            style={{ pointerEvents: mode === 'ART' ? 'auto' : 'none' }}
          >
            <motion.div
              drag={interactive}
              dragConstraints={boundsRef}
              dragSnapToOrigin
              dragElastic={0.25}
              dragMomentum={false}
              whileDrag={{ scale: 1.1, rotate: 0, zIndex: 50 }}
              className={cn(
                isCircle
                  ? 'overflow-hidden rounded-full border-4 border-surface bg-surface shadow-elev-2'
                  : 'rounded-md border border-line bg-surface p-1.5 pb-3 shadow-elev-2',
                interactive && 'cursor-grab active:cursor-grabbing',
              )}
              animate={
                reduced
                  ? undefined
                  : {
                      y: [0, -7, 0],
                      rotate: [0, index % 2 === 0 ? 2.5 : -2.5, 0],
                    }
              }
              transition={
                reduced
                  ? undefined
                  : {
                      duration: index === 0 ? 5.2 : 3.8 + index * 0.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.6,
                    }
              }
            >
              <img
                src={sticker.imageUrl}
                alt={sticker.imageAlt}
                loading="lazy"
                draggable={false}
                className={cn(
                  'pointer-events-none object-cover',
                  isCircle ? 'h-24 w-24 sm:h-28 sm:w-28' : 'aspect-square w-full',
                )}
              />
              {!isCircle && (
                <p className="mt-1.5 text-center font-mono text-[8px] uppercase tracking-wider text-ink-muted">
                  {sticker.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
