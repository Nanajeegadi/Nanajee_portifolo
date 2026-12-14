import { MotionReveal } from './MotionReveal';

export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <MotionReveal className={`max-w-2xl ${alignmentClass}`}>
      <div className={`inline-flex items-center gap-2 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-2 w-2 rounded-full bg-sky-500" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-700">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-navy-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
          {subtitle}
        </p>
      )}
    </MotionReveal>
  );
}
