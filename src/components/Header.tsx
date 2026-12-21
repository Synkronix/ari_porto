import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Palette, Sparkles } from 'lucide-react';
import { useMotionPreference } from '../context/MotionContext';
import { useViewMode } from '../context/ViewModeContext';
import { artwork, site } from '../content';
import { cn } from '../lib/cn';
import { SPRING } from '../lib/motion';
import { Button } from './ui/Button';
import { Magnetic } from './ui/Magnetic';
import { ModeToggle } from './ui/ModeToggle';
import { StatusDot } from './ui/StatusDot';

interface HeaderProps {
  onSketchbookToggle: () => void;
}

export function Header({ onSketchbookToggle }: HeaderProps) {
  const { mode } = useViewMode();
  const { reduced, systemReduced, toggleMotion } = useMotionPreference();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = lastY.current;
    lastY.current = latest;
    if (latest < 96) {
      setHidden(false);
      return;
    }
    if (latest > previous + 8) setHidden(true);
    else if (latest < previous - 8) setHidden(false);
  });

  return (
    <motion.header
      initial={{ y: 0 }}
      animate={{ y: hidden ? -84 : 0 }}
      transition={SPRING}
      className={cn(
        'header-glass sticky top-0 z-30 border-b transition-colors duration-200',
        scrolled ? 'border-line' : 'border-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-4">
          <a
            href="#top"
            className="rounded-xs font-mono text-sm font-semibold tracking-wider text-ink"
            aria-label={`${site.name} home`}
          >
            {site.name}
          </a>
          <StatusDot
            className="hidden lg:inline-flex"
            label={mode === 'ART' ? site.statusArt : site.statusSystem}
          />
        </div>

        <ModeToggle />

        <div className="flex shrink-0 items-center gap-2">
          <motion.button
            type="button"
            onClick={toggleMotion}
            whileTap={{ scale: 0.94 }}
            transition={SPRING}
            aria-pressed={!reduced}
            aria-label={reduced ? 'Enable animations' : 'Disable animations'}
            title={
              reduced
                ? systemReduced
                  ? 'System animations are off — click to enable site motion'
                  : 'Animations are off — click to enable'
                : 'Animations are on — click to disable'
            }
            className={cn(
              'inline-flex h-10 shrink-0 items-center gap-1.5 rounded-sm border px-2.5 text-mono-label transition-colors duration-150',
              reduced
                ? 'border-line bg-surface text-ink-2 hover:border-accent hover:text-accent'
                : 'border-accent bg-tint text-accent',
            )}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">{reduced ? 'Motion Off' : 'Motion On'}</span>
          </motion.button>

          <Magnetic strength={0.22}>
            <Button
              size="sm"
              variant="secondary"
              onClick={onSketchbookToggle}
              className="shrink-0 px-2.5 sm:px-3"
              aria-label={`Open sketchbook, ${artwork.length} artworks`}
            >
              <Palette className="h-4 w-4 text-accent" aria-hidden="true" />
              <span className="hidden md:inline">{site.sketchbook.trigger}</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-pill border border-line-tint bg-tint px-1 font-mono text-[10px] font-medium text-accent">
                {artwork.length}
              </span>
            </Button>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
}
