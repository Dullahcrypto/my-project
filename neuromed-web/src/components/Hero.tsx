import { useEffect, useState } from 'react'
import { Activity, CalendarCheck, Phone, Pill } from 'lucide-react'
import { Nav } from './Nav'
import { SplitWords } from './SplitWords'
import { BackgroundVideo } from './BackgroundVideo'
import { CLINIC } from '../data'

const FACTS = [
  { icon: Activity, title: 'EEG, EMG & NCS', text: 'Tests done on site' },
  { icon: CalendarCheck, title: 'Open 6 days', text: 'Saturdays included' },
  { icon: Pill, title: 'In-house pharmacy', text: 'Leave with your medicine' },
]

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
      {/* Soft blue light behind the headline. */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(closest-side,rgba(36,64,240,0.16),transparent)]"
        aria-hidden="true"
      />
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div
        id="content"
        tabIndex={-1}
        className={`relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-14 pt-10 outline-none transition-opacity duration-500 sm:px-8 md:px-16 md:pb-20 md:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:px-20 ${
          menuOpen ? 'pointer-events-none opacity-0 md:pointer-events-auto md:opacity-100' : 'opacity-100'
        }`}
      >
        <div className={`hero-in ${loaded ? 'is-in' : ''}`}>
          <p className="hero-fade eyebrow">Neurology clinic · Jabi, Abuja</p>
          <h1 className="mt-5 text-[3.1rem] font-black leading-[0.95] tracking-[-0.04em] text-ink sm:text-7xl lg:text-[5.6rem]">
            <SplitWords text="Neuromed" step={0.07} />
            <br />
            <span className="text-accent">
              <SplitWords text="Medical Clinic" step={0.07} offset={1} />
            </span>
          </h1>

          <p className="hero-fade hero-fade-2 mt-6 max-w-xl text-lg font-semibold leading-snug text-ink/75 md:text-xl">
            Specialist neurologists caring for every age, from children to grandparents. Consultation, tests and
            treatment, all under one roof.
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
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(10,20,48,0.55)] sm:aspect-[16/11] lg:aspect-[4/5]">
            <BackgroundVideo />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3">
              <p className="liquid-glass rounded-2xl px-4 py-3 text-white">
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-white/75">On site</span>
                <span className="block text-base font-bold sm:text-lg">Neurology & neurodiagnostics</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <ul className="relative z-10 mx-auto grid w-full max-w-7xl gap-3 px-5 pb-16 sm:grid-cols-3 sm:px-8 md:px-16 md:pb-24 lg:px-20">
        {FACTS.map((f) => (
          <li key={f.title} className="card flex items-center gap-4 rounded-2xl p-4 sm:p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <f.icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </span>
            <span>
              <strong className="block text-base font-extrabold text-ink">{f.title}</strong>
              <span className="block text-sm font-semibold text-ink/60">{f.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
