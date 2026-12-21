import { MessageCircle, Phone } from 'lucide-react'
import { CLINIC, WHATSAPP_URL } from '../data'
import { Logo } from './Nav'

export function Footer({ withCta = true }: { withCta?: boolean }) {
  return (
    <footer className="relative mt-10 overflow-hidden rounded-t-[2rem] bg-ink pb-28 pt-16 text-white md:rounded-t-[2.5rem]">
      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-16 lg:px-20">
        {withCta && (
          <div className="flex flex-col gap-8 pb-16 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-2xl text-4xl font-black leading-[1.0] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl">
              Your brain deserves a specialist.
            </h2>
            <a
              href="/#book"
              className="inline-flex min-h-11 w-max items-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink transition duration-300 hover:bg-white/90"
            >
              Book an appointment
            </a>
          </div>
        )}
        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 text-sm font-semibold text-white/70 md:flex-row md:items-center md:justify-between">
          <span className="flex items-center gap-3">
            <Logo className="h-7 w-11" />
            <span>
              © {new Date().getFullYear()} {CLINIC.name}, Abuja. Photos are illustrative (Pexels and Unsplash); clips from Mixkit.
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
      className="fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-md gap-1 rounded-full bg-ink/95 p-1.5 shadow-[0_14px_34px_-12px_rgba(10,20,48,0.7)] ring-1 ring-white/10 backdrop-blur"
    >
      <a href={`tel:${CLINIC.phones[0].tel}`} className="flex flex-1 items-center justify-center gap-2 rounded-full min-h-11 py-2.5 text-sm font-bold text-white">
        <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> Call
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="flex flex-1 items-center justify-center gap-2 rounded-full min-h-11 py-2.5 text-sm font-bold text-white">
        <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" /> WhatsApp
      </a>
      <a href="#book" className="flex flex-1 items-center justify-center rounded-full bg-accent min-h-11 py-2.5 text-sm font-bold text-white">
        Book a visit
      </a>
    </nav>
  )
}
