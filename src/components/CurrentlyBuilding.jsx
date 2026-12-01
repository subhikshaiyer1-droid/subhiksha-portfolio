import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Sparkles } from 'lucide-react';
import { CURRENTLY_BUILDING } from '../data/portfolioData';

export default function CurrentlyBuilding() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="currently-building"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              <Sparkles className="h-3.5 w-3.5" />
              Upcoming Roadmap
            </span>
            <h2 className="mt-3 font-serif-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Currently Building
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Upcoming major initiatives in Data Analytics, AI, and Machine Learning—openly tracked in progress as I build them from the ground up.
            </p>
          </div>

          <span className="self-start rounded-full border border-[var(--border-taupe)] bg-[var(--bg-card)] px-4 py-1.5 text-xs font-medium text-[var(--text-secondary)] md:self-auto">
            Transparent Progress Log
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CURRENTLY_BUILDING.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="editorial-card editorial-card-interactive flex flex-col rounded-xl border-dashed p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                  <Compass className="h-3.5 w-3.5" />
                  {item.domain}
                </span>
                <span className="rounded-full border border-[var(--border-taupe)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                  {item.status}
                </span>
              </div>

              <h3 className="mt-4 font-serif-editorial text-xl font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text-primary)]/85">
                {item.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                {item.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
