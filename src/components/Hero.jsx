import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Database,
  Download,
  GraduationCap,
  Mail,
  Phone,
} from 'lucide-react';
import { CONTACT_LINKS, PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white bg-subtle-grid border-b border-slate-100"
    >
      {/* Subtle light-blue radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-navy-50/90 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7">
            <motion.div {...fadeProps(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/80 px-3.5 py-1 text-xs sm:text-sm font-medium text-navy-900">
                <span className="h-2 w-2 rounded-full bg-sky-500" aria-hidden="true" />
                Open to Full Stack &amp; Frontend Opportunities
              </span>
            </motion.div>

            <motion.h1
              {...fadeProps(0.08)}
              className="mt-4 text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-navy-900 leading-[1.12]"
            >
              Hi, I&apos;m {PROFILE.name}
            </motion.h1>

            <motion.p
              {...fadeProps(0.14)}
              className="mt-2.5 text-xl sm:text-2xl font-bold text-sky-600"
            >
              {PROFILE.role}
            </motion.p>

            <motion.p
              {...fadeProps(0.2)}
              className="mt-3.5 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed"
            >
              {PROFILE.headline} Backed by practical React.js internship experience at{' '}
              <span className="font-semibold text-navy-900">
                {PROFILE.currentHighlight.company}
              </span>{' '}
              and an {PROFILE.education.degree} ({PROFILE.education.graduationYear}).
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              {...fadeProps(0.26)}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-all hover:bg-navy-800 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_LINKS.resumeUrl}
                download={CONTACT_LINKS.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm sm:text-base font-semibold text-navy-900 shadow-xs transition-all hover:border-sky-400 hover:bg-sky-50/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Direct Recruiter Links */}
            <motion.div
              {...fadeProps(0.32)}
              className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-200/70"
            >
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
                Connect:
              </span>
              <a
                href={CONTACT_LINKS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <GitHubIcon className="h-4 w-4 text-navy-900" />
                <span>GitHub</span>
              </a>

              <a
                href={CONTACT_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <LinkedInIcon className="h-4 w-4 text-sky-600" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${CONTACT_LINKS.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <Mail className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={`tel:${CONTACT_LINKS.phone}`}
                aria-label={`Call ${CONTACT_LINKS.phone}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-700 transition-colors hover:border-sky-300 hover:text-navy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <Phone className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <span>{CONTACT_LINKS.phone}</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Recruiter Profile Summary Card */}
          <motion.div {...fadeProps(0.18)} className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-lg shadow-slate-200/50">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-600">
                    Developer Snapshot
                  </p>
                  <h2 className="mt-0.5 text-lg font-bold text-navy-900">
                    Candidate Summary
                  </h2>
                </div>
                <span className="rounded-lg bg-navy-50 px-2.5 py-1 text-xs font-semibold text-navy-900">
                  MCA &apos;25
                </span>
              </div>

              <div className="mt-4 space-y-3.5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Internship Experience</p>
                    <p className="text-sm font-semibold text-navy-900">
                      {PROFILE.currentHighlight.role}
                    </p>
                    <p className="text-sm text-slate-600">
                      {PROFILE.currentHighlight.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Education</p>
                    <p className="text-sm font-semibold text-navy-900">
                      MCA Graduate, {PROFILE.education.graduationYear}
                    </p>
                    <p className="text-sm text-slate-600">
                      {PROFILE.education.college}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Frontend Focus</p>
                    <p className="text-sm font-semibold text-navy-900">
                      React.js, Responsive UI &amp; REST APIs
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                    <Database className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500">Backend Growth</p>
                    <p className="text-sm font-semibold text-navy-900">
                      Node.js, Express.js &amp; SQL Server
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  Core Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'SQL Server'].map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-navy-900"
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
