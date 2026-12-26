import { hero, site } from '../../data/portfolio'
import { DownloadResumeButton } from '../ui/DownloadResumeButton'
import { HeroProfileImage } from '../ui/HeroProfileImage'
import { SocialLinks } from '../ui/SocialLinks'

const PARTICLE_COUNT = 28

const ctaFocus =
  'outline-none focus-visible:ring-2 focus-visible:ring-purple-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950'

/**
 * Floating specks — lightweight divs with CSS variables for motion (see index.css `.hero-particle`).
 */
function HeroParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden [contain:paint]" aria-hidden>
      {Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const left = ((i * 17 + 11) % 90) + 5
        const top = ((i * 29 + 5) % 75) + 10
        const size = 2 + (i % 4)
        const delay = (i % 12) * 0.32
        const duration = 8 + (i % 8)
        const dx = ((i % 7) - 3) * 10
        const dy = -10 - (i % 14)
        return (
          <span
            key={i}
            className="hero-particle absolute rounded-full"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              ['--hero-delay']: `${delay}s`,
              ['--hero-dur']: `${duration}s`,
              ['--dx']: `${dx}px`,
              ['--dy']: `${dy}px`,
            }}
          />
        )
      })}
    </div>
  )
}

/**
 * Hero — balanced text + portrait, resume + social CTAs, premium dark aesthetic.
 */
export function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-28 overflow-hidden border-b border-white/[0.06] px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-20 md:pb-32 md:pt-24 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-zinc-950" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-10%,rgba(88,28,135,0.35),transparent_55%),radial-gradient(ellipse_90%_60%_at_50%_110%,rgba(24,24,27,0.9),transparent_50%)]"
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="hero-mesh-gradient" />
        <div className="hero-orb hero-orb--a" />
        <div className="hero-orb hero-orb--b" />
        <div className="hero-orb hero-orb--c" />
      </div>

      <HeroParticles />

      <div className="pointer-events-none absolute inset-0 hero-grid-fade" aria-hidden />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid min-h-[min(88dvh,48rem)] max-w-6xl grid-cols-1 gap-y-8 lg:min-h-[min(90dvh,52rem)] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-x-14 lg:gap-y-10 xl:gap-x-20">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="motion-safe:animate-fade-in-up text-[11px] font-semibold uppercase tracking-[0.35em] text-purple-200/85 sm:text-xs sm:tracking-[0.32em]">
            {hero.eyebrow}
          </p>

          <div className="motion-safe:animate-fade-in-up animation-delay-100 mt-5 w-full sm:mt-6">
            <h1 className="bg-gradient-to-br from-white via-zinc-100 to-purple-200/90 bg-clip-text text-[2.125rem] font-semibold leading-[1.12] tracking-[-0.04em] text-transparent drop-shadow-[0_0_48px_rgba(168,85,247,0.18)] sm:text-5xl sm:tracking-[-0.045em] md:text-[3.25rem] md:leading-[1.08]">
              {site.name}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-balance text-lg font-medium tracking-tight text-white/95 sm:mt-4 sm:text-xl lg:mx-0">
              {hero.headline}
            </p>
            <p className="mx-auto mt-3 max-w-lg text-pretty text-sm leading-relaxed text-zinc-400 sm:text-base lg:mx-0">
              {hero.subline}
            </p>
          </div>
        </div>

        <div className="motion-safe:animate-fade-in-up animation-delay-200 flex justify-center lg:row-span-2 lg:self-center">
          <HeroProfileImage />
        </div>

        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <ul
            className="motion-safe:animate-fade-in-up animation-delay-200 max-w-lg space-y-2.5 text-left text-sm leading-snug text-zinc-400 sm:text-[0.9375rem] sm:leading-relaxed lg:mx-0"
            aria-label="Background and focus"
          >
            {hero.bullets.map((line) => (
              <li key={line} className="flex gap-3">
                <span
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-purple-400/80"
                  aria-hidden
                />
                <span className="text-pretty">{line}</span>
              </li>
            ))}
          </ul>

          <div className="motion-safe:animate-fade-in-up animation-delay-300 mt-8 w-full max-w-md lg:mt-9">
            <SocialLinks align="center" className="lg:justify-start" />
          </div>
          <div className="mt-6 w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-4 text-left">
            Voice introduction<audio controls preload="none" className="mt-2 block w-full" aria-label="Voice introduction" src="/ElevenLabs_2026-12-26T07_39_02_Utpal_ivc_s50_sim75_v4.mp3" />
          </div>
          <div className="motion-safe:animate-fade-in-up animation-delay-500 mt-8 flex w-full max-w-lg flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:mt-9 lg:justify-start">
            <DownloadResumeButton variant="ghost" className="w-full sm:w-auto sm:min-w-[11rem]" />
            <div className="relative w-full sm:w-auto sm:min-w-[220px]">
              <span
                className="hero-cta-glow pointer-events-none absolute -inset-[3px] rounded-full bg-gradient-to-r from-purple-500/55 via-violet-500/45 to-fuchsia-500/35 opacity-80 blur-xl"
                aria-hidden
              />
              <a
                href="#creator"
                className={`hero-cta-primary relative flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 px-8 py-3.5 text-[0.9375rem] font-semibold tracking-wide text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_12px_40px_-12px_rgba(124,58,237,0.65)] ring-1 ring-white/10 transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_20px_50px_-12px_rgba(139,92,246,0.55)] motion-safe:active:translate-y-0 sm:w-auto sm:px-9 sm:py-4 ${ctaFocus}`}
              >
                <span className="relative z-10">Explore my channels</span>
                <svg
                  className="relative z-10 h-4 w-4 shrink-0 opacity-90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <a
              href="#contact"
              className={`group relative flex w-full items-center justify-center overflow-hidden rounded-full border border-white/[0.12] bg-white/[0.04] px-8 py-3.5 text-[0.9375rem] font-semibold tracking-wide text-white shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] backdrop-blur-md transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-white/20 motion-safe:hover:bg-white/[0.08] motion-safe:hover:shadow-[0_12px_40px_-18px_rgba(0,0,0,0.5)] motion-safe:active:translate-y-0 sm:w-auto sm:min-w-[200px] sm:px-9 sm:py-4 ${ctaFocus}`}
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100 motion-reduce:opacity-0" />
              <span className="relative">Contact me</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
