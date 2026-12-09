import { useEffect, useRef } from 'react'
import { Eyebrow } from './Sections'

const PHOTOS = [
  { src: '/img/stack_hijab.webp', alt: 'A young doctor in a hijab wearing a stethoscope', label: 'Specialist care', pos: '50% 20%', w: 800, h: 1000 },
  { src: '/img/rib_family.webp', alt: 'A smiling family of women in hijabs with a young boy', label: 'Families', pos: '50% 40%', w: 700, h: 985 },
  { src: '/img/rib_parents.webp', alt: 'Nigerian parents holding a toddler and a newborn baby', label: 'New parents', pos: '50% 30%', w: 700, h: 980 },
  { src: '/img/rib_elder.webp', alt: 'An elderly Nigerian man in traditional attire and cap', label: 'Grandparents', pos: '50% 25%', w: 700, h: 1007 },
  { src: '/img/rib_woman.webp', alt: 'A young woman in a patterned dress and headscarf standing outdoors', label: 'Young adults', pos: '50% 30%', w: 700, h: 1050 },
  { src: '/img/rib_man.webp', alt: 'A man with a wide smile outdoors', label: 'Working adults', pos: '50% 25%', w: 700, h: 1050 },
]

// Resting tilt and offset for each card once it has landed on the pile.
const REST = [
  { r: -6, x: -14 },
  { r: 4, x: 10 },
  { r: -3, x: -6 },
  { r: 7, x: 16 },
  { r: -5, x: -12 },
  { r: 2, x: 4 },
]

/**
 * Photos that fly up and land on top of each other as you scroll. The
 * section is tall; its inner stage sticks to the screen while the cards play.
 */
export function PhotoStack() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ticking = false
    const n = PHOTOS.length
    // Measure once (and on resize), so scrolling only does arithmetic.
    let top = 0
    let total = 1
    const measure = () => {
      const el = sectionRef.current
      if (!el) return
      top = el.getBoundingClientRect().top + window.scrollY
      total = Math.max(el.offsetHeight - window.innerHeight, 1)
    }
    measure()
    let last = -1
    const update = () => {
      ticking = false
      const progress = Math.min(Math.max((window.scrollY - top) / total, 0), 1)
      if (progress === last) return
      last = progress
      cardRefs.current.forEach((card, i) => {
        if (!card) return
        // The first card is already in place; the rest arrive in turn.
        const p = i === 0 ? 1 : Math.min(Math.max(progress * (n - 0.6) - (i - 1), 0), 1)
        const ease = 1 - Math.pow(1 - p, 3)
        const { r, x } = REST[i]
        const y = (1 - ease) * 115 // vh below the stage
        const rot = r + (1 - ease) * (i % 2 ? 18 : -18)
        // Cards underneath sink back a little as new ones land on top.
        const above = Math.min(Math.max(progress * (n - 0.6) - i, 0), n)
        const scale = 1 - Math.min(above, 3) * 0.035
        card.style.transform = reduce
          ? `rotate(${r}deg)`
          : `translate3d(${x}px, ${y}vh, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
        card.style.opacity = reduce ? '1' : String(Math.min(ease * 1.4, 1))
      })
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    const onResize = () => {
      measure()
      last = -1
      onScroll()
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    window.addEventListener('load', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
    }
  }, [])

  return (
    <section ref={sectionRef} aria-labelledby="people-title" className="relative h-[340svh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <div className="mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8 md:px-16 md:pt-24 lg:px-20">
          <Eyebrow>Who we care for</Eyebrow>
          <div className="grid gap-4 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-16">
            <h2 id="people-title" className="text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
              Every age. Every family in Abuja.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              A child with seizures. A parent after a stroke. A grandparent with numb feet or a failing memory. Neurology
              touches the whole family, and so do we.
            </p>
          </div>
        </div>

        <div className="relative mx-auto mt-6 w-full flex-1 md:mt-10">
          {PHOTOS.map((p, i) => (
            <figure
              key={p.src}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className="absolute left-1/2 top-1/2 -ml-[min(36vw,150px)] -mt-[min(48vw,200px)] h-[min(96vw,400px)] w-[min(72vw,300px)] overflow-hidden rounded-[1.75rem] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] md:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-white/25 will-change-transform md:-ml-[170px] md:-mt-[220px] md:h-[440px] md:w-[340px]"
              style={{ zIndex: i + 1, opacity: i === 0 ? 1 : 0 }}
            >
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" className="h-full w-full object-cover" style={{ objectPosition: p.pos }} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
              <figcaption className="absolute bottom-4 left-4 rounded-full bg-black/55 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/25">
                {p.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
