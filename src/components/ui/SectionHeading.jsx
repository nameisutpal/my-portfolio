/**
 * SectionHeading — consistent eyebrow, title (h2), and optional subtitle across sections.
 */
export function SectionHeading({ eyebrow, title, subtitle, className = '' }) {
  return (
    <header className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow ? (
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-300/90 sm:text-xs sm:tracking-[0.2em]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl sm:tracking-tight">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg sm:leading-relaxed">
          {subtitle}
        </p>
      ) : null}
    </header>
  )
}
