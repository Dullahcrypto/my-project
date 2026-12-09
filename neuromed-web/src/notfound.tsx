import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Phone } from 'lucide-react'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import { PageShell } from './components/PageShell'
import { Eyebrow } from './components/Sections'
import { CLINIC } from './data'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell current="">
      <section className="mx-auto flex min-h-[60svh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8 md:px-16 lg:px-20">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-7xl" style={{ letterSpacing: '-0.045em' }}>
          We couldn’t find that page.
        </h1>
        <p className="mt-5 text-base font-normal text-white/75 md:text-lg">The link may be old or mistyped.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/" className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-white/85">
            Go to the homepage
          </a>
          <a
            href={`tel:${CLINIC.phones[0].tel}`}
            className="liquid-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Call {CLINIC.phones[0].label}
          </a>
        </div>
      </section>
    </PageShell>
  </StrictMode>,
)
