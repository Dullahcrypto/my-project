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
    <div className="relative min-h-[100svh] overflow-hidden bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      <Nav menuOpen={menuOpen} setMenuOpen={setMenuOpen} current={current} />
      <div className="lg:pl-64">
      <main id="main" className={`relative transition-opacity duration-500 ${menuOpen ? 'opacity-0 md:opacity-100' : ''}`}>
        {children}
      </main>
      <Footer withCta={false} />
      </div>
    </div>
  )
}
