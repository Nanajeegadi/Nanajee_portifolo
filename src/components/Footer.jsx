import { ArrowUp, Mail, Phone } from 'lucide-react';
import { CONTACT_LINKS, NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="bg-navy-900 text-slate-300 border-t border-navy-800">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-navy-800">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-sm font-bold text-navy-950">
                {PROFILE.initials}
              </span>
              <span className="font-display text-lg font-bold text-white">
                {PROFILE.name}
              </span>
            </a>
            <p className="mt-2.5 text-sm text-slate-400 max-w-md">
              {PROFILE.role} &bull; {PROFILE.education.degree} ({PROFILE.education.graduationYear})
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-400">
            &copy; {CURRENT_YEAR} {PROFILE.name}. Built with React, Vite, and Tailwind CSS.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={CONTACT_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/60 text-slate-300 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={CONTACT_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/60 text-slate-300 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${CONTACT_LINKS.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/60 text-slate-300 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`tel:${CONTACT_LINKS.phone}`}
              aria-label="Phone"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy-700 bg-navy-800/60 text-slate-300 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-navy-700 bg-navy-800 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <ArrowUp className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
