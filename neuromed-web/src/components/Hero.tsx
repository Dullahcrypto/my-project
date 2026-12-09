import { useEffect, useRef, useState } from 'react'
import { ArrowRight, TriangleAlert } from 'lucide-react'
import { HERO_VIDEO, WHATSAPP_URL } from '../data'
import { Nav } from './Nav'

const AVATARS = [
  { src: '/img/av_elder.webp', alt: '' },
  { src: '/img/av_woman.webp', alt: '' },
  { src: '/img/av_parents.webp', alt: '' },
  { src: '/img/av_man.webp', alt: '' },
]

// Nine squares arranged as a small triangle (rows of 1, 2, 3 … trimmed to 9).
const TRIANGLE_DOTS = [
  [8.75, 0],
  [5.5, 4.5], [12, 4.5],
  [2.25, 9], [8.75, 9], [15.25, 9],
  [0, 13.5], [5.5, 13.5], [12, 13.5],
] as const

function TriangleIcon() {
  return (
    <span className="relative block h-5 w-5" aria-hidden="true">
      {TRIANGLE_DOTS.map(([x, y], i) => (
        <span key={i} className="absolute bg-white/60" style={{ left: x, top: y, width: 2.5, height: 2.5 }} />
      ))}
    </span>
  )
}

function GridIcon() {
  return (
    <span className="grid w-max grid-cols-3 gap-[2px]" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className={`h-1 w-1 rounded-[1px] ${i % 2 === 0 ? 'bg-white/60' : 'bg-white/0'}`} />
      ))}
    </span>
  )
}

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Respect "reduce motion": keep the first frame instead of looping footage.
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => {
      const video = videoRef.current
      if (!video) return
      if (media.matches) video.pause()
      else video.play().catch(() => {})
    }
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])

  // Close the menu with Escape, and stop the page scrolling under it.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <section id="top" className="relative flex h-[100svh] min-h-[640px] flex-col overflow-hidden bg-ink">
      {/* Fallback colour field, visible until (or if) the video loads. */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60% 50% at 70% 40%, rgba(111,140,255,0.35), transparent 70%), radial-gradient(50% 50% at 20% 80%, rgba(56,189,248,0.18), transparent 70%), #05070c',
        }}
      />
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      />
      {/* Gentle shading so white text stays readable over any frame. */}
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(90deg, rgba(5,7,12,0.55) 0%, rgba(5,7,12,0.15) 55%, rgba(5,7,12,0) 100%), linear-gradient(180deg, rgba(5,7,12,0.35) 0%, rgba(5,7,12,0) 30%, rgba(5,7,12,0) 65%, rgba(5,7,12,0.75) 100%)',
        }}
      />

      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div
        id="content"
        tabIndex={-1}
        className={`relative z-10 flex flex-1 outline-none flex-col justify-between px-5 pb-24 transition-opacity duration-500 sm:px-8 sm:pb-10 md:px-16 md:pb-14 lg:px-20 ${
          menuOpen ? 'pointer-events-none opacity-0 md:pointer-events-auto md:opacity-100' : 'opacity-100'
        }`}
      >
        <div className="mt-14 max-w-2xl sm:mt-20 md:mt-28">
          <div className="liquid-glass mb-5 inline-flex items-center gap-2.5 rounded-full px-3 py-1.5 sm:mb-6 sm:gap-3 sm:px-4 sm:py-2">
            <span className="flex -space-x-2">
              {AVATARS.map((a) => (
                <img
                  key={a.src}
                  src={a.src}
                  alt={a.alt}
                  width={24}
                  height={24}
                  className="h-5 w-5 rounded-full border-2 border-white/20 object-cover sm:h-6 sm:w-6"
                />
              ))}
            </span>
            <span className="text-xs font-normal text-white/80 sm:text-sm">Neurology care for every age in Abuja</span>
          </div>

          <h1
            className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ letterSpacing: '-0.045em' }}
          >
            Answers for Your
            <br />
            Brain &amp; Nerves
          </h1>

          <p className="mt-4 max-w-md text-sm font-normal text-white/85 sm:mt-5 sm:text-base md:text-lg">
            Specialist neurology. EEG, EMG and nerve tests under one roof.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
            <a
              href="#book"
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10 sm:px-7 sm:py-3.5"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="text-sm font-normal text-white/85 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
            >
              or message us on WhatsApp
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end gap-6 sm:gap-10 md:gap-16">
            <div>
              <TriangleIcon />
              <p className="mt-3 text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl md:text-3xl">6 Days</p>
              <p className="text-xs font-normal text-white/75 sm:text-sm">Open every week</p>
            </div>
            <div>
              <GridIcon />
              <p className="mt-3 text-xl font-semibold tracking-[-0.03em] text-white sm:text-2xl md:text-3xl">EEG · EMG · NCS</p>
              <p className="text-xs font-normal text-white/75 sm:text-sm">Tested on-site</p>
            </div>
          </div>

          <a
            href="tel:112"
            className="liquid-glass group flex max-w-sm items-start gap-3 rounded-2xl px-4 py-3 transition duration-300 hover:bg-white/10"
          >
            <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" strokeWidth={1.75} aria-hidden="true" />
            <span className="text-xs font-normal leading-relaxed text-white/80 sm:text-sm">
              <strong className="font-medium text-white">Sudden weakness, a drooping face or slurred speech?</strong> It may
              be a stroke. <span className="font-medium text-white underline underline-offset-2">Call 112 now</span>, don’t book.
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
