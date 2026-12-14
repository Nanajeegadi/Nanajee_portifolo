import { Code2, GitBranch, Server } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS = {
  frontend: Code2,
  backend: Server,
  tools: GitBranch,
};

export function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-16 bg-slate-50/70 border-y border-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies I work with"
          subtitle="Focused on modern React frontend engineering while building practical backend and relational database capabilities."
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;

            return (
              <MotionReveal key={category.id} delay={index * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md hover:shadow-sky-100/50">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-navy-900">
                      {category.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 pt-3.5 border-t border-slate-100">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-navy-900 transition-colors hover:border-sky-300 hover:bg-sky-50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
