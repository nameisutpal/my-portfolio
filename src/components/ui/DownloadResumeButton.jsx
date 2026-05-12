import { assets } from '../../data/portfolio'

const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-purple-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950'

function DownloadIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
      <path
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 4v11"
      />
    </svg>
  )
}

/**
 * Premium resume download CTA — used in navbar and hero.
 * @param {'sm' | 'md'} [size]
 * @param {'solid' | 'ghost'} [variant]
 */
export function DownloadResumeButton({
  size = 'md',
  variant = 'solid',
  className = '',
  label = 'Download resume',
}) {
  const sizeClasses =
    size === 'sm'
      ? 'gap-1.5 px-3 py-2 text-xs sm:text-[0.8125rem]'
      : 'gap-2 px-4 py-2.5 text-sm sm:px-5 sm:py-3 sm:text-[0.9375rem]'

  const variantClasses =
    variant === 'ghost'
      ? 'border border-white/[0.12] bg-white/[0.04] text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-md hover:border-white/20 hover:bg-white/[0.08]'
      : 'border border-white/10 bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_10px_36px_-14px_rgba(124,58,237,0.55)] ring-1 ring-white/10 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12)_inset,0_16px_44px_-14px_rgba(139,92,246,0.5)]'

  return (
    <a
      href={assets.resumePdf}
      download
      className={`group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold tracking-wide transition duration-300 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 ${sizeClasses} ${variantClasses} ${focusRing} ${className}`}
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:translate-x-full group-hover:opacity-100 motion-reduce:opacity-0"
        aria-hidden
      >
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </span>
      <DownloadIcon
        className={`relative z-10 shrink-0 opacity-90 ${size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'}`}
      />
      <span className="relative z-10 whitespace-nowrap">{label}</span>
    </a>
  )
}
