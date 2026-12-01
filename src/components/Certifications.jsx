import { motion, useReducedMotion } from 'framer-motion';
import { Award, BookOpen, Clock, Trophy } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

const CATEGORY_ICON = {
  'Data Analytics': BookOpen,
  'Technical Certifications': Award,
  'Hackathons & Workshops': Trophy,
  'Academic Achievement': Award,
};

export default function Certifications() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="certifications" className="border-b border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            Learning &amp; Milestones
          </span>
          <h2 className="mt-3 font-serif-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            Certifications &amp; Achievements
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Ongoing credentials, technical workshops, hackathons, and verified academic milestones—only completed items with documented proof are marked complete.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category] || Award;
            const isDocumented = item.status === 'Documented';

            return (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="editorial-card editorial-card-interactive flex flex-col justify-between rounded-xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                      <Icon className="h-4 w-4" />
                      <span>{item.category}</span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        isDocumented
                          ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                          : 'border border-[var(--border-taupe)] bg-[var(--bg-primary)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {!isDocumented && <Clock className="h-3 w-3" />}
                      {item.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif-editorial text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">{item.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]/85">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
