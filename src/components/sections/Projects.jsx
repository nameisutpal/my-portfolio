import { projects, projectsMeta } from '../../data/portfolio'
import { SectionHeading } from '../ui/SectionHeading'

const THUMB_STYLES = {
  ai: {
    wrap: 'from-fuchsia-600/35 via-purple-950/90 to-zinc-950',
    glow: 'bg-fuchsia-500/25',
    label: 'AI / Agents',
  },
  web: {
    wrap: 'from-sky-500/30 via-indigo-950/85 to-zinc-950',
    glow: 'bg-sky-400/20',
    label: 'Web app',
  },
  data: {
    wrap: 'from-emerald-500/30 via-teal-950/80 to-zinc-950',
    glow: 'bg-emerald-400/20',
    label: 'Data viz',
  },
  game: {
    wrap: 'from-amber-500/35 via-orange-950/80 to-zinc-950',
    glow: 'bg-amber-400/20',
    label: 'Bangle Bazaar',
  },
  edu: {
    wrap: 'from-amber-500/35 via-orange-950/75 to-zinc-950',
    glow: 'bg-amber-400/18',
    label: 'EdTech',
  },
}

function GitHubIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  )
}

function ExternalIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"
      />
    </svg>
  )
}

function ProjectThumbnail({ variant, category, image, imageAlt, className = '' }) {
  const t = THUMB_STYLES[variant] ?? THUMB_STYLES.web

  if (image) {
    return (
      <div className={`relative aspect-[16/9] overflow-hidden bg-zinc-950 ${className}`}>
        <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-contain" />
        <span className="absolute left-3 top-3 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
          Test build
        </span>
      </div>
    )
  }

  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br transition duration-500 ${t.wrap} ${className}`}
      role="img"
      aria-label={`${category} project preview placeholder`}
    >
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full ${t.glow} blur-3xl`}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
        aria-hidden
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="rounded-2xl border border-white/10 bg-black/25 px-6 py-4 backdrop-blur-md">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
            Preview
          </p>
          <p className="mt-1 text-center text-sm font-medium text-white/95">{t.label}</p>
        </div>
      </div>
      <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/35 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-sm">
        {category}
      </span>
    </div>
  )
}

/**
 * Projects — startup-style grid: gradient border cards, thumbnails, stack badges, GitHub + Live CTAs.
 */
export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={projectsMeta.eyebrow}
          title={projectsMeta.title}
          subtitle={projectsMeta.subtitle}
          className="mb-14 sm:mb-16"
        />

        <ul className="grid gap-6 sm:grid-cols-2 sm:gap-7 lg:gap-8" aria-label="Featured projects">
          {projects.map((project) => (
            <li key={project.title} className="h-full">
              <div className="group relative h-full rounded-[1.35rem] p-px transition duration-500 [background:linear-gradient(135deg,rgba(255,255,255,0.2)_0%,rgba(168,85,247,0.38)_42%,rgba(99,102,241,0.16)_72%,transparent_100%)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_28px_64px_-22px_rgba(88,28,135,0.48)]">
                <article className="relative flex h-full flex-col overflow-hidden rounded-[1.3rem] border border-white/[0.06] bg-zinc-950/75 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl transition duration-500 ease-out before:pointer-events-none before:absolute before:inset-0 before:rounded-[1.3rem] before:bg-gradient-to-br before:from-white/[0.04] before:via-transparent before:to-purple-500/[0.06] before:opacity-0 before:transition before:duration-500 group-hover:-translate-y-2 group-hover:border-white/[0.11] group-hover:bg-zinc-950/88 group-hover:shadow-[0_24px_56px_-28px_rgba(0,0,0,0.72)] group-hover:before:opacity-100">
                  <ProjectThumbnail
                    variant={project.thumbnail}
                    category={project.category}
                    image={project.image}
                    imageAlt={project.imageAlt}
                    className="group-hover:scale-[1.02]"
                  />

                  <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {project.title}
                    </h3>
                    {project.status && (
                      <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-300">
                        {project.status}
                      </p>
                    )}
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400 sm:text-[0.9375rem] sm:leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
                      {project.tags.map((tag) => (
                        <li key={tag}>
                          <span className="inline-flex items-center rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-zinc-300 transition group-hover:border-purple-400/20 group-hover:bg-purple-500/[0.07] group-hover:text-zinc-200">
                            {tag}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3 border-t border-white/[0.06] pt-5">
                      {project.github && (<a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white outline-none transition hover:border-white/20 hover:bg-white/[0.09] focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 sm:flex-initial sm:min-w-[8.5rem]"
                      >
                        <GitHubIcon className="h-4 w-4 opacity-90" />
                        {project.githubLabel ?? 'GitHub'}
                      </a>)}
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-950/40 ring-1 ring-white/10 outline-none transition hover:from-purple-500 hover:to-violet-500 hover:shadow-purple-900/50 focus-visible:ring-2 focus-visible:ring-purple-300/90 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 sm:flex-initial sm:min-w-[8.5rem]"
                      >
                        <ExternalIcon className="h-4 w-4 opacity-95" />
                        {project.liveLabel ?? 'Live demo'}
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
