import { useState } from 'react'
import { site } from '../../data/portfolio'
import { DownloadResumeButton } from '../ui/DownloadResumeButton'
import { SocialLinks } from '../ui/SocialLinks'
import { useActiveSection } from '../../hooks/useActiveSection'

const NAV_ENTRIES = [
  { id: 'home', label: 'Home' },
  { id: 'focus', label: 'Focus' },
  { id: 'intro', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'skills', label: 'Skills' },
  { id: 'creator', label: 'Creator' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

const navItems = NAV_ENTRIES.map(({ id, label }) => ({ label, href: `#${id}` }))
/** Stable reference for scroll spy */
const SECTION_IDS = NAV_ENTRIES.map((e) => e.id)

const linkBase =
  'rounded-full px-3 py-2 text-sm font-medium outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950'

/**
 * Navbar — sticky glass bar, smooth in-page anchors, scroll-based active state, mobile sheet.
 */
export function Navbar() {
  const [open, setOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS, 96)

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-zinc-950/80 shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset] backdrop-blur-2xl supports-[backdrop-filter]:bg-zinc-950/65">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-3 sm:px-6 sm:py-4 lg:px-8">
        <a
          href="#home"
          className="min-w-0 shrink truncate rounded-lg text-sm font-semibold tracking-tight text-white outline-none ring-purple-400/0 transition hover:text-purple-200 focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 sm:text-base"
          onClick={closeMenu}
        >
          {site.name}
        </a>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 overflow-x-auto px-2 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const id = item.href.slice(1)
            const active = activeSection === id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`${linkBase} shrink-0 whitespace-nowrap ${
                  active
                    ? 'bg-white/[0.1] text-white shadow-sm'
                    : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 md:flex lg:gap-3">
          <SocialLinks density="compact" className="hidden lg:flex" />
          <DownloadResumeButton size="sm" label="Resume" />
        </div>

        <button
          type="button"
          className="inline-flex shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.05] p-2.5 text-zinc-100 outline-none transition hover:bg-white/[0.1] focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          {open ? (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-white/[0.06] bg-zinc-950/95 px-4 py-4 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.5)] backdrop-blur-2xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            {navItems.map((item) => {
              const id = item.href.slice(1)
              const active = activeSection === id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-3 py-3 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 ${
                    active ? 'bg-white/10 text-white' : 'text-zinc-300 hover:bg-white/5'
                  }`}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-4 border-t border-white/[0.06] pt-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Profiles
              </p>
              <SocialLinks density="compact" align="start" />
            </div>
            <DownloadResumeButton className="w-full justify-center" />
          </div>
        </div>
      ) : null}
    </header>
  )
}
