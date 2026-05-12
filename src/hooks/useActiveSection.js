import { useEffect, useState } from 'react'

/**
 * Returns the section id whose top has passed `offsetPx` (for nav highlighting).
 * Pass a stable `sectionIds` array (e.g. from module scope) so the effect stays correct.
 */
export function useActiveSection(sectionIds, offsetPx = 100) {
  const [active, setActive] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    if (sectionIds.length === 0) return

    const measure = () => {
      let current = sectionIds[0]
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= offsetPx) current = id
      }
      setActive(current)
    }

    measure()
    window.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [sectionIds, offsetPx])

  return active
}
