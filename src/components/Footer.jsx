import { Github, Linkedin } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50 py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-taupe)] bg-[var(--bg-card)] font-serif-editorial text-sm font-semibold text-[var(--text-primary)]">
                {PROFILE.initials}
              </span>
              <div>
                <p className="font-serif-editorial text-lg font-semibold text-[var(--text-primary)]">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {PROFILE.headline} &middot; {PROFILE.location}
                </p>
              </div>
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-[var(--text-primary)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-taupe)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-taupe)]"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite &amp; Tailwind CSS.</p>
          <p className="font-serif-editorial italic">&ldquo;Building with data, creativity and code.&rdquo;</p>
        </div>
      </div>
    </footer>
  );
}
