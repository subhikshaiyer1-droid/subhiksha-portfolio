import { motion, useReducedMotion } from 'framer-motion';
import { Download, Eye, FileText, Info } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeSection({ hasResumePdf, onOpenResumeModal }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="resume"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="editorial-card rounded-2xl p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                Curriculum Vitae
              </span>
              <h2 className="mt-2 font-serif-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                Resume &amp; Academic Profile
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-primary)]/85">
                A concise overview of my Computer Engineering coursework, EXTC Diploma background (75.71%), industrial SCADA internship at Ashida Electronics, and hands-on projects.
              </p>

              {!hasResumePdf && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--border-taupe)]/70 bg-[var(--bg-primary)] p-4 text-sm text-[var(--text-primary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
                  <div>
                    <p className="font-semibold">PDF file pending upload</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Place your formatted resume at <code className="rounded bg-[var(--bg-secondary)] px-1.5 py-0.5 font-mono">public/resume.pdf</code> to enable one-click PDF downloads. Meanwhile, you can inspect or print the interactive Web Resume Summary.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {hasResumePdf ? (
                  <a
                    href={`${import.meta.env.BASE_URL}${PROFILE.resumePath}`}
                    download="Subhiksha_Iyer_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--text-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume (PDF)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenResumeModal}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--text-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-primary)] transition-opacity hover:opacity-90"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Open Interactive Resume Summary</span>
                  </button>
                )}

                {hasResumePdf && (
                  <button
                    type="button"
                    onClick={onOpenResumeModal}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-taupe)] bg-[var(--bg-primary)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)]"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Preview Summary</span>
                  </button>
                )}
              </div>
            </div>

            {/* Editorial Resume Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[var(--border-taupe)]/70 bg-[var(--bg-primary)] p-6">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-serif-editorial text-base font-semibold text-[var(--text-primary)]">
                        {PROFILE.name}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {hasResumePdf ? 'public/resume.pdf ready' : 'Interactive Web Summary'}
                      </p>
                    </div>
                  </div>
                  <span className="rounded bg-[var(--bg-secondary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
                    2026
                  </span>
                </div>

                <dl className="mt-4 space-y-2.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--text-secondary)]">Degree</dt>
                    <dd className="font-semibold text-[var(--text-primary)]">B.E. Computer Engineering (2028)</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--text-secondary)]">Diploma</dt>
                    <dd className="font-semibold text-[var(--text-primary)]">EXTC &middot; 75.71%</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--text-secondary)]">Internship</dt>
                    <dd className="font-semibold text-[var(--text-primary)]">Ashida Electronics Pvt. Ltd.</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-[var(--text-secondary)]">Target Roles</dt>
                    <dd className="font-semibold text-[var(--text-primary)]">Data Analyst / Software Intern</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
