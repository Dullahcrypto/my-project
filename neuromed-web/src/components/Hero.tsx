import { useEffect, useState } from 'react'
import { Nav } from './Nav'
import { SplitWords } from './SplitWords'

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setLoaded(true))
    return () => cancelAnimationFrame(id)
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
    <section id="top" className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden">
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div
        id="content"
        tabIndex={-1}
        className={`relative z-10 flex flex-1 outline-none flex-col justify-center px-5 pb-24 transition-opacity duration-500 sm:px-8 sm:pb-10 md:px-16 md:pb-14 lg:px-20 ${
          menuOpen ? 'pointer-events-none opacity-0 md:pointer-events-auto md:opacity-100' : 'opacity-100'
        }`}
      >
        <div className={`hero-in max-w-4xl ${loaded ? 'is-in' : ''}`}>
          <p className="hero-fade mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/80 sm:mb-6 sm:text-sm">
            Neurology clinic · Jabi, Abuja
          </p>
          <h1
            className="text-[2.9rem] font-semibold leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ letterSpacing: '-0.05em' }}
          >
            <SplitWords text="Neuromed" step={0.07} />
            <br />
            <SplitWords text="Medical Clinic" step={0.07} offset={1} />
          </h1>

          <p className="hero-fade hero-fade-2 mt-5 max-w-lg text-base font-medium text-white/85 sm:mt-6 md:text-xl">
            Specialist neurologists caring for every age, from children to grandparents.
          </p>
        </div>

      </div>
    </section>
  )
}
