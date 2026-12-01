import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Calendar, Download, FileText, Github, GraduationCap, Linkedin, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Hero({ hasResumePdf, onOpenResumeModal }) {
  const prefersReduced = useReducedMotion();
  const [imgStatus, setImgStatus] = useState('loading');
  const profileSrc = `${import.meta.env.BASE_URL}${PROFILE.profileImage}`;

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Editorial Copy Column */}
        <div className="lg:col-span-7">
          <motion.div {...fadeUp(0.05)} className="inline-flex items-center gap-2 rounded-full border border-[var(--border-taupe)]/60 bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-secondary)]" />
            <span>Editorial Portfolio &middot; Mumbai</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="mt-6 font-serif-editorial text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            {PROFILE.name}
          </motion.h1>

          <motion.p
            {...fadeUp(0.18)}
            className="mt-4 text-lg font-medium tracking-wide text-[var(--text-secondary)] sm:text-xl"
          >
            {PROFILE.headline}
          </motion.p>

          <motion.blockquote
            {...fadeUp(0.24)}
            className="mt-6 max-w-xl border-l-2 border-[var(--border-taupe)] pl-4 font-serif-editorial text-lg italic leading-relaxed text-[var(--text-primary)]/90 sm:text-xl"
          >
            &ldquo;{PROFILE.tagline}&rdquo;
          </motion.blockquote>

          {/* Key Info Metadata Strip */}
          <motion.div
            {...fadeUp(0.3)}
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            <div className="editorial-card rounded-lg px-4 py-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Location</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{PROFILE.location}</p>
            </div>

            <div className="editorial-card rounded-lg px-4 py-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Education</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{PROFILE.institution}</p>
            </div>

            <div className="editorial-card rounded-lg px-4 py-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                <Calendar className="h-3.5 w-3.5" />
                <span>Expected Graduation</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{PROFILE.expectedGraduation}</p>
            </div>
          </motion.div>

          {/* Primary Actions & Social Links */}
          <motion.div
            {...fadeUp(0.36)}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--text-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-primary)] shadow-sm transition-all hover:translate-y-[-1px] hover:opacity-92"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            {hasResumePdf ? (
              <a
                href={`${import.meta.env.BASE_URL}${PROFILE.resumePath}`}
                download="Subhiksha_Iyer_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-taupe)] bg-[var(--bg-card)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-taupe)] bg-[var(--bg-card)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
              >
                <FileText className="h-4 w-4" />
                <span>Download Resume</span>
              </button>
            )}

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subhiksha Iyer LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-all hover:border-[var(--border-taupe)] hover:bg-[var(--bg-secondary)]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subhiksha Iyer GitHub Profile"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-all hover:border-[var(--border-taupe)] hover:bg-[var(--bg-secondary)]"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Pinterest-Inspired Editorial Portrait Card */}
        <motion.div
          {...fadeUp(0.22)}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <div className="editorial-card relative rounded-xl p-4 sm:p-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              {imgStatus === 'loading' && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse bg-[var(--bg-secondary)]"
                />
              )}

              {imgStatus !== 'error' ? (
                <img
                  src={profileSrc}
                  alt="Portrait frame for Subhiksha Iyer"
                  onLoad={() => setImgStatus('loaded')}
                  onError={() => setImgStatus('error')}
                  className={`h-full w-full object-cover transition-opacity duration-500 ${
                    imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--text-primary)] font-serif-editorial text-3xl text-[var(--bg-primary)]">
                    {PROFILE.initials}
                  </div>
                  <p className="mt-4 font-serif-editorial text-xl text-[var(--text-primary)]">
                    {PROFILE.name}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Place your photo at <code className="font-mono">public/images/profile.jpg</code>
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--text-secondary)]">
              <span className="font-medium uppercase tracking-[0.14em]">B.E. Computer Engineering</span>
              <span className="font-serif-editorial italic">Class of 2028</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
