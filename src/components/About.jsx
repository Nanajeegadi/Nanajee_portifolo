import { Briefcase, CheckCircle2, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';

const FOCUS_POINTS = [
  'Responsive UI development with React.js, Tailwind CSS, and Bootstrap',
  'Building clean, reusable frontend components for maintainable codebases',
  'Integrating REST APIs and resolving layout and rendering bugs',
  'Expanding backend engineering skills with Node.js, Express.js, and SQL Server',
];

export function About() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Turning product requirements into clean, reliable web applications"
          subtitle="A dedicated entry-level Full Stack Developer combining practical React.js internship experience with a strong academic foundation in computer applications."
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Career Objective Card */}
          <MotionReveal className="lg:col-span-7" delay={0.05}>
            <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 sm:p-6">
              <h3 className="text-xl font-bold text-navy-900">Career Objective</h3>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {PROFILE.careerObjective}
              </p>

              <div className="mt-5 pt-5 border-t border-slate-200/80">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-navy-900">
                  Core Engineering Strengths
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {FOCUS_POINTS.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-sky-600 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </MotionReveal>

          {/* Education & Experience Highlights */}
          <div className="lg:col-span-5 space-y-4">
            <MotionReveal delay={0.1}>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-sky-300">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <GraduationCap className="h-6 w-6 text-sky-300" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="inline-block rounded-md bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
                      Education
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-navy-900">
                      MCA Graduate, {PROFILE.education.graduationYear}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {PROFILE.education.degree} &bull; CGPA: {PROFILE.education.cgpa}
                    </p>
                    <p className="mt-0.5 text-sm text-slate-500">
                      {PROFILE.education.college}
                    </p>
                    <div className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 space-y-1">
                      <p>
                        <span className="font-semibold text-navy-900">
                          {PROFILE.secondaryEducation.degree} ({PROFILE.secondaryEducation.graduationYear})
                        </span>{' '}
                        &mdash; {PROFILE.secondaryEducation.college} (CGPA: {PROFILE.secondaryEducation.cgpa})
                      </p>
                      <p>
                        <span className="font-semibold text-navy-900">Certification:</span>{' '}
                        {PROFILE.certification}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.16}>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-sky-300">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                    <Briefcase className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="inline-block rounded-md bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                      Industry Experience
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-navy-900">
                      {PROFILE.currentHighlight.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {PROFILE.currentHighlight.company}
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Worked on client projects including IB Security Systems and Driivera.
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
