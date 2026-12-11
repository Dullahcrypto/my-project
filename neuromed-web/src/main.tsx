import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import { Hero } from './components/Hero'
import { BackgroundVideo } from './components/BackgroundVideo'
import { Procedures } from './components/Procedures'
import { Band, Contact, Epilepsy, Faq, Intro, Services, Visit, Why } from './components/Sections'
import { Footer, MobileBar } from './components/Footer'
import { BrainJourney, Signs, Ticker } from './components/BrainJourney'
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
      <BackgroundVideo />
      <Hero />
      <div className="relative">
        <Services onPick={setService} />
        <Procedures />
      </div>
      <Ticker />
      <main id="main" className="relative">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[60rem] bg-[radial-gradient(50%_40%_at_80%_10%,rgba(111,140,255,0.14),transparent_70%)]"
          aria-hidden="true"
        />
        <Intro />
        <BrainJourney />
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
