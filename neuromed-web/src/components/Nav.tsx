import { Menu, Phone, X } from 'lucide-react'
import { CLINIC, NAV_LINKS } from '../data'

/** The clinic's own logo (a raster image until a vector version is available). */
export function Logo({ className = 'h-9 w-14 md:h-10 md:w-[62px]' }: { className?: string }) {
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
            <span className="block text-[11px] font-normal text-white/75">Medical Clinic, Abuja</span>
          </span>
        </a>

        <div className="liquid-glass hidden items-center gap-8 rounded-full px-8 py-3 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={link.label === current ? 'page' : undefined}
              className={`text-sm font-medium transition-opacity hover:opacity-100 ${
                link.label === current ? 'text-white' : 'text-white/85'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a href="/#book" className="-my-1 rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink transition hover:bg-white/90">
            Book a visit
          </a>
        </div>

        <a
          href={`tel:${phone.tel}`}
          aria-label={`Call the clinic on ${phone.label}`}
          title={`Call ${phone.label}`}
          className="liquid-glass hidden h-11 w-11 items-center justify-center rounded-full transition duration-300 hover:bg-white/10 md:flex"
        >
          <Phone className="h-[18px] w-[18px] text-white/80" strokeWidth={1.5} />
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="liquid-glass relative z-50 flex h-11 w-11 items-center justify-center rounded-full md:hidden"
        >
          <Menu
            className={`absolute h-5 w-5 text-white/90 transition-[opacity,transform] duration-200 ${
              menuOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`}
            strokeWidth={1.5}
          />
          <X
            className={`absolute h-5 w-5 text-white/90 transition-[opacity,transform] duration-200 ${
              menuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
            }`}
            strokeWidth={1.5}
          />
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-black/80 backdrop-blur-xl transition-[opacity,visibility] duration-500 ease-out md:hidden ${
          menuOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div
          className={`flex h-full flex-col items-center justify-center gap-4 transition-transform duration-500 ease-out ${
            menuOpen ? 'translate-y-0' : '-translate-y-8'
          }`}
        >
          {[...NAV_LINKS, { href: '/#book', label: 'Book a visit' }].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-2 text-2xl font-medium ${link.label === current ? 'text-white' : 'text-white/85'}`}
            >
              {link.label}
            </a>
          ))}
          <a href={`tel:${phone.tel}`} onClick={() => setMenuOpen(false)} className="mt-2 flex flex-col items-center gap-3">
            <span className="liquid-glass flex h-12 w-12 items-center justify-center rounded-full">
              <Phone className="h-5 w-5 text-white/80" strokeWidth={1.5} />
            </span>
            <span className="text-sm font-normal text-white/75">Call {phone.label}</span>
          </a>
        </div>
      </div>
    </>
  )
}
