import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Phone, Play } from 'lucide-react'
import { CLINIC, HERO_VIDEO } from '../data'
import { Nav } from './Nav'

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)

  // Phones only autoplay a video that is muted *as an HTML attribute* when it
  // loads, and React sets `muted` only as a property. So set both by hand,
  // then start playback, and try again on the first touch or when the tab
  // comes back (iOS Low Power Mode and data savers can refuse the first try).
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.defaultMuted = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')

    const tryPlay = () => {
      if (!video.paused || video.dataset.userPaused) return
      video.play().catch(() => {})
    }
    tryPlay()
    const onVisible = () => document.visibilityState === 'visible' && tryPlay()
    video.addEventListener('canplay', tryPlay)
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('touchstart', tryPlay, { passive: true })
    window.addEventListener('scroll', tryPlay, { passive: true })
    return () => {
      video.removeEventListener('canplay', tryPlay)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('touchstart', tryPlay)
      window.removeEventListener('scroll', tryPlay)
    }
  }, [])

  // A pause button, so anyone who finds the motion distracting can stop it.
  const togglePause = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      delete video.dataset.userPaused
      video.play().catch(() => {})
      setPaused(false)
    } else {
      video.dataset.userPaused = '1'
      video.pause()
      setPaused(true)
    }
  }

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
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${playing ? 'opacity-100' : 'opacity-0'}`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onPlaying={() => setPlaying(true)}
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>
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
        className={`relative z-10 flex flex-1 outline-none flex-col justify-center px-5 pb-24 transition-opacity duration-500 sm:px-8 sm:pb-10 md:px-16 md:pb-14 lg:px-20 ${
          menuOpen ? 'pointer-events-none opacity-0 md:pointer-events-auto md:opacity-100' : 'opacity-100'
        }`}
      >
        <div className="max-w-4xl">
          <h1
            className="text-[2.6rem] font-semibold leading-[0.98] text-white sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ letterSpacing: '-0.05em' }}
          >
            Answers for Your
            <br />
            Brain &amp; Nerves
          </h1>

          <p className="mt-5 max-w-md text-base font-medium text-white/85 sm:mt-6 md:text-lg">
            Specialist neurology in Jabi, Abuja. Consultation, tests and treatment under one roof.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition duration-300 hover:bg-white/85 sm:px-7"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              href={`tel:${CLINIC.phones[0].tel}`}
              className="liquid-glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white/10 sm:px-7"
            >
              <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Call Us
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className={`liquid-glass absolute bottom-24 right-5 h-9 w-9 items-center justify-center rounded-full transition duration-300 hover:bg-white/10 sm:right-8 md:bottom-10 md:right-16 lg:right-20 ${playing ? 'flex' : 'hidden'}`}
        >
          {paused ? (
            <Play className="h-3.5 w-3.5 text-white/85" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5 text-white/85" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  )
}
