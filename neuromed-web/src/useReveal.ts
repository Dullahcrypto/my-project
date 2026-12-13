import { useEffect } from 'react'

/** Fades `.reveal` elements in as they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))

    // Looping animations run only while their panel is on screen.
    const zones = document.querySelectorAll<HTMLElement>('.anim-zone')
    const zoneIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('anim-on', e.isIntersecting)),
      { rootMargin: '10% 0px' },
    )
    zones.forEach((z) => zoneIo.observe(z))
    return () => {
      io.disconnect()
      zoneIo.disconnect()
    }
  }, [])
}
