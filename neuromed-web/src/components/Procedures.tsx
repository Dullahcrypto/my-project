import { useEffect, useRef } from 'react'
import clips from '../clips.json'
import { Eyebrow } from './Sections'
import { SplitWords } from './SplitWords'

type Clip = { slug: string; mixkit: number; title: string; tag: string }

// Bento layout: two wide tiles, four square ones.
const SPAN = [
  'col-span-2 aspect-[16/10] md:col-span-2 md:row-span-2 md:aspect-auto',
  'aspect-[4/5] md:aspect-auto',
  'aspect-[4/5] md:aspect-auto',
  'col-span-2 aspect-[16/9] md:col-span-1 md:aspect-auto',
  'aspect-[4/5] md:aspect-auto',
  'aspect-[4/5] md:aspect-auto',
]

/**
 * Short, silent procedure clips that play only while on screen. Nothing is
 * downloaded until a tile is about to scroll into view, files are ~6 s at
 * 480p (built at deploy time), and off-screen clips pause to save battery.
 */
export function Procedures() {
  const gridRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const videos = Array.from(grid.querySelectorAll<HTMLVideoElement>('video'))

    for (const v of videos) {
      v.muted = true
      v.defaultMuted = true
      v.setAttribute('muted', '')
      v.setAttribute('playsinline', '')
      // Start as soon as there is something to show, if the tile is on screen.
      const kick = () => {
        if (v.dataset.visible && v.paused && !v.dataset.userPaused) v.play().catch(() => {})
      }
      v.addEventListener('loadeddata', kick)
      v.addEventListener('canplay', kick)
      // A tap plays or pauses (needed where Low Power Mode blocks autoplay).
      v.parentElement?.addEventListener('click', () => {
        if (!v.src) v.src = v.dataset.src!
        if (v.paused) {
          delete v.dataset.userPaused
          v.play().catch(() => {})
        } else {
          v.dataset.userPaused = '1'
          v.pause()
        }
      })
      const fallback = v.dataset.fallback!
      v.addEventListener('error', () => {
        if (v.src && !v.src.startsWith(fallback)) {
          v.src = fallback
          v.load()
          if (v.dataset.visible) v.play().catch(() => {})
        }
      })
    }

    // Load a little before the tile arrives, play only while it is visible.
    const loader = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement
          if (e.isIntersecting && !v.src) {
            v.src = v.dataset.src!
            v.preload = 'auto'
            loader.unobserve(v)
          }
        }),
      { rootMargin: '300px 0px' },
    )
    const player = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement
          if (e.isIntersecting) {
            v.dataset.visible = '1'
            if (!v.src) v.src = v.dataset.src!
            if (!v.dataset.userPaused) v.play().catch(() => {})
          } else {
            delete v.dataset.visible
            v.pause()
          }
        }),
      { threshold: 0.35 },
    )
    videos.forEach((v) => {
      loader.observe(v)
      player.observe(v)
    })
    return () => {
      loader.disconnect()
      player.disconnect()
    }
  }, [])

  return (
    <section id="procedures" aria-labelledby="procedures-title" className="relative overflow-x-clip py-16 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-16 lg:px-20">
        <div className="reveal grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-end md:gap-16">
          <div>
            <Eyebrow>Procedures</Eyebrow>
            <h2
              id="procedures-title"
              className="text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl"
            >
              <SplitWords text="See how the work is done." />
            </h2>
          </div>
          <p className="max-w-md text-base font-normal leading-relaxed text-white/75 md:text-lg">
            A look at the tests and treatments behind our services, from brain imaging review to laboratory work and
            infusion therapy.
          </p>
        </div>

        <ul
          ref={gridRef}
          className="mt-10 grid grid-cols-2 gap-3 md:mt-16 md:auto-rows-[15rem] md:grid-cols-3 md:gap-4 lg:auto-rows-[17rem]"
        >
          {(clips as Clip[]).map((c, i) => (
            <li
              key={c.slug}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] ${SPAN[i] ?? 'aspect-[4/5]'}`}
            >
              <video
                data-src={`/video/clips/${c.slug}.mp4`}
                data-fallback={`https://assets.mixkit.co/videos/${c.mixkit}/${c.mixkit}-360.mp4`}
                poster={`/video/clips/${c.slug}.webp`}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070c]/90 via-[#05070c]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70 md:text-[11px]">{c.tag}</p>
                <h3 className="mt-1 text-sm font-semibold leading-snug text-white sm:text-base md:text-lg">{c.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
