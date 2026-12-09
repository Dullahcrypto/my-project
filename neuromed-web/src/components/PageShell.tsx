import { useEffect, useState, type ReactNode } from 'react'
import { Nav } from './Nav'
import { Footer } from './Footer'

/** Header, glow and footer for the inner pages (privacy, 404). */
export function PageShell({ children, current }: { children: ReactNode; current?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-ink">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(45% 35% at 85% 0%, rgba(111,140,255,0.28), transparent 70%), radial-gradient(40% 30% at 0% 30%, rgba(56,189,248,0.10), transparent 70%)',
        }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} current={current} />
      <main id="main" className={`relative transition-opacity duration-500 ${menuOpen ? 'opacity-0 md:opacity-100' : ''}`}>
        {children}
      </main>
      <Footer withCta={false} />
    </div>
  )
}
