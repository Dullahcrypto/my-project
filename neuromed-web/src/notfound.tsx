import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Phone } from 'lucide-react'
import './index.css'
import { PageShell } from './components/PageShell'
import { CLINIC } from './data'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell current="">
      <section className="mx-auto flex min-h-[60svh] max-w-7xl flex-col justify-center px-5 py-24 sm:px-8 md:px-16 lg:px-20">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] text-ink sm:text-5xl md:text-7xl">
          This page doesn’t exist.
        </h1>
        <p className="mt-5 text-base font-semibold text-ink/75 md:text-lg">The link may be old or mistyped.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/" className="btn-primary">
            Go to the homepage
          </a>
          <a
            href={`tel:${CLINIC.phones[0].tel}`}
            className="btn-outline"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Call {CLINIC.phones[0].label}
          </a>
        </div>
      </section>
    </PageShell>
  </StrictMode>,
)
