import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_CONTENT } from '../data/portfolioData';

export default function About() {
  const prefersReduced = useReducedMotion();

  const reveal = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="about" className="border-b border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div {...reveal} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Editorial Summary */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              {ABOUT_CONTENT.eyebrow}
            </span>
            <h2 className="mt-3 font-serif-editorial text-3xl font-semibold leading-snug text-[var(--text-primary)] sm:text-4xl">
              {ABOUT_CONTENT.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {ABOUT_CONTENT.lead}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div
                  key={item.label}
                  className="editorial-card flex items-center justify-between rounded-lg px-4 py-3"
                >
                  <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                    {item.label}
                  </span>
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7">
            <div className="editorial-card rounded-xl p-6 sm:p-10">
              <div className="space-y-5 text-base leading-[1.8] text-[var(--text-primary)]/90 sm:text-[17px]">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-6">
                {['Data Analytics', 'Business Intelligence', 'Python', 'SQL', 'Software Development'].map(
                  (focus) => (
                    <span
                      key={focus}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {focus}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
