import { Menu, Phone, X } from 'lucide-react'
import { CLINIC, NAV_LINKS } from '../data'

export function Logo({ className = 'h-8 w-8 md:h-9 md:w-9' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 256 256" fill="#fff" aria-hidden="true">
      <path d="M 128 128 C 198.692 128 256 185.308 256 256 L 151.883 256 C 149.812 220.307 120.213 192 84 192 C 47.787 192 18.188 220.307 16.117 256 L 0 256 C 0 185.308 57.308 128 128 128 Z M 104.117 0 C 106.188 35.694 135.787 64 172 64 C 208.213 64 237.812 35.694 239.883 0 L 256 0 C 256 70.692 198.692 128 128 128 C 57.308 128 0 70.692 0 0 Z" />
    </svg>
  )
}

type NavProps = {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  /** Which link reads as the current page. */
  current?: string
}

export function Nav({ menuOpen, setMenuOpen, current = 'Home' }: NavProps) {
  const phone = CLINIC.phones[0]
  return (
    <>
      <nav
        aria-label="Main"
        className="relative z-50 flex items-center justify-between px-5 pt-6 sm:px-8 sm:pt-8 md:px-16 lg:px-20"
      >
        <a href="/#top" className="flex items-center gap-3 text-white" aria-label={`${CLINIC.name}, home`}>
          <Logo />
          <span className="leading-tight">
            <span className="block text-[15px] font-semibold tracking-[-0.01em]">Neuromed</span>
            <span className="block text-[11px] font-light text-white/60">Medical Clinic · Abuja</span>
          </span>
        </a>

        <div className="liquid-glass hidden items-center gap-8 rounded-full px-8 py-3 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={link.label === current ? 'page' : undefined}
              className={`text-sm font-medium transition-opacity hover:opacity-100 ${
                link.label === current ? 'text-white' : 'text-white/70'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="/#book" className="text-sm font-medium text-white/70 transition-opacity hover:opacity-100">
            Book
          </a>
        </div>

        <a
          href={`tel:${phone.tel}`}
          aria-label={`Call the clinic on ${phone.label}`}
          title={`Call ${phone.label}`}
          className="liquid-glass hidden h-10 w-10 items-center justify-center rounded-full transition duration-300 hover:bg-white/10 md:flex"
        >
          <Phone className="h-[18px] w-[18px] text-white/80" strokeWidth={1.5} />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="liquid-glass relative z-50 flex h-10 w-10 items-center justify-center rounded-full md:hidden"
        >
          <Menu
            className={`absolute h-5 w-5 text-white/90 transition-all duration-300 ${
              menuOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
            strokeWidth={1.5}
          />
          <X
            className={`absolute h-5 w-5 text-white/90 transition-all duration-300 ${
              menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
            }`}
            strokeWidth={1.5}
          />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-black/80 backdrop-blur-xl transition-opacity duration-500 ease-out md:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div
          className={`flex h-full flex-col items-center justify-center gap-8 transition-transform duration-500 ease-out ${
            menuOpen ? 'translate-y-0' : '-translate-y-8'
          }`}
        >
          {[...NAV_LINKS, { href: '/#book', label: 'Book a Visit' }].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-2xl font-medium ${link.label === current ? 'text-white' : 'text-white/70'}`}
            >
              {link.label}
            </a>
          ))}
          <a href={`tel:${phone.tel}`} onClick={() => setMenuOpen(false)} className="mt-2 flex flex-col items-center gap-3">
            <span className="liquid-glass flex h-12 w-12 items-center justify-center rounded-full">
              <Phone className="h-5 w-5 text-white/80" strokeWidth={1.5} />
            </span>
            <span className="text-sm font-light text-white/60">Call {phone.label}</span>
          </a>
        </div>
      </div>
    </>
  )
}
