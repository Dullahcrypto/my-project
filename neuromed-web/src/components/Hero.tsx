import { useEffect, useState } from 'react'
import { ArrowRight, Phone } from 'lucide-react'
import { CLINIC } from '../data'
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
          <h1
            className="text-[2.6rem] font-semibold leading-[0.98] text-white sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ letterSpacing: '-0.05em' }}
          >
            <SplitWords text="Answers for Your" step={0.07} />
            <br />
            <SplitWords text="Brain & Nerves" step={0.07} offset={3} />
          </h1>

          <p className="hero-fade mt-5 max-w-md text-base font-medium text-white/85 sm:mt-6 md:text-lg">
            Specialist neurology in Jabi, Abuja. Consultation, tests and treatment under one roof.
          </p>

          <div className="hero-fade hero-fade-2 mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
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

      </div>
    </section>
  )
}
