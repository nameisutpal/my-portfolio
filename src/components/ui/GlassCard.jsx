/**
 * GlassCard — shared frosted panel (aligned with Projects / Contact visual language).
 */
export function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-white/[0.1] bg-white/[0.045] p-6 shadow-[0_12px_48px_-16px_rgba(0,0,0,0.5)] ring-1 ring-inset ring-white/[0.04] backdrop-blur-xl sm:p-8 ${className}`}
    >
      {children}
    </div>
  )
}
