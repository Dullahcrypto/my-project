import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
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
