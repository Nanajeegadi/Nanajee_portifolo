import {
  ExternalLink,
  FolderGit2,
  HeartPulse,
  LayoutDashboard,
  Mail,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon } from './SocialIcons';

const PROJECT_META = {
  'hetero-milk-store': {
    icon: ShoppingBag,
    accent: 'from-sky-500 to-navy-800',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  'hetero-milk-admin': {
    icon: LayoutDashboard,
    accent: 'from-navy-800 to-sky-500',
    badgeBg: 'bg-navy-50 text-navy-900 border-navy-100',
  },
  'kids-learning-app': {
    icon: Sparkles,
    accent: 'from-sky-400 to-sky-600',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  '360-health': {
    icon: HeartPulse,
    accent: 'from-navy-900 to-sky-600',
    badgeBg: 'bg-navy-50 text-navy-900 border-navy-100',
  },
};

export function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16 bg-slate-50/70 border-y border-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Applications I have built"
          subtitle="A selection of e-commerce, admin dashboard, interactive learning, and full-stack academic projects."
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {PROJECTS.map((project, index) => {
            const meta = PROJECT_META[project.id] || {
              icon: FolderGit2,
              accent: 'from-navy-900 to-sky-500',
              badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
            };
            const Icon = meta.icon;
            const hasGithub = Boolean(project.githubUrl && project.githubUrl.trim());
            const hasLive = Boolean(project.liveUrl && project.liveUrl.trim());

            return (
              <MotionReveal key={project.id} delay={index * 0.07} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-slate-200/60">
                  {/* Top visual strip */}
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full bg-gradient-to-r ${meta.accent}`}
                  />

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white shadow-xs transition-colors group-hover:bg-sky-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${meta.badgeBg}`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg sm:text-xl font-bold text-navy-900">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <ul className="mt-3.5 space-y-1.5 text-sm text-slate-700">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-navy-900"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Conditional Action Links */}
                    <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center gap-3">
                      {hasGithub && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>GitHub</span>
                        </a>
                      )}

                      {hasLive && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                        </a>
                      )}

                      {!hasGithub && !hasLive && (
                        <a
                          href="#contact"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-sky-700 hover:text-navy-900 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Repository &amp; walkthrough available on request</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
