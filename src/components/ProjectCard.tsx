import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type Transition } from 'framer-motion';
import { Code, ExternalLink } from 'lucide-react';
import { useViewMode } from '../context/ViewModeContext';
import type { Project, ViewMode } from '../types/portfolio';
import { SPRING } from '../lib/motion';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { Tilt } from './ui/Tilt';
import { TechTag } from './ui/TechTag';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { mode } = useViewMode();
  const reduced = useReducedMotion();
  const [override, setOverride] = useState<{ base: ViewMode; value: ViewMode } | null>(null);

  const activeMode: ViewMode = override && override.base === mode ? override.value : mode;
  const isSystem = activeMode === 'SYSTEM';

  const toggleOverride = () => {
    setOverride({ base: mode, value: isSystem ? 'ART' : 'SYSTEM' });
  };

  const mediaTransition: Transition = reduced
    ? { duration: 0.01 }
    : { duration: 0.34, ease: [0.16, 1, 0.3, 1] };

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...SPRING, delay: reduced ? 0 : index * 0.08 }}
      className="h-full"
    >
      <Tilt maxTilt={4} className="h-full">
        <motion.article
          data-cursor="VIEW PROJECT"
          whileHover={reduced ? undefined : { y: -5 }}
          transition={SPRING}
          className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors duration-150 hover:border-accent"
        >
          <div className="relative aspect-video overflow-hidden border-b border-line bg-surface-muted">
            <AnimatePresence mode="wait" initial={false}>
              {activeMode === 'ART' ? (
                <motion.div
                  key="art"
                  initial={{ opacity: 0, scale: reduced ? 1 : 1.02, clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0, scale: reduced ? 1 : 0.98, clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
                  transition={mediaTransition}
                  className="absolute inset-0"
                >
                  {project.imageUrl && (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt ?? project.title}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute bottom-3 left-3 rounded-xs border border-line bg-surface/85 px-2 py-1 text-mono-label text-ink-2 backdrop-blur-sm [transform:translateZ(26px)]">
                    Key Art
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="system"
                  initial={{ opacity: 0, scale: reduced ? 1 : 1.02, clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  exit={{ opacity: 0, scale: reduced ? 1 : 0.98, clipPath: reduced ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' }}
                  transition={mediaTransition}
                  className="absolute inset-0 bg-[#0B1120] p-3 sm:p-4"
                >
                  <ArchitectureDiagram
                    nodes={project.architecture ?? []}
                    id={project.id}
                    label={`${project.title} architecture diagram`}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            <span aria-hidden="true" className="sheen z-20" />
          </div>

          <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink">{project.title}</h3>
                <p className="mt-1 text-mono-code text-accent">{project.tagline}</p>
              </div>
              <motion.button
                type="button"
                onClick={toggleOverride}
                aria-label={`Show ${isSystem ? 'interface' : 'architecture'} for ${project.title}`}
                whileTap={{ scale: 0.94 }}
                transition={SPRING}
                className="shrink-0 rounded-xs border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-2 transition-colors duration-150 hover:border-accent hover:text-accent"
              >
                {isSystem ? 'UI' : 'X-RAY'}
              </motion.button>
            </div>

            <p className="text-sm leading-relaxed text-ink-2">{project.description}</p>

            <AnimatePresence initial={false}>
              {isSystem && project.metrics && project.metrics.length > 0 && (
                <motion.div
                  key="metrics"
                  initial={{ opacity: 0, y: reduced ? 0 : -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -8 }}
                  transition={SPRING}
                >
                  <ul className="space-y-1.5 border-l border-line pl-3 text-mono-code text-ink-2">
                    {project.metrics.map((metric) => (
                      <li key={metric} className="flex gap-2">
                        <span aria-hidden="true" className="text-accent">
                          →
                        </span>
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-line pt-4">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-2 underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  <Code className="h-4 w-4" aria-hidden="true" />
                  Repository
                </a>
              )}
            </div>
          </div>
        </motion.article>
      </Tilt>
    </motion.div>
  );
}
