import { assets, profile, site } from '../../data/portfolio'

/**
 * Circular hero portrait with gradient ring, soft glow, and gentle float.
 * Replace `assets.profilePhoto` with a public path (e.g. `/profile.jpg`) when ready.
 */
export function HeroProfileImage() {
  const src = assets.profilePhoto

  return (
    <div className="hero-profile-root relative flex shrink-0 justify-center lg:justify-end">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(100%,14rem)] w-[min(100%,14rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-purple-500/35 via-violet-500/20 to-fuchsia-500/25 blur-3xl sm:h-56 sm:w-56 lg:h-60 lg:w-60"
        aria-hidden
      />

      <div className="hero-profile-float relative">
        <div className="rounded-full bg-gradient-to-br from-purple-400/90 via-violet-500/85 to-fuchsia-500/75 p-[2.5px] shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_20px_50px_-24px_rgba(88,28,135,0.55)]">
          <div className="overflow-hidden rounded-full bg-zinc-950 ring-1 ring-white/10">
            {src ? (
              <img
                src={src}
                alt={`${site.name} — profile photo`}
                className="aspect-square h-36 w-36 object-cover sm:h-40 sm:w-40 lg:h-[11rem] lg:w-[11rem]"
                decoding="async"
                loading="eager"
              />
            ) : (
              <div
                className="flex aspect-square h-36 w-36 items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 sm:h-40 sm:w-40 lg:h-[11rem] lg:w-[11rem]"
                role="img"
                aria-label="Profile photo placeholder"
              >
                <span className="select-none text-3xl font-semibold tracking-tight text-white/90 sm:text-4xl">
                  {profile.initials}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
