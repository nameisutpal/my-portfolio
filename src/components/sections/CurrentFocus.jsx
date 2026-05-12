import { currentFocusItems, currentFocusMeta } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Subtle “currently building” strip — premium tags with restrained hover motion.
 */
export function CurrentFocus() {
  return (
    <section
      id="focus"
      className="scroll-mt-28 border-b border-white/[0.05] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={currentFocusMeta.eyebrow}
          title={currentFocusMeta.title}
          subtitle={currentFocusMeta.subtitle}
          className="mb-10 sm:mb-12"
        />

        <ul
          className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5"
          aria-label="Current focus areas"
        >
          {currentFocusItems.map((item) => (
            <li key={item.title}>
              <div className="group relative h-full rounded-2xl p-px transition duration-300 [background:linear-gradient(135deg,rgba(255,255,255,0.14)_0%,rgba(168,85,247,0.28)_50%,rgba(99,102,241,0.12)_100%)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_18px_44px_-22px_rgba(88,28,135,0.4)] motion-safe:hover:-translate-y-0.5">
                <div className="flex h-full flex-col rounded-[0.95rem] border border-white/[0.06] bg-zinc-950/70 px-4 py-4 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-xl transition duration-300 group-hover:border-white/[0.1] group-hover:bg-zinc-950/85 sm:px-5 sm:py-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-purple-300/85">
                    {item.kicker}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold tracking-tight text-white sm:text-[0.9375rem]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-pretty text-xs leading-relaxed text-zinc-500 sm:text-[0.8125rem] sm:leading-relaxed">
                    {item.blurb}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
