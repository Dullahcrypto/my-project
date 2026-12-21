import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { Nav } from './Nav'
import { SplitWords } from './SplitWords'
import { BackgroundVideo } from './BackgroundVideo'
import { CLINIC } from '../data'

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

  const phone = CLINIC.phones[0]

  return (
    <section id="top" className="relative overflow-hidden">
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div
        id="content"
        tabIndex={-1}
        className={`relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-10 outline-none transition-opacity duration-500 sm:px-8 md:px-16 md:pb-24 md:pt-14 lg:min-h-[100svh] lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:px-14 lg:py-16 ${
          menuOpen ? 'pointer-events-none opacity-0 md:pointer-events-auto md:opacity-100' : 'opacity-100'
        }`}
      >
        <div className={`hero-in ${loaded ? 'is-in' : ''}`}>
          <h1 className="text-[3.1rem] font-black leading-[0.95] tracking-[-0.04em] text-ink sm:text-7xl lg:text-[4.6rem] xl:text-[5.4rem]">
            <SplitWords text="Neuromed" step={0.07} />
            <br />
            <span className="text-accent">
              <SplitWords text="Medical Clinic" step={0.07} offset={1} />
            </span>
          </h1>

          <p className="hero-fade hero-fade-2 mt-6 max-w-xl text-lg font-semibold leading-snug text-ink/75 md:text-xl">
            A neurology clinic in Jabi, Abuja. Consultation, tests and treatment for every age, under one roof.
          </p>

          <div className="hero-fade hero-fade-2 mt-8 flex flex-wrap gap-3">
            <a href="#book" className="btn-primary">
              Book a visit
            </a>
            <a href={`tel:${phone.tel}`} className="btn-outline">
              <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              {phone.label}
            </a>
          </div>
        </div>

        <div className="hero-fade hero-fade-2 relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/11] lg:aspect-[4/5]">
            <BackgroundVideo />
          </div>
        </div>
      </div>

    </section>
  )
}
