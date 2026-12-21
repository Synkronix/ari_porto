import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { artwork, artworkCategories, site } from '../data/portfolio';
import { SPRING } from '../lib/motion';
import type { ArtworkCategory, ArtworkItem } from '../types/portfolio';

interface SketchbookDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type FilterValue = 'ALL' | ArtworkCategory;

export function SketchbookDrawer({ isOpen, onClose }: SketchbookDrawerProps) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterValue>('ALL');
  const [selectedArt, setSelectedArt] = useState<ArtworkItem | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const drawerRef = useRef<HTMLElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);

  const filteredArtwork =
    filter === 'ALL' ? artwork : artwork.filter((item) => item.category === filter);

  const currentIndex = selectedArt
    ? filteredArtwork.findIndex((item) => item.id === selectedArt.id)
    : -1;

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  const lightboxOpen = selectedArt !== null;

  useEffect(() => {
    if (!lightboxOpen) return;
    const frame = requestAnimationFrame(() => lightboxCloseRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [lightboxOpen]);

  const closeDrawer = useCallback(() => {
    setSelectedArt(null);
    onClose();
  }, [onClose]);

  const stepArtwork = useCallback(
    (step: number) => {
      if (!filteredArtwork.length) return;
      const base = currentIndex < 0 ? 0 : currentIndex;
      const next = (base + step + filteredArtwork.length) % filteredArtwork.length;
      setDirection(step > 0 ? 1 : -1);
      setSelectedArt(filteredArtwork[next]);
    },
    [filteredArtwork, currentIndex],
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (selectedArt) {
          setSelectedArt(null);
        } else {
          closeDrawer();
        }
        return;
      }

      if (selectedArt && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault();
        stepArtwork(event.key === 'ArrowLeft' ? -1 : 1);
        return;
      }

      if (event.key === 'Tab') {
        const root = selectedArt ? lightboxRef.current : drawerRef.current;
        if (!root) return;
        const focusables = Array.from(
          root.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((element) => element.offsetParent !== null);
        if (!focusables.length) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !root.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !root.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedArt, filteredArtwork, currentIndex, closeDrawer, stepArtwork]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div key="drawer-root" className="fixed inset-0 z-50">
            <motion.div
              aria-hidden="true"
              onClick={closeDrawer}
              className="absolute inset-0 bg-overlay backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.2 }}
            />

            <motion.div
              className="absolute right-0 top-0 h-dvh w-full sm:w-[min(600px,100vw)]"
              initial={{ x: reduced ? 0 : '100%', opacity: reduced ? 0 : 1 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: reduced ? 0 : '100%', opacity: reduced ? 0 : 1 }}
              transition={reduced ? { duration: 0.15 } : SPRING}
            >
              <aside
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="sketchbook-title"
                className="flex h-full flex-col border-l border-line bg-surface shadow-elev-3"
              >
                <div className="flex justify-center pt-2.5">
                  <motion.div
                    aria-hidden="true"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.5}
                    whileDrag={{ scaleX: 1.5 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x > 100 || info.velocity.x > 600) closeDrawer();
                    }}
                    className="h-1.5 w-12 cursor-grab rounded-full bg-line active:cursor-grabbing"
                  />
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-line p-5 sm:p-6">
                  <div>
                    <h2 id="sketchbook-title" className="text-2xl font-bold tracking-[-0.02em] text-ink">
                      {site.sketchbook.title}
                    </h2>
                    <p className="mt-1 font-mono text-xs text-ink-muted">{site.sketchbook.subtitle}</p>
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Close sketchbook"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-line bg-surface text-ink-2 transition-colors duration-150 hover:border-accent hover:text-accent"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5 sm:p-6">
                  <div role="group" aria-label="Filter artwork" className="mb-6 flex flex-wrap gap-2">
                    {artworkCategories.map((category) => {
                      const active = filter === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFilter(category.id)}
                          className={`relative min-h-10 rounded-pill border px-3 text-mono-label transition-colors duration-150 ${
                            active
                              ? 'border-transparent text-on-accent'
                              : 'border-line bg-surface-muted text-ink-2 hover:border-accent hover:text-accent'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="sketch-filter"
                              className="absolute inset-0 rounded-pill bg-accent"
                              transition={reduced ? { duration: 0 } : SPRING}
                            />
                          )}
                          <span className="relative z-10">{category.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="sr-only" role="status" aria-live="polite">
                    {filteredArtwork.length} artworks shown
                  </p>

                  {filteredArtwork.length === 0 ? (
                    <p className="py-12 text-center font-mono text-sm text-ink-muted">
                      {site.sketchbook.empty}
                    </p>
                  ) : (
                    <div className="columns-2 gap-4">
                      <AnimatePresence initial={false}>
                        {filteredArtwork.map((item) => (
                          <motion.button
                            key={item.id}
                            type="button"
                            data-cursor="INSPECT ART"
                            onClick={() => setSelectedArt(item)}
                            aria-label={`View ${item.title}`}
                            initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
                            transition={reduced ? { duration: 0.01 } : SPRING}
                            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-md border border-line bg-surface-muted text-left transition-colors duration-150 hover:border-accent"
                          >
                            <span aria-hidden="true" className="sheen z-10" />
                            <img
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              width={item.width}
                              height={item.height}
                              loading="lazy"
                              draggable={false}
                              className="block h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#020617]/85 via-[#020617]/30 to-transparent p-3 pt-10">
                              <p className="text-xs font-semibold text-white">{item.title}</p>
                              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-white/75">
                                {item.category.replace('_', ' ')}
                              </p>
                            </div>
                          </motion.button>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              </aside>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedArt && (
          <motion.div
            key="lightbox-root"
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              aria-hidden="true"
              onClick={() => setSelectedArt(null)}
              className="absolute inset-0 bg-overlay backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.2 }}
            />

            <motion.div
              ref={lightboxRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedArt.title}
              initial={{ opacity: 0, scale: reduced ? 1 : 0.94, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduced ? 1 : 0.94, y: reduced ? 0 : 16 }}
              transition={reduced ? { duration: 0.15 } : SPRING}
              className="relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-media border border-line bg-surface shadow-elev-3"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line p-4 sm:p-5">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-semibold text-ink">{selectedArt.title}</h3>
                  <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-ink-muted">
                    {selectedArt.category.replace('_', ' ')} • {selectedArt.year}
                  </p>
                </div>
                <button
                  ref={lightboxCloseRef}
                  type="button"
                  onClick={() => setSelectedArt(null)}
                  aria-label="Close artwork preview"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-line bg-surface text-ink-2 transition-colors duration-150 hover:border-accent hover:text-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-surface-muted p-2 sm:p-4">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.img
                    key={selectedArt.id}
                    custom={direction}
                    variants={{
                      enter: (dir: number) => ({
                        opacity: 0,
                        x: dir * 56,
                        scale: 0.96,
                      }),
                      center: {
                        opacity: 1,
                        x: 0,
                        scale: 1,
                        transition: reduced ? { duration: 0.01 } : SPRING,
                      },
                      exit: (dir: number) => ({
                        opacity: 0,
                        x: dir * -56,
                        scale: 0.96,
                        transition: { duration: 0.16 },
                      }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    src={selectedArt.imageUrl}
                    alt={selectedArt.imageAlt}
                    width={selectedArt.width}
                    height={selectedArt.height}
                    draggable={false}
                    className="max-h-[58dvh] w-auto max-w-full object-contain"
                  />
                </AnimatePresence>

                {filteredArtwork.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepArtwork(-1)}
                      aria-label="Previous artwork"
                      className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-sm transition-colors duration-150 hover:border-accent hover:text-accent"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepArtwork(1)}
                      aria-label="Next artwork"
                      className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-ink backdrop-blur-sm transition-colors duration-150 hover:border-accent hover:text-accent"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line p-4 font-mono text-[11px] uppercase tracking-wide text-ink-muted sm:px-5">
                <span>{selectedArt.dimensions}</span>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex items-center gap-1">
                    {selectedArt.palette.map((color) => (
                      <span
                        key={color}
                        className="h-3 w-3 rounded-full border border-line"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </span>
                  <span>
                    {currentIndex >= 0 ? `${currentIndex + 1} / ${filteredArtwork.length}` : ''}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
