import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Eye, FolderGit2, Github } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';

export default function Projects({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [loadedImages, setLoadedImages] = useState({});
  const [failedImages, setFailedImages] = useState({});
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="border-b border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Selected Works
            </span>
            <h2 className="mt-3 font-serif-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Featured Projects
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Practical software systems, automated QA workflows, and patient-focused concepts—click any project to inspect its full case study.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  activeCategory === category
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-taupe)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout={!prefersReduced}
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const imgUrl = `${import.meta.env.BASE_URL}${project.image}`;
              const isLoaded = Boolean(loadedImages[project.id]);
              const isFailed = Boolean(failedImages[project.id]);

              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? {} : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="editorial-card editorial-card-interactive group flex flex-col overflow-hidden rounded-xl"
                >
                  {/* Editorial Preview Cover */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open case study for ${project.title}`}
                    className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-left"
                  >
                    {!isLoaded && !isFailed && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 animate-pulse bg-[var(--bg-secondary)]"
                      />
                    )}

                    {!isFailed ? (
                      <img
                        src={imgUrl}
                        alt={`${project.title} preview illustration`}
                        onLoad={() =>
                          setLoadedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                          isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <FolderGit2 className="h-8 w-8 text-[var(--text-secondary)]" />
                        <span className="mt-2 font-serif-editorial text-lg text-[var(--text-primary)]">
                          {project.title}
                        </span>
                      </div>
                    )}

                    <span className="absolute top-3 left-3 rounded-full border border-[var(--border-taupe)]/70 bg-[var(--bg-card)]/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-[var(--text-primary)] backdrop-blur-sm">
                      {project.status}
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      {project.category}
                    </span>

                    <h3 className="mt-1.5 font-serif-editorial text-xl font-semibold text-[var(--text-primary)]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-primary)]/85">
                      {project.shortDescription}
                    </p>

                    {/* Key Highlights Preview */}
                    <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
                      {project.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--text-secondary)]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-auto flex items-center justify-between gap-2 pt-6">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--text-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Case Study</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-taupe)] bg-[var(--bg-primary)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>{project.githubLabel || 'GitHub'}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
