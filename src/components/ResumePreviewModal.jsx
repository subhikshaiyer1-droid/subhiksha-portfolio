import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_TIMELINE,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

export default function ResumePreviewModal({ isOpen, onClose }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1410]/65 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-taupe)] bg-[var(--bg-card)] p-6 shadow-2xl sm:p-10"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div>
            <h2
              id="resume-modal-title"
              className="font-serif-editorial text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
              {PROFILE.headline} &middot; {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-taupe)] bg-[var(--bg-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume summary"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-taupe)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6 text-sm text-[var(--text-primary)]">
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Education
            </h3>
            <div className="mt-2.5 space-y-2.5">
              {EDUCATION_TIMELINE.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between gap-2 rounded-lg bg-[var(--bg-primary)] p-3">
                  <div>
                    <p className="font-semibold">{edu.degree}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{edu.institution}</p>
                  </div>
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    {edu.period} &middot; {edu.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Internship Experience
            </h3>
            {EXPERIENCE.map((exp) => (
              <div key={exp.id} className="mt-2.5 rounded-lg bg-[var(--bg-primary)] p-3.5">
                <p className="font-semibold">
                  {exp.role} &mdash; <span className="text-[var(--text-secondary)]">{exp.company}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)]/85">{exp.summary}</p>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Technical Skills
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="rounded-lg bg-[var(--bg-primary)] p-3">
                  <p className="text-xs font-semibold text-[var(--text-secondary)]">{cat.title}</p>
                  <p className="mt-1 text-xs text-[var(--text-primary)]">
                    {cat.skills.map((s) => `${s.name}${s.level === 'Beginner' ? ' (Beginner)' : ''}`).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              Projects &amp; Credentials
            </h3>
            <ul className="mt-2.5 space-y-2">
              {PROJECTS.map((proj) => (
                <li key={proj.id} className="rounded-lg bg-[var(--bg-primary)] p-3 text-xs">
                  <span className="font-semibold">{proj.title}</span> &mdash; {proj.shortDescription}
                </li>
              ))}
              <li className="rounded-lg bg-[var(--bg-primary)] p-3 text-xs">
                <span className="font-semibold">{CERTIFICATIONS[0].title}</span> &mdash; {CERTIFICATIONS[0].status}
              </li>
            </ul>
          </section>
        </div>

        <p className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
          Tip: Add your finalized PDF at <code className="font-mono">public/resume.pdf</code> to serve it directly from the Download Resume buttons.
        </p>
      </motion.div>
    </div>
  );
}
