import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PageShell } from './components/PageShell'
import { Eyebrow } from './components/Sections'
import { CLINIC, WHATSAPP_URL } from './data'

const H = ({ children }: { children: ReactNode }) => (
  <h2 className="mt-14 text-2xl font-semibold tracking-[-0.03em] text-white md:text-3xl">{children}</h2>
)
const P = ({ children }: { children: ReactNode }) => <p className="mt-4">{children}</p>
const UL = ({ children }: { children: ReactNode }) => (
  <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-white/30">{children}</ul>
)
const A = ({ href, children, ext }: { href: string; children: ReactNode; ext?: boolean }) => (
  <a href={href} className="text-white underline underline-offset-4" {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>
    {children}
  </a>
)

function Privacy() {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-20 text-base font-normal leading-relaxed text-white/85 sm:px-8 md:pt-28 md:text-lg">
      <Eyebrow>Last updated 11 October 2026</Eyebrow>
      <h1 className="text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl" style={{ letterSpacing: '-0.045em' }}>
        Privacy policy
      </h1>
      <P>
        {CLINIC.name} (“we”, “us”) is a neurology and neurodiagnostics clinic at the 2nd Floor, Annex Building, Arewa
        Specialist Hospital &amp; Diagnostics Centre, Plot 645, Alex Ekwueme Way, Jabi, Abuja. This policy explains what
        personal information we collect through this website and when you contact us, how we use it, and your rights
        under the Nigeria Data Protection Act 2023.
      </P>

      <H>What we collect</H>
      <UL>
        <li><strong className="font-medium text-white">Booking details you give us:</strong> your name, phone number, the service you need and, if you choose to share them, your symptoms.</li>
        <li><strong className="font-medium text-white">Messages and calls:</strong> what you tell us when you call or message us on WhatsApp.</li>
        <li><strong className="font-medium text-white">Basic technical data:</strong> like most websites, our hosting provider may record standard server logs, such as your IP address and browser type, to keep the site running and secure.</li>
      </UL>
      <P>Symptoms are health information, which the law treats as sensitive. Only share what you are comfortable sharing before your appointment.</P>

      <H>How the booking form works</H>
      <P>
        The booking form does not store your details on this website. When you press “Send request on WhatsApp”, your
        details are placed into a WhatsApp message on your own phone or computer. Nothing is sent until you press send in
        WhatsApp. WhatsApp is run by Meta, and its own privacy policy applies to messages sent through it.
      </P>

      <H>Why we use your information</H>
      <UL>
        <li>To arrange, confirm and manage your appointment.</li>
        <li>To prepare for your consultation or test.</li>
        <li>To contact you about your care, results or follow-up.</li>
      </UL>
      <P>
        We use your booking details because you have given your consent by ticking the consent box or contacting us, and
        because we need them to provide the care you asked for. We do not use your information for marketing, and we
        never sell it.
      </P>

      <H>Who can see it</H>
      <P>
        Only Neuromed staff who need your information to arrange or provide your care. We share it outside the clinic only
        where you agree, where it is needed for your care (for example, a referral you ask for), or where the law requires it.
      </P>

      <H>How long we keep it</H>
      <P>
        We keep booking messages only as long as needed to arrange your care. Once you become a patient, your medical
        records are kept for as long as Nigerian law and professional rules require.
      </P>

      <H>Your rights</H>
      <P>Under the Nigeria Data Protection Act 2023 you can ask us to:</P>
      <UL>
        <li>show you the personal information we hold about you;</li>
        <li>correct anything that is wrong;</li>
        <li>delete information we no longer need to keep;</li>
        <li>stop using your information where you have withdrawn your consent.</li>
      </UL>
      <P>You can also complain to the Nigeria Data Protection Commission if you are unhappy with how we handle your information.</P>

      <H>Third-party services on this website</H>
      <P>
        This website loads its fonts from Google Fonts, the homepage background video from a content delivery network, and
        the map link opens Google Maps. These services may receive your IP address when you use them. We do not use
        advertising or tracking cookies.
      </P>

      <H>Contact us</H>
      <P>
        For any privacy question or request, call <A href={`tel:${CLINIC.phones[0].tel}`}>{CLINIC.phones[0].label}</A> or{' '}
        <A href={`tel:${CLINIC.phones[1].tel}`}>{CLINIC.phones[1].label}</A>, message us on{' '}
        <A href={WHATSAPP_URL} ext>WhatsApp</A>, or speak to the front desk at the clinic.
      </P>

      <a
        href="/"
        className="liquid-glass mt-14 inline-flex rounded-full px-7 py-3.5 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
      >
        Back to the homepage
      </a>
    </article>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PageShell current="">
      <Privacy />
    </PageShell>
  </StrictMode>,
)
