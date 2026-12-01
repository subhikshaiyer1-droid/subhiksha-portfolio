import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, Code2, Layers, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  programming: Code2,
  analytics: BarChart3,
  development: Layers,
  tools: Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const prefersReduced = useReducedMotion();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="border-b border-[var(--border-subtle)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              Capabilities &amp; Stack
            </span>
            <h2 className="mt-3 font-serif-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Technical Skills
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Organized across programming, data analytics, web development, and systems tooling—presented with transparent skill levels.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-taupe)] hover:text-[var(--text-primary)]'
              }`}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-taupe)] hover:text-[var(--text-primary)]'
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="editorial-card editorial-card-interactive rounded-xl p-6 sm:p-7"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-editorial text-xl font-semibold text-[var(--text-primary)]">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{category.subtitle}</p>
                  </div>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2 text-sm transition-colors hover:border-[var(--border-taupe)]"
                    >
                      <span className="font-medium text-[var(--text-primary)]">{skill.name}</span>
                      <span className="rounded bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
