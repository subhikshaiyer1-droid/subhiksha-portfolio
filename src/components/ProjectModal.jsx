import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1410]/65 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={prefersReduced ? {} : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--border-taupe)] bg-[var(--bg-card)] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project case study"
          className="sticky top-4 float-right z-10 mt-4 mr-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-taupe)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm transition-colors hover:bg-[var(--bg-secondary)]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <img
            src={`${import.meta.env.BASE_URL}${project.image}`}
            alt={`${project.title} detailed preview`}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[var(--bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)]">
              {project.category}
            </span>
            <span className="rounded-full border border-[var(--border-taupe)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
              {project.status}
            </span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-4 font-serif-editorial text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
          >
            {project.title}
          </h2>

          <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)]/90">
            {project.fullDescription}
          </p>

          {/* Editorial Case Study Breakdown */}
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                Problem
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)]/90 sm:text-sm">
                {project.caseStudyNotes.problem}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                Approach
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)]/90 sm:text-sm">
                {project.caseStudyNotes.approach}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                Outcome
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)]/90 sm:text-sm">
                {project.caseStudyNotes.outcome}
              </p>
            </div>
          </div>

          {/* Implemented Features */}
          <div className="mt-7">
            <h3 className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)]">
              Key Capabilities &amp; Features
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3 text-sm text-[var(--text-primary)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--text-secondary)]">
              Technologies Used
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-6">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-90"
            >
              <Github className="h-4 w-4" />
              <span>{project.githubLabel || 'View Repository on GitHub'}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[var(--border-taupe)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
