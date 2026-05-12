import { about } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * About — narrative with readable measure, subtle vertical rhythm, and glass container.
 */
export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 border-b border-white/[0.04] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          subtitle={about.subtitle}
          className="mb-12 sm:mb-14"
        />
        <GlassCard className="motion-safe:animate-fade-in-up mx-auto max-w-3xl space-y-6 text-left text-[0.9375rem] leading-[1.75] text-zinc-300 sm:text-lg sm:leading-[1.75]">
          {about.paragraphs.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'text-zinc-200' : ''}>
              {paragraph}
            </p>
          ))}
        </GlassCard>
      </div>
    </section>
  )
}
