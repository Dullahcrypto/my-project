import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { HERO_VIDEO } from '../data'

/**
 * The brain video, shown in a rounded frame in the hero. It fills its parent,
 * which sets the size and corners.
 */
export function BackgroundVideo() {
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
    <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-ink">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full scale-[1.08] object-cover"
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
        aria-hidden="true"
      />
      {/* Soft shade at the bottom so the chips on top stay readable. */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden="true" />

      <button
        type="button"
        onClick={togglePause}
        aria-label={paused ? 'Play video' : 'Pause video'}
        className={`liquid-glass absolute right-4 top-4 z-10 h-9 w-9 items-center justify-center rounded-full bg-black/30 transition duration-300 hover:bg-white/10 ${playing ? 'flex' : 'hidden'}`}
      >
        {paused ? (
          <Play className="h-3.5 w-3.5 text-white/85" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5 text-white/85" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>
    </div>
  )
}
