import { Menu, MessageCircle, Phone, X } from 'lucide-react'
import { CLINIC, NAV_LINKS, WHATSAPP_URL } from '../data'

/** The clinic's own logo (a raster image until a vector version is available). */
export function Logo({ className = 'h-9 w-14' }: { className?: string }) {
  return (
    <img
      src="/img/logo.jpg"
      alt=""
      width={275}
      height={176}
      className={`${className} rounded-lg object-cover`}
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
    <a href="/#top" className="flex items-center gap-3 text-ink" aria-label={`${CLINIC.name}, home`}>
      <Logo />
      <span className="leading-tight">
        <span className="block font-display text-[17px] font-extrabold">Neuromed</span>
        <span className="block text-[12px] font-semibold text-ink/60">Medical Clinic, Abuja</span>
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
              className={`block rounded-xl px-4 py-3 text-base font-bold transition-colors ${
                on ? 'bg-ink/[0.07] text-ink' : 'text-ink/70 hover:bg-ink/[0.04] hover:text-ink'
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
  const phone = CLINIC.phones[0]
  return (
    <div className="flex flex-col gap-2">
      <a href="/#book" onClick={onPick} className="btn-primary w-full">
        Book a visit
      </a>
      <a href={`tel:${phone.tel}`} onClick={onPick} className="btn-outline w-full">
        <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        {phone.label}
      </a>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener"
        className="mt-1 inline-flex items-center justify-center gap-2 py-2 text-sm font-bold text-ink/70 hover:text-ink"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        WhatsApp us
      </a>
    </div>
  )
}

/**
 * The menu sits down the left side on computers. On phones and tablets a
 * top bar holds the logo and a button that slides the same menu in from the side.
 */
export function Nav({ menuOpen, setMenuOpen, current = 'Home' }: NavProps) {
  const close = () => setMenuOpen(false)
  return (
    <>
      <aside
        className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between border-r border-ink/10 bg-paper px-5 py-8 lg:flex"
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

      <div className="relative z-50 flex items-center justify-between px-5 pt-5 sm:px-8 lg:hidden">
        <Brand />
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-ink/15 text-ink"
        >
          {menuOpen ? <X className="h-5 w-5" strokeWidth={2} /> : <Menu className="h-5 w-5" strokeWidth={2} />}
        </button>
      </div>

      {/* Phone drawer: shade on the right, menu sliding in from the left. */}
      <div
        className={`fixed inset-0 z-40 bg-ink/40 transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        className={`fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-xs flex-col justify-between bg-paper px-5 py-6 shadow-xl transition-transform duration-300 ease-out lg:hidden ${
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
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink"
            >
              <X className="h-5 w-5" strokeWidth={2} />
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
