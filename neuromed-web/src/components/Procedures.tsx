import { useEffect, useRef, useState } from 'react'
import clips from '../clips.json'
import { SplitWords } from './SplitWords'

type Clip = { slug: string; mixkit: number; title: string; tag: string }
const CLIPS = clips as Clip[]

const local = (c: Clip) => `/video/clips/${c.slug}.mp4`
const remote = (c: Clip) => `https://assets.mixkit.co/videos/${c.mixkit}/${c.mixkit}-360.mp4`

/**
 * One large screen that plays the procedure clips one after another, with a
 * row of thumbnails to jump to any of them. Only one small clip (about 6 s,
 * 480p, built at deploy time) loads at a time, and only once the section is
 * near, so it stays light on phones.
 */
export function Procedures() {
  const stageRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [index, setIndex] = useState(0)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const clip = CLIPS[index]

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const nearIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '600px 0px' })
    const seenIo = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    nearIo.observe(el)
    seenIo.observe(el)
    return () => {
      nearIo.disconnect()
      seenIo.disconnect()
    }
  }, [])

  // Phones only autoplay a video that is muted as an HTML attribute.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('muted', '')
    v.setAttribute('playsinline', '')
  }, [])

  // Load the current clip, and play it only while the screen is in view.
  useEffect(() => {
    const v = videoRef.current
    if (!v || !near) return
    const want = local(clip)
    if (!v.src.endsWith(want) && !v.src.startsWith(remote(clip))) {
      v.src = want
      v.load()
    }
    if (visible) v.play().catch(() => {})
    else v.pause()
  }, [near, visible, clip])

  // Each clip plays twice through (about 12 s), then the next one starts.
  useEffect(() => {
    if (!visible) return
    const t = globalThis.setTimeout(() => setIndex((i) => (i + 1) % CLIPS.length), 12000)
    return () => globalThis.clearTimeout(t)
  }, [visible, index])

  return (
    <section id="procedures" aria-labelledby="procedures-title" className="relative overflow-x-clip py-16 md:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-16 lg:px-20">
        <div className="reveal">
          <p className="eyebrow mb-4">Procedures</p>
          <h2
            id="procedures-title"
            className="text-balance text-3xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-4xl md:text-5xl"
          >
            <SplitWords text="See how the work is done." />
          </h2>
          <p className="mt-5 max-w-[65ch] text-left min-[380px]:text-justify hyphens-auto text-pretty text-base font-medium leading-relaxed text-white/80 md:text-lg">
            Short clips from the tests and treatments behind our services. Tap any of them to watch.
          </p>
        </div>

        <div
          ref={stageRef}
          className="liquid-glass glass-panel relative mt-10 aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-[16/9] lg:aspect-[21/9] md:mt-14"
        >
          <video
            ref={videoRef}
            key="stage"
            poster={`/video/clips/${clip.slug}.webp`}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onError={(e) => {
              const v = e.currentTarget
              if (!v.src.startsWith(remote(clip))) {
                v.src = remote(clip)
                v.load()
                if (visible) v.play().catch(() => {})
              }
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-[#05070c]/50" aria-hidden="true" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
            <div className="liquid-glass rounded-2xl bg-black/50 px-3 py-2 sm:px-4 sm:py-3" aria-live="polite">
              <p className="hidden text-sm font-medium text-white/80 sm:block">{clip.tag}</p>
              <h3 className="text-base font-semibold leading-snug text-white sm:text-2xl">{clip.title}</h3>
            </div>
            <span className="shrink-0 text-sm font-semibold tabular-nums text-white/80">
              {String(index + 1).padStart(2, '0')} / {String(CLIPS.length).padStart(2, '0')}
            </span>
          </div>
          {/* Progress for the current clip. */}
          <span className="absolute inset-x-0 top-0 h-1 bg-white/15" aria-hidden="true">
            <span
              key={`${index}-${visible}`}
              className="block h-full bg-white/80"
              style={{ animation: visible ? 'clip-progress 12s linear forwards' : 'none', width: visible ? undefined : 0 }}
            />
          </span>
        </div>

        <ul className="no-scrollbar -mx-5 mt-4 flex snap-x scroll-px-5 gap-3 sm:scroll-px-0 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-6 sm:overflow-visible sm:px-0">
          {CLIPS.map((c, i) => (
            <li key={c.slug} className="w-[38%] shrink-0 snap-start sm:w-auto">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Play: ${c.title}`}
                aria-current={i === index}
                className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl ring-1 transition duration-300 ${
                  i === index ? 'ring-2 ring-white' : 'opacity-70 ring-white/15 hover:opacity-100'
                }`}
              >
                {near && (
                  <img src={`/video/clips/${c.slug}.webp`} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-[#05070c]/70 px-2 py-1.5 text-left text-xs font-semibold leading-tight text-white">
                  {c.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
