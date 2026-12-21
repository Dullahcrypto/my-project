import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Hero } from './components/Hero'
import { Procedures } from './components/Procedures'
import { Band, Contact, Epilepsy, Faq, Services, Visit, Why } from './components/Sections'
import { Footer, MobileBar } from './components/Footer'
import { BrainJourney, Signs } from './components/BrainJourney'
import { SERVICE_OPTIONS } from './data'
import { useReveal } from './useReveal'

function App() {
  const [service, setService] = useState<(typeof SERVICE_OPTIONS)[number]>(SERVICE_OPTIONS[0])
  useReveal()
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-black"
      >
        Skip to content
      </a>
      <Hero />
      <main id="main" className="relative">
        <Services onPick={setService} />
        {/* Dark band for the clips and the animated brain drawings. */}
        <div className="dark-deck mx-2 rounded-[2rem] sm:mx-4 md:rounded-[2.5rem]">
          <Procedures />
          <BrainJourney />
        </div>
        <Signs />
        <Epilepsy onPick={setService} />
        <Band />
        <Visit />
        <Why />
        <Faq />
        <Contact service={service} setService={setService} />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
