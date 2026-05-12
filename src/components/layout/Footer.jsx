import { site, links } from '../../data/portfolio'

const footerLinks = [
  { label: 'GitHub', href: links.github },
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'YouTube', href: links.youtube },
]

const linkClass =
  'rounded-lg px-2 py-1 text-sm text-zinc-500 outline-none transition hover:text-zinc-200 focus-visible:ring-2 focus-visible:ring-purple-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950'

/**
 * Footer — copyright + external links, aligned for small and large viewports.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/[0.07] bg-zinc-950/90 py-10 sm:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:gap-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-zinc-500 sm:text-left">
          <span className="text-zinc-400">© {year}</span> {site.name}
          <span className="mt-1 block text-xs text-zinc-600 sm:mt-0 sm:ml-2 sm:inline">
            · Built with React & Tailwind
          </span>
        </p>
        <nav
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:justify-end"
          aria-label="Footer links"
        >
          {footerLinks.map((item) => (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className={linkClass}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
