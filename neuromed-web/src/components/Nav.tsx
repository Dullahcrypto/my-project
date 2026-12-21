import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { CLINIC, NAV_LINKS } from '../data'

/** The clinic's own logo (a raster image until a vector version is available). */
export function Logo({ className = 'h-9 w-14' }: { className?: string }) {
  return (
    <img
      src="/img/logo.jpg"
      alt=""
      width={275}
      height={176}
      className={`${className} rounded-lg object-cover ring-1 ring-white/20`}
    />
  )
}

type NavProps = {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  /** Which link reads as the current page. */
  current?: string
}

function Brand() {
  return (
    <a href="/#top" className="flex items-center gap-3 text-white" aria-label={`${CLINIC.name}, home`}>
      <Logo />
      <span className="leading-tight">
        <span className="block text-[15px] font-semibold tracking-[-0.01em]">Neuromed</span>
        <span className="block text-[11px] font-normal text-white/75">Medical Clinic, Abuja</span>
      </span>
    </a>
  )
}

/** The menu links, stacked. Used in the side panel and in the phone drawer. */
function Links({ current, onPick }: { current: string; onPick?: () => void }) {
  return (
    <ul className="flex flex-col gap-1">
      {NAV_LINKS.map((link) => {
        const on = link.label === current
        return (
          <li key={link.label}>
            <a
              href={link.href}
              onClick={onPick}
              aria-current={on ? 'page' : undefined}
              className={`block rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors ${
                on ? 'liquid-glass text-white' : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Contacts({ onPick }: { onPick?: () => void }) {
  return (
    <a href="/#book" onClick={onPick} className="flex min-h-11 w-full items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-white/90">
      Book a visit
    </a>
  )
}

/**
 * The menu sits down the left side on computers. On phones and tablets a
 * top bar holds the logo and a button that slides the same menu in from the side.
 */
export function Nav({ menuOpen, setMenuOpen, current = 'Home' }: NavProps) {
  const close = () => setMenuOpen(false)
  // On phones the bar stays at the top; once the page scrolls it gets a glass
  // backing so the menu button is always visible and readable.
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <aside
        className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between border-r border-white/15 bg-black/25 px-5 py-8 backdrop-blur-md lg:flex"
      >
        <div>
          <div className="px-2">
            <Brand />
          </div>
          <nav aria-label="Main" className="mt-12">
            <Links current={current} />
          </nav>
        </div>
        <Contacts />
      </aside>

      <div
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 transition-[background-color,padding,border-color] duration-300 sm:px-8 lg:hidden ${
          scrolled ? 'border-b border-white/10 bg-black/55 py-2.5 backdrop-blur-md' : 'border-b border-transparent py-5'
        }`}
      >
        <Brand />
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="liquid-glass flex h-11 w-11 items-center justify-center rounded-full text-white"
        >
          {menuOpen ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Phone drawer: shade on the right, menu sliding in from the left. */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        className={`fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-xs flex-col justify-between border-r border-white/15 bg-black/70 px-5 py-6 backdrop-blur-xl transition-transform duration-300 ease-out lg:hidden ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div>
          <div className="flex items-center justify-between px-2">
            <Brand />
            <button
              type="button"
              onClick={close}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Menu" className="mt-10">
            <Links current={current} onPick={close} />
          </nav>
        </div>
        <Contacts onPick={close} />
      </div>
    </>
  )
}
