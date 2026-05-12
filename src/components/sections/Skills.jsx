import { skillGroups, skillsMeta } from '../../data/portfolio'
import { GlassCard } from '../ui/GlassCard'
import { SectionHeading } from '../ui/SectionHeading'

/**
 * Skills — grouped technology stacks with premium cards and hover depth.
 */
export function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={skillsMeta.eyebrow}
          title={skillsMeta.title}
          subtitle={skillsMeta.subtitle}
          className="mb-12 sm:mb-16"
        />

        <div className="flex flex-col gap-12 lg:gap-14">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <div className="mb-5 max-w-2xl lg:mb-6">
                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">{group.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 sm:text-base">{group.blurb}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <GlassCard className="motion-safe:animate-fade-in-up group h-full transition duration-300 hover:-translate-y-1 hover:border-purple-400/25 hover:bg-white/[0.07] hover:shadow-[0_16px_48px_-20px_rgba(88,28,135,0.35)]">
                      <p className="text-lg font-semibold tracking-tight text-white">{skill.name}</p>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{skill.note}</p>
                      <span
                        className="mt-5 inline-block h-1 w-10 origin-left rounded-full bg-gradient-to-r from-purple-500 to-violet-500 opacity-80 transition duration-300 group-hover:scale-x-110"
                        aria-hidden="true"
                      />
                    </GlassCard>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
