import { creator } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Creator — dual-channel cards with premium glass, tags, and CTA affordances.
 */
export function Creator() {
  return (
    <section id="creator" className="scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={creator.eyebrow}
          title={creator.title}
          subtitle={creator.lead}
          className="mb-12 sm:mb-14"
        />
        <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {creator.channels.map((channel) => (
            <li key={channel.title}>
              <GlassCard className="motion-safe:animate-fade-in-up group flex h-full flex-col transition duration-300 hover:-translate-y-1 hover:border-purple-400/25 hover:bg-white/[0.07] hover:shadow-[0_20px_56px_-24px_rgba(88,28,135,0.35)]">
                <h3 className="text-xl font-semibold tracking-tight text-white">{channel.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {channel.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {channel.tags.map((tag) => (
                    <li key={tag}>
                      <span className="rounded-lg border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-300 transition group-hover:border-purple-400/20">
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-purple-200 outline-none transition hover:border-purple-400/35 hover:bg-purple-500/10 hover:text-white focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                >
                  {channel.cta}
                  <span aria-hidden="true">→</span>
                </a>
              </GlassCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
