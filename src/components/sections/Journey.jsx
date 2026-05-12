import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { journey, journeyMeta } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

function subscribeReducedMotion(onStoreChange) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', onStoreChange)
  return () => mq.removeEventListener('change', onStoreChange)
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getReducedMotionServerSnapshot() {
  return false
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  )
}

/**
 * Single timeline row: fades/slides in when scrolled into view (skipped if reduced motion).
 */
function JourneyStep({ item, index, reducedMotion, isLast }) {
  const ref = useRef(null)
  const [intersected, setIntersected] = useState(false)
  const shown = reducedMotion || intersected

  useEffect(() => {
    if (reducedMotion) return
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIntersected(true)
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <li ref={ref} className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 sm:grid-cols-[3rem_1fr] sm:gap-x-7 md:gap-x-10">
      <div className="relative flex justify-center pt-1">
        <div
          className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-purple-400/35 bg-zinc-950 shadow-[0_0_24px_-4px_rgba(168,85,247,0.45)] ring-4 ring-zinc-950 transition duration-700 ease-out ${
            shown ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
          style={{ transitionDelay: reducedMotion ? '0ms' : `${80 + index * 40}ms` }}
        >
          <span
            className="h-3 w-3 rounded-full bg-gradient-to-br from-purple-400 to-violet-500 shadow-[0_0_12px_rgba(196,181,253,0.8)]"
            aria-hidden
          />
        </div>
      </div>

      <article
        className={`transition duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:opacity-100 ${isLast ? 'pb-0' : 'pb-12 sm:pb-14'} ${
          shown ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'
        }`}
        style={{ transitionDelay: reducedMotion ? '0ms' : `${120 + index * 55}ms` }}
      >
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-xl transition duration-300 hover:border-purple-400/20 hover:bg-white/[0.06] sm:p-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-purple-300/90">
            {item.kicker}
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[0.9375rem] sm:leading-relaxed">
            {item.body}
          </p>
        </div>
      </article>
    </li>
  )
}

/**
 * Journey — vertical timeline with gradient rail, glowing nodes, and scroll-triggered steps.
 */
export function Journey() {
  const sectionRef = useRef(null)
  const [lineScrolled, setLineScrolled] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const railVisible = reducedMotion || lineScrolled

  useEffect(() => {
    if (reducedMotion) return
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setLineScrolled(true)
      },
      { threshold: 0.12 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="scroll-mt-28 border-y border-white/[0.05] bg-zinc-950/40 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow={journeyMeta.eyebrow}
          title={journeyMeta.title}
          subtitle={journeyMeta.subtitle}
          className="mb-14 sm:mb-16"
        />

        <div className="relative">
          {/* Base rail */}
          <div
            className="pointer-events-none absolute bottom-6 left-[1.35rem] top-6 w-px bg-zinc-800/90 sm:left-[1.5rem]"
            aria-hidden
          />
          {/* Animated gradient rail */}
          <div
            className={`pointer-events-none absolute bottom-6 left-[1.35rem] top-6 w-[2px] origin-top rounded-full bg-gradient-to-b from-purple-400 via-violet-500/70 to-fuchsia-600/40 shadow-[0_0_20px_rgba(168,85,247,0.25)] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:scale-y-100 sm:left-[1.5rem] ${
              railVisible ? 'scale-y-100' : 'scale-y-0'
            }`}
            aria-hidden
          />

          <ol className="relative m-0 list-none p-0" aria-label="Career and learning journey">
            {journey.map((item, index) => (
              <JourneyStep
                key={item.title}
                item={item}
                index={index}
                reducedMotion={reducedMotion}
                isLast={index === journey.length - 1}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
