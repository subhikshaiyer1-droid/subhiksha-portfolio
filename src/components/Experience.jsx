import { motion, useReducedMotion } from 'framer-motion';
import { Activity, Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

export default function Experience() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Industry Exposure
          </span>
          <h2 className="mt-3 font-serif-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            Internship Experience
          </h2>
        </div>

        <div className="mt-10 space-y-6">
          {EXPERIENCE.map((exp) => (
            <motion.article
              key={exp.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="editorial-card rounded-xl p-6 sm:p-10"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)]">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      <Activity className="h-3.5 w-3.5" />
                      {exp.type}
                    </span>
                    <h3 className="mt-1 font-serif-editorial text-2xl font-semibold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-base font-semibold tracking-wide text-[var(--text-secondary)]">
                      {exp.company}
                    </p>
                  </div>
                </div>

                <span className="self-start rounded-full border border-[var(--border-taupe)] bg-[var(--bg-primary)] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)] md:self-center">
                  Industrial Automation
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[var(--text-primary)]/90">
                {exp.summary}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
                {exp.responsibilities.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5 text-sm leading-relaxed text-[var(--text-primary)]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[var(--bg-secondary)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                  >
                    {tag}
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
