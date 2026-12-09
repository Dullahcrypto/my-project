import { MessageCircle, Phone } from 'lucide-react'
import { CLINIC, WHATSAPP_URL } from '../data'
import { Logo } from './Nav'

export function Footer({ withCta = true }: { withCta?: boolean }) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pb-28 pt-16 md:pb-14">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-glow/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-16 lg:px-20">
        {withCta && (
          <div className="flex flex-col gap-8 pb-16 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl" style={{ letterSpacing: '-0.045em' }}>
              Your brain deserves a specialist.
            </h2>
            <a
              href="/#book"
              className="liquid-glass inline-flex w-max items-center rounded-full px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
            >
              Book an appointment
            </a>
          </div>
        )}
        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 text-sm font-normal text-white/65 md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-3">
            <Logo className="h-7 w-11" />
            <span>
              © {new Date().getFullYear()} {CLINIC.name}, Abuja · Photos are illustrative (Pexels)
            </span>
          </span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
            {[
              ['/#services', 'Services'],
              ['/#faq', 'FAQ'],
              ['/#contact', 'Contact'],
              ['/privacy.html', 'Privacy'],
            ].map(([href, label]) => (
              <a key={href} href={href} className="inline-block py-1.5 text-white/75 hover:text-white">
                {label}
              </a>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="inline-block py-1.5 text-white/75 hover:text-white">
              WhatsApp
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

/** Sticky quick-contact bar on phones. */
export function MobileBar() {
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-3 bottom-3 z-30 flex gap-1 rounded-full bg-[#0b0f19]/90 p-1.5 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9)] ring-1 ring-white/20 md:hidden"
    >
      <a href={`tel:${CLINIC.phones[0].tel}`} className="flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm font-medium text-white">
        <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> Call
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm font-medium text-white">
        <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> WhatsApp
      </a>
      <a href="#book" className="flex flex-1 items-center justify-center rounded-full bg-white py-2.5 text-sm font-semibold text-ink">
        Book
      </a>
    </nav>
  )
}
