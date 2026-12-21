import { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import { Code, Terminal } from 'lucide-react';
import { contact, heroArtwork, site } from '../content';
import { SPRING } from '../lib/motion';
import { AmbientBackdrop } from './ui/AmbientBackdrop';
import { AnimatedHeadline } from './ui/AnimatedHeadline';
import { Button } from './ui/Button';
import { Magnetic } from './ui/Magnetic';
import { CopyEmailButton } from './CopyEmailButton';
import { HeroCharacterCanvas } from './HeroCharacterCanvas';

interface HeroProps {
  onOpenSketchbook: () => void;
}

export function Hero({ onOpenSketchbook }: HeroProps) {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.07 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: SPRING },
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden pb-20 pt-12 md:pb-28 md:pt-20"
      aria-labelledby="hero-title"
    >
      <AmbientBackdrop className="z-0" />

      <div className="container-page relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
          <motion.div style={{ y: reduced ? 0 : textY }} className="min-w-0">
            <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
              <motion.div
                variants={item}
                className="inline-flex -rotate-2 items-center gap-2 rounded-pill border border-line bg-surface px-3 py-1.5 text-mono-label text-accent shadow-elev-1"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-spark" />
                {site.hero.eyebrow}
              </motion.div>

              <AnimatedHeadline
                id="hero-title"
                as="h1"
                mode="mount"
                delay={0.15}
                segments={site.hero.headline}
                className="text-display-xl text-ink"
              />

              <motion.p
                variants={item}
                className="max-w-[56ch] text-base leading-[1.65] text-ink-2 md:text-lg"
              >
                {site.hero.lead}
              </motion.p>

              <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-2">
                <Magnetic>
                  <Button
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    aria-label="GitHub profile"
                  >
                    <Code className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    aria-label="LinkedIn profile"
                  >
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                    LinkedIn
                  </Button>
                </Magnetic>
                <Magnetic>
                  <CopyEmailButton />
                </Magnetic>
              </motion.div>

              <motion.div variants={item} className="flex items-center gap-3 pt-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {heroArtwork.palette.map((color) => (
                    <span
                      key={color}
                      className="h-3.5 w-3.5 rounded-full border border-line"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <span className="text-mono-label text-ink-muted">PALETTE — MITA.PNG</span>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: reduced ? 0 : visualY }}
            className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: reduced ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={SPRING}
            >
              <HeroCharacterCanvas onOpenSketchbook={onOpenSketchbook} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
