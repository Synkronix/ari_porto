import { motion } from 'framer-motion';
import { useReducedMotion } from '../context/MotionContext';
import { Code, Cpu, Palette } from 'lucide-react';
import { useViewMode } from '../context/ViewModeContext';
import { site, skills } from '../content';
import { SPRING } from '../lib/motion';
import type { SkillIcon } from '../types/portfolio';
import { SectionHeader } from './ui/SectionHeader';

const icons: Record<SkillIcon, typeof Code> = {
  code: Code,
  cpu: Cpu,
  palette: Palette,
};

export function TechStack() {
  const { mode } = useViewMode();
  const reduced = useReducedMotion();

  return (
    <section id="stack" className="container-page section-y" aria-labelledby="stack-title">
      <SectionHeader id="stack-title" eyebrow={site.stack.eyebrow} title={site.stack.title} />

      <div className="relative mt-10">
        {mode === 'SYSTEM' && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduced ? 0.01 : 0.32 }}
            className="pointer-events-none absolute -top-5 left-[16.666%] right-[16.666%] hidden h-px bg-line lg:block"
          >
            <span className="absolute left-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-bg bg-accent" />
            <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-bg bg-accent" />
            <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full border border-bg bg-accent" />
          </motion.div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:pt-2">
          {skills.map((skill, index) => {
            const Icon = icons[skill.icon];
            return (
              <motion.article
                key={skill.id}
                initial={{ opacity: 0, y: reduced ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ ...SPRING, delay: reduced ? 0 : index * 0.06 }}
                whileHover={reduced ? undefined : { y: -4, transition: SPRING }}
                className="group relative h-full rounded-card border border-line bg-surface p-6 transition-colors duration-150 ease-standard hover:border-accent"
              >
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-tint text-hydro transition-[background-color,border-color,color,transform] duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-semibold text-ink">{skill.category}</h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-wider text-ink-muted">
                    MOD-{String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <motion.ul
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: reduced ? 0 : 0.05, delayChildren: reduced ? 0 : 0.12 },
                    },
                  }}
                  className="space-y-2.5 text-mono-code text-ink-2"
                >
                  {skill.items.map((item) => (
                    <motion.li
                      key={item}
                      variants={{
                        hidden: { opacity: 0, x: reduced ? 0 : -10 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: reduced ? { duration: 0.01 } : SPRING,
                        },
                      }}
                      className="flex gap-2 transition-[transform,color] duration-150 ease-standard hover:translate-x-0.5 hover:text-ink"
                    >
                      <span aria-hidden="true" className="text-accent">
                        →                      </span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
