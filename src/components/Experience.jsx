import { Briefcase, Building2, Check, Layers } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Practical industry experience"
          subtitle="Hands-on frontend development on real client applications, collaborating on responsive interfaces, API workflows, and UI stability."
        />

        <div className="mt-8 space-y-5">
          {EXPERIENCE_LIST.map((exp, index) => (
            <MotionReveal key={exp.id} delay={index * 0.08}>
              <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
                {/* Left navy/sky accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-navy-900 via-sky-500 to-sky-400"
                />

                <div className="pl-2 sm:pl-4">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white shadow-xs">
                        <Briefcase className="h-5 w-5 text-sky-300" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-navy-900">
                          {exp.role}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-sm sm:text-base font-semibold text-sky-700">
                          <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {exp.period && (
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                          {exp.period}
                        </span>
                      )}
                      <span className="inline-flex w-fit items-center rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-navy-900">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {exp.summary}
                  </p>

                  {/* Responsibilities */}
                  <div className="mt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-2.5 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-sm text-slate-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-700">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Client Projects & Tech Stack */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
                        <Layers className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                        Client Projects:
                      </span>
                      {exp.clientProjects.map((client) => (
                        <span
                          key={client}
                          className="rounded-lg border border-sky-200 bg-sky-50 px-3 py-1 text-xs sm:text-sm font-semibold text-navy-900"
                        >
                          {client}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
