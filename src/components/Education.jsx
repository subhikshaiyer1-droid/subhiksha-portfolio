import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function Education() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Academic Background
          </span>
          <h2 className="mt-3 font-serif-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            Education Timeline
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            A progression from foundational schooling and a diploma in Electronics &amp; Telecommunication to Computer Engineering.
          </p>
        </div>

        <div className="relative mt-12 space-y-6 pl-6 before:absolute before:top-3 before:bottom-3 before:left-2 before:w-[1.5px] before:bg-[var(--border-taupe)]/70 sm:pl-10 sm:before:left-3.5">
          {EDUCATION_TIMELINE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="editorial-card editorial-card-interactive relative rounded-xl p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--text-primary)] bg-[var(--bg-card)] sm:-left-[37px]"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--text-primary)]" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                    <GraduationCap className="h-4 w-4" />
                    <span>{item.period}</span>
                  </div>
                  <h3 className="mt-2 font-serif-editorial text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[var(--text-secondary)]">
                    {item.institution}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:items-end">
                  <span className="rounded-full border border-[var(--border-taupe)] bg-[var(--bg-primary)] px-3.5 py-1 text-xs font-semibold text-[var(--text-primary)]">
                    {item.status}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--text-primary)]/85 sm:text-base">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
