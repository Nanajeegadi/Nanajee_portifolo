import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_LINKS, PROFILE } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [senderName, setSenderName] = useState('');
  const [companyOrRole, setCompanyOrRole] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async (field, value, fallbackUrl) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      if (fallbackUrl) {
        window.location.href = fallbackUrl;
      }
    }
  };

  const handleComposeEmail = (e) => {
    e.preventDefault();
    const subjectParts = ['Opportunity for', PROFILE.name];
    if (companyOrRole.trim()) {
      subjectParts.push(`— ${companyOrRole.trim()}`);
    }
    const subject = encodeURIComponent(subjectParts.join(' '));
    const bodyLines = [
      `Hi ${PROFILE.name},`,
      '',
      message.trim() || 'I would like to connect regarding a developer opportunity.',
      '',
      senderName.trim() ? `Best regards,\n${senderName.trim()}` : 'Best regards,',
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:${CONTACT_LINKS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          subtitle="Open to entry-level Full Stack Developer and React Frontend Developer roles. Feel free to reach out directly via email or social profiles."
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Channels */}
          <MotionReveal className="lg:col-span-5 space-y-3" delay={0.05}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Mail className="h-5 w-5 text-sky-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${CONTACT_LINKS.email}`}
                    className="text-sm sm:text-base font-semibold text-navy-900 hover:text-sky-700 break-all"
                  >
                    {CONTACT_LINKS.email}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <Mail className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('email', CONTACT_LINKS.email, `mailto:${CONTACT_LINKS.email}`)
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-navy-900 transition-colors hover:border-sky-400 hover:bg-sky-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-sky-600" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <a
                    href={`tel:${CONTACT_LINKS.phone}`}
                    className="text-sm sm:text-base font-semibold text-navy-900 hover:text-sky-700"
                  >
                    {CONTACT_LINKS.phone}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={`tel:${CONTACT_LINKS.phone}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  <Phone className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy('phone', CONTACT_LINKS.phone, `tel:${CONTACT_LINKS.phone}`)
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-navy-900 transition-colors hover:border-sky-400 hover:bg-sky-50/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-sky-600" aria-hidden="true" />
                      <span>Copy Number</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Profile Cards */}
            <a
              href={CONTACT_LINKS.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-sky-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-navy-900">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-900">GitHub</p>
                  <p className="text-xs text-slate-500">View repositories and code activity</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:border-sky-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-900">LinkedIn</p>
                  <p className="text-xs text-slate-500">Connect professionally &amp; view profile</p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_LINKS.resumeUrl}
              download={CONTACT_LINKS.resumeFileName}
              className="flex items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/70 p-4 transition-all hover:border-sky-400 hover:bg-sky-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Download className="h-5 w-5 text-sky-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-navy-900">Resume / CV</p>
                  <p className="text-xs text-slate-600">Download PDF copy</p>
                </div>
              </div>
              <span className="text-xs font-semibold text-sky-700">Download</span>
            </a>
          </MotionReveal>

          {/* Mailto Draft Composer (no fake backend) */}
          <MotionReveal className="lg:col-span-7" delay={0.1}>
            <form
              onSubmit={handleComposeEmail}
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold text-navy-900">Quick Inquiry</h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Fill in your details below to open a pre-addressed draft in your default email application.
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Hiring Manager"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                  >
                    Company / Role
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={companyOrRole}
                    onChange={(e) => setCompanyOrRole(e.target.value)}
                    placeholder="e.g., Full Stack Developer Role"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview availability, or project questions..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 resize-y"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-navy-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                >
                  <Send className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
                <span className="text-xs text-slate-500">
                  Direct mailto link &mdash; no third-party form tracking.
                </span>
              </div>
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
