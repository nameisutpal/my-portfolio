import { profile, site } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'

/**
 * ProfileIntro — avatar + short introduction in a glass card (your “profile strip”).
 */
export function ProfileIntro() {
  return (
    <section
      id="intro"
      className="scroll-mt-28 border-b border-white/[0.04] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <GlassCard className="motion-safe:animate-fade-in-up flex flex-col gap-8 transition duration-300 hover:border-purple-400/20 md:flex-row md:items-center md:gap-12">
          <div
            className="mx-auto flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500 to-violet-700 text-2xl font-bold text-white shadow-xl shadow-purple-900/40 md:mx-0 md:h-36 md:w-36 md:text-3xl"
            aria-hidden="true"
          >
            {profile.initials}
          </div>
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-300/90">
              Introduction
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {site.name}
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
              {profile.intro}
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  )
}
