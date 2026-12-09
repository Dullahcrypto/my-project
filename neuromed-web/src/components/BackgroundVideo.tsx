import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { HERO_VIDEO } from '../data'

/**
 * The brain video, fixed behind the whole homepage. As you scroll it slowly
 * zooms and drifts, and a dark veil deepens so the sections stay readable.
 */
export function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const veilRef = useRef<HTMLDivElement>(null)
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
      if (!video.src || !video.paused || video.dataset.userPaused) return
      video.play().catch(() => {})
    }

    // Load the video only after the page itself has loaded, so it never
    // competes with text, images and fonts. Prefer the small copies made at
    // build time (a phone gets a much lighter file); if they are missing,
    // fall back to the original URL.
    const phone = window.matchMedia('(max-width: 767px)').matches
    const local = phone ? '/video/hero-mobile.mp4' : '/video/hero-desktop.mp4'
    const onError = () => {
      if (video.src.endsWith(local)) {
        video.src = HERO_VIDEO
        video.load()
        tryPlay()
      }
    }
    video.addEventListener('error', onError)
    const start = () => {
      video.preload = 'auto'
      video.src = local
      video.load()
      tryPlay()
    }
    const idle = (cb: () => void) =>
      'requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 1500 }) : globalThis.setTimeout(cb, 300)
    if (document.readyState === 'complete') idle(start)
    else window.addEventListener('load', () => idle(start), { once: true })
    // Once it is playing, stop listening to every touch and scroll.
    const onPlaying = () => {
      window.removeEventListener('touchstart', tryPlay)
      window.removeEventListener('scroll', tryPlay)
    }
    video.addEventListener('playing', onPlaying, { once: true })
    tryPlay()
    const onVisible = () => document.visibilityState === 'visible' && tryPlay()
    video.addEventListener('canplay', tryPlay)
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('touchstart', tryPlay, { passive: true })
    window.addEventListener('scroll', tryPlay, { passive: true })
    return () => {
      video.removeEventListener('canplay', tryPlay)
      video.removeEventListener('error', onError)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('touchstart', tryPlay)
      window.removeEventListener('scroll', tryPlay)
    }
  }, [])

  // Scroll-linked shift: zoom and drift the video, deepen the veil.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Phones: zooming a full-screen video every frame is what makes scrolling
    // stutter, so there only the (cheap) veil fades; the video stays still.
    const phone = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches
    let ticking = false
    const update = () => {
      ticking = false
      const vh = window.innerHeight
      const y = window.scrollY
      const hero = Math.min(y / vh, 1) // 0 → 1 over the first screen
      const page = y / Math.max(document.documentElement.scrollHeight - vh, 1) // 0 → 1 over the page
      if (veilRef.current) veilRef.current.style.opacity = String(0.15 + hero * 0.6)
      if (videoRef.current && !reduce && !phone) {
        const scale = 1.05 + hero * 0.12 + page * 0.15
        const drift = Math.sin(page * Math.PI * 2) * 3
        videoRef.current.style.transform = `translate3d(${drift}%, ${-page * 4}%, 0) scale(${scale.toFixed(3)})`
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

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

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh] overflow-hidden bg-ink" aria-hidden="true">
        {/* Colour field, visible until (or if) the video loads. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 50% at 70% 40%, rgba(111,140,255,0.35), transparent 70%), radial-gradient(50% 50% at 20% 80%, rgba(56,189,248,0.18), transparent 70%), #05070c',
          }}
        />
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover md:will-change-transform`}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/video/hero-poster.webp"
          disablePictureInPicture
          disableRemotePlayback
          onPlaying={() => setPlaying(true)}
          tabIndex={-1}
        />
        {/* Veil: light over the first screen, darker as you read on. */}
        <div ref={veilRef} className="absolute inset-0 bg-ink" style={{ opacity: 0.15 }} />
        {/* Side shading so the headline stays readable over any frame. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5,7,12,0.55) 0%, rgba(5,7,12,0.15) 55%, rgba(5,7,12,0) 100%), linear-gradient(180deg, rgba(5,7,12,0.35) 0%, rgba(5,7,12,0) 30%, rgba(5,7,12,0) 70%, rgba(5,7,12,0.5) 100%)',
          }}
        />
      </div>

      <button
        type="button"
        onClick={togglePause}
        aria-label={paused ? 'Play background video' : 'Pause background video'}
        className={`liquid-glass fixed bottom-20 right-4 z-30 h-9 w-9 items-center justify-center rounded-full bg-black/30 transition duration-300 hover:bg-white/10 md:bottom-6 md:right-6 ${playing ? 'flex' : 'hidden'}`}
      >
        {paused ? (
          <Play className="h-3.5 w-3.5 text-white/85" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5 text-white/85" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </>
  )
}
