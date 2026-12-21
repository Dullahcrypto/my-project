import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  Activity,
  CalendarCheck,
  Clock,
  House,
  MapPin,
  MessageCircle,
  Phone,
  Pill,
  Plus,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from 'lucide-react'
import { CLINIC, SERVICE_OPTIONS, WHATSAPP_URL } from '../data'
import { SplitWords } from './SplitWords'

type Service = (typeof SERVICE_OPTIONS)[number]

function H2({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.01em] text-white sm:text-4xl md:text-5xl">
      {typeof children === 'string' ? <SplitWords text={children} /> : children}
    </h2>
  )
}

const wrap = 'mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-16 lg:px-14'

/* ---------------------------------------------------------------- Intro */

export function Intro() {
  return (
    <section aria-label="About Neuromed" className={`${wrap} py-16 md:py-36`}>
      <p className="reveal max-w-5xl text-2xl font-normal leading-[1.3] tracking-[-0.01em] text-white sm:text-3xl md:text-[2.75rem]">
        Neuromed is a neurology clinic in Jabi, Abuja.{' '}
        <span className="text-white/75">
          We find out what is happening in the brain and nerves, explain it plainly, and treat it, so patients and
          families are not passed from place to place.
        </span>
      </p>
    </section>
  )
}

/* ------------------------------------------------------------- Services */

const UNSPLASH = 'https://images.unsplash.com/'

/**
 * Service photo. The build step saves small WebP copies on our own site
 * (/img/svc), so phones load them fast and from one place; if a copy is
 * missing, it falls back to the original on Unsplash.
 */
function ServicePhoto({ id, alt, active }: { id: string; alt: string; active: boolean }) {
  const [remote, setRemote] = useState(false)
  const src = remote ? `${UNSPLASH}${id}?auto=format&fit=crop&w=900&q=70` : `/img/svc/${id}-1000.webp`
  const srcSet = remote
    ? `${UNSPLASH}${id}?auto=format&fit=crop&w=600&q=70 600w, ${UNSPLASH}${id}?auto=format&fit=crop&w=1000&q=70 1000w`
    : `/img/svc/${id}-600.webp 600w, /img/svc/${id}-1000.webp 1000w`
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes="(min-width: 1024px) 900px, 100vw"
      alt={alt}
      decoding="async"
      onError={() => !remote && setRemote(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-transform ease-out ${active ? 'scale-100 duration-[4000ms]' : 'scale-[1.12] duration-0'}`}
    />
  )
}

type ServiceItem = { name: string; detail?: string; photo: string; alt: string }

const SERVICE_GROUPS: {
  icon: LucideIcon
  title: string
  desc: string
  option: Service
  items: ServiceItem[]
}[] = [
  {
    icon: Stethoscope,
    title: 'Clinical services',
    desc: 'See a specialist who examines you, explains what is going on and plans your care with you.',
    option: 'Neurology consultation',
    items: [
      {
        name: 'Comprehensive neurology evaluation',
        detail: 'Stroke management, comprehensive epilepsy care, brain and spinal cord inflammation, spine disorders.',
        photo: 'photo-1631563019676-dade0dbdb8fc',
        alt: 'Brain scan images',
      },
      { name: 'Internal medicine evaluation', photo: 'photo-1700832082200-af7deeb63d9b', alt: 'Stethoscope and blood pressure gauge' },
      { name: 'Neurosurgery', detail: 'Visiting consultant.', photo: 'photo-1516549655169-df83a0774514', alt: 'Operating theatre' },
    ],
  },
  {
    icon: Activity,
    title: 'Diagnostic services',
    desc: 'Tests done here, and read by the neurologist who treats you.',
    option: 'EEG / Video EEG',
    items: [
      { name: 'EEG', detail: 'Routine, video, long-term and sleep EEG.', photo: 'photo-1513224502586-d1e602410265', alt: 'Brain-wave traces on a monitor' },
      { name: 'Nerve conduction studies', photo: 'photo-1719650592946-55163c4994cb', alt: 'Nerve cells passing signals' },
      { name: 'Electromyography (EMG)', photo: 'photo-1782360552709-202b6194742e', alt: 'Model of the muscles of the back' },
      {
        name: 'Comprehensive laboratory',
        detail: 'Hormonal assays, haematology, chemical pathology and microbiology.',
        photo: 'photo-1606206591513-adbfbdd7a177',
        alt: 'Blood sample tubes in a laboratory rack',
      },
    ],
  },
  {
    icon: Syringe,
    title: 'Therapeutic interventions',
    desc: 'Procedures and treatments given by neurology specialists.',
    option: 'Therapeutic procedure',
    items: [
      { name: 'Lumbar puncture', photo: 'photo-1782356863572-6f07c791f508', alt: 'Model of the spine and back muscles' },
      { name: 'Nerve blocks', photo: 'photo-1691935071222-c008a4ccc2ca', alt: 'Ultrasound machine used to guide injections' },
      { name: 'Pain management', photo: 'photo-1763198302249-db661c45bf7d', alt: 'X-ray of the spine' },
      { name: 'Botox', detail: 'For migraine, spasticity and dystonia.', photo: 'photo-1581594549595-35f6edc7b762', alt: 'Gloved hands drawing medicine from a vial' },
      { name: 'Intravenous immunoglobulin (IVIG)', photo: 'photo-1516574187841-cb9cc2ca948b', alt: 'Infusion bag on a stand' },
      { name: 'IV steroid pulse therapy', photo: 'photo-1763310225009-50214e3c99d9', alt: 'Intravenous drip line' },
      { name: 'Plasma exchange (plasmapheresis)', photo: 'photo-1683791895200-201c0c40310f', alt: 'Blood bag with a drip chamber' },
      { name: 'Trigger point injections', photo: 'photo-1666446224369-2783384adf02', alt: 'Syringe ready for an injection' },
    ],
  },
  {
    icon: House,
    title: 'Portable / home services',
    desc: 'When the patient cannot come to us, the test comes to them.',
    option: 'Home / in-hospital EEG, NCS or EMG',
    items: [
      { name: 'Home EEG', photo: 'photo-1787338718195-ee70ca40765b', alt: 'Portable monitor showing a recording' },
      { name: 'EEG in ICU', photo: 'photo-1770836037704-44bd8c7b6978', alt: 'Bedside monitor in intensive care' },
      { name: 'In-home / in-hospital EEG', photo: 'photo-1648224395362-45708f929dc2', alt: 'Hospital room with medical equipment' },
      { name: 'In-home / in-hospital NCS and EMG', photo: 'photo-1766299892683-d50398e31823', alt: 'Medical equipment beside a bed' },
    ],
  },
]

/**
 * One big photo per sub-service, sliding from one to the next on its own while
 * the card is on screen. Swipe or tap a dot to move by hand.
 */
function ServiceSlider({ items }: { items: ServiceItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [near, setNear] = useState(false)
  const [visible, setVisible] = useState(false)
  const [held, setHeld] = useState(false)
  const startX = useRef<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const nearIo = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '800px 0px' })
    const seenIo = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 })
    nearIo.observe(el)
    seenIo.observe(el)
    return () => {
      nearIo.disconnect()
      seenIo.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!visible || held || items.length < 2) return
    const t = globalThis.setTimeout(() => setIndex((i) => (i + 1) % items.length), 3200)
    return () => globalThis.clearTimeout(t)
  }, [visible, held, index, items.length])

  const go = (i: number) => setIndex((i + items.length) % items.length)

  return (
    <div
      ref={ref}
      className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10 sm:aspect-[16/9] lg:aspect-[5/2]"
      onPointerDown={(e) => {
        startX.current = e.clientX
        setHeld(true)
      }}
      onPointerUp={(e) => {
        if (startX.current !== null) {
          const dx = e.clientX - startX.current
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
        }
        startX.current = null
        setHeld(false)
      }}
      onPointerLeave={() => {
        startX.current = null
        setHeld(false)
      }}
      style={{ touchAction: 'pan-y' }}
      aria-roledescription="carousel"
    >
      <div className="relative h-full">
        {items.map((it, i) => (
          <figure
            key={it.name}
            className={`absolute inset-0 overflow-hidden transition-opacity duration-[900ms] ease-out ${i === index ? 'z-[1] opacity-100' : 'opacity-0'}`}
            aria-hidden={i !== index}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}: ${it.name}`}
          >
            {near && <ServicePhoto id={it.photo} alt={it.alt} active={i === index} />}
            <div className="absolute inset-0 bg-[#05070c]/15" aria-hidden="true" />
            <figcaption className={`liquid-glass absolute bottom-4 left-4 right-4 w-max max-w-[calc(100%-2rem)] rounded-full px-4 py-2 text-sm font-semibold text-white transition-[opacity,transform] duration-500 sm:text-base ${i === index ? 'translate-y-0 opacity-100 delay-300' : 'translate-y-3 opacity-0'}`}>
              {it.name}
            </figcaption>
          </figure>
        ))}
      </div>
      {items.length > 1 && (
        <div className="absolute right-2 top-2 flex rounded-full bg-black/40 px-1">
          {items.map((it, i) => (
            <button
              key={it.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${it.name}`}
              aria-current={i === index}
              className="flex h-8 w-6 items-center justify-center"
            >
              <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-4 bg-white' : 'w-1.5 bg-white/60'}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function Services({ onPick }: { onPick: (s: Service) => void }) {
  const listRef = useRef<HTMLUListElement>(null)

  // Each card sticks a little lower than the last, so they pile up, and holds
  // for a moment (the gap between cards) before the next one slides over it.
  // A card taller than the screen sticks higher, so its bottom is still seen.
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const cards = () => Array.from(list.children) as HTMLElement[]
    const place = () => {
      const desktop = window.matchMedia('(min-width: 1024px)').matches
      const room = window.innerHeight - (desktop ? 24 : 88) // the Call/WhatsApp/Book bar on phones
      const base = desktop ? 24 : 76 // below the menu bar on phones
      cards().forEach((c, i) => {
        c.style.top = `${Math.min(base + i * 12, room - c.offsetHeight)}px`
      })
      animate()
    }
    // As the next card slides over, the one underneath shrinks back and dims,
    // so the groups read as a deck being dealt one on top of the other.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ticking = false
    const animate = () => {
      ticking = false
      if (reduce) return
      const list = cards()
      const span = window.innerHeight * 0.75
      list.forEach((c, i) => {
        const next = list[i + 1]
        let p = 0
        if (next) {
          const dist = next.getBoundingClientRect().top - parseFloat(next.style.top || '0')
          p = Math.min(Math.max(1 - dist / span, 0), 1)
        }
        c.style.transform = p ? `scale(${(1 - 0.08 * p).toFixed(4)})` : ''
        c.style.setProperty('--dim', (p * 0.55).toFixed(3))
      })
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(animate)
      }
    }
    place()
    const ro = new ResizeObserver(place)
    cards().forEach((c) => ro.observe(c))
    window.addEventListener('resize', place)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-x-clip py-16 md:py-28">
      <div className={wrap}>
        <div className="reveal">
          <H2 id="services-title">Neurology services, all on site.</H2>
          <p className="mt-5 max-w-[65ch] text-left sm:text-justify text-pretty text-base font-medium leading-relaxed text-white/80 md:text-lg">
            Clinical care, diagnostic tests, therapeutic interventions, and tests at home or in hospital. Scroll
            through each group below.
          </p>
        </div>

        <ul ref={listRef} className="mt-10 flex flex-col gap-[30svh] md:mt-14">
          {SERVICE_GROUPS.map((g, i) => (
            <li key={g.title} className="stack-card liquid-glass glass-panel sticky origin-top overflow-clip rounded-[1.75rem] p-5 sm:p-8 md:p-10">
              <span className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-black" style={{ opacity: 'var(--dim, 0)' }} aria-hidden="true" />
              <div className="sticky top-0 z-10 -mx-1 -mt-3 flex items-center gap-3 bg-[#111725] px-1 py-3 shadow-[0_8px_12px_-8px_rgba(0,0,0,.6)]">
                <span className="liquid-glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <g.icon className="h-5 w-5 text-white/90" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="min-w-0 text-balance text-xl font-semibold leading-tight tracking-[-0.01em] text-white sm:text-2xl md:text-4xl">{g.title}</h3>
                <span className="ml-auto shrink-0 whitespace-nowrap text-xs font-semibold tabular-nums text-white/60 sm:text-sm">0{i + 1} / 04</span>
              </div>
              <p className="mt-4 max-w-[65ch] text-left sm:text-justify text-pretty text-base font-medium leading-relaxed text-white/80 md:text-lg">{g.desc}</p>

              <ul className={`mt-5 grid gap-x-8 gap-y-3 border-t border-white/10 pt-5 sm:grid-cols-2`}>
                {g.items.map((it) => (
                  <li key={it.name} className="flex gap-3">
                    <span className="mt-[0.6rem] h-2 w-2 shrink-0 rounded-full bg-glow" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className={`block font-semibold leading-snug text-white text-lg md:text-xl`}>
                        {it.name}
                      </span>
                      {it.detail && (
                        <span className="mt-1 block text-pretty text-[15px] font-medium leading-snug text-white/70 md:text-base">
                          {it.detail}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>

              <ServiceSlider items={g.items} />

              <a
                href="#book"
                onClick={() => onPick(g.option)}
                className="liquid-glass mt-5 inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-6 text-sm font-semibold text-white transition duration-300 hover:bg-white/10"
              >
                {['Book a consultation', 'Book a test', 'Book a procedure', 'Book a home test'][i]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------- Epilepsy */

export function Epilepsy({ onPick }: { onPick: (s: Service) => void }) {
  return (
    <section id="epilepsy" aria-labelledby="epilepsy-title" className={`${wrap} py-16 md:py-28`}>
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <figure className="reveal relative order-2 overflow-hidden rounded-[2rem] md:order-1">
          <img
            src="/img/intro_xray.webp"
            srcSet="/img/intro_xray-800.webp 800w, /img/intro_xray.webp 1200w"
            sizes="(max-width: 768px) 100vw, 50vw"
            alt="A doctor in a white coat reviewing a scan"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover md:aspect-[4/5]"
          />
          <div className="absolute inset-0 bg-ink/25" aria-hidden="true" />
          <figcaption className="liquid-glass absolute bottom-5 left-5 rounded-full bg-black/40 px-4 py-2 text-xs font-normal text-white/85">
            Seizure care, from EEG to follow-up
          </figcaption>
        </figure>

        <div className="reveal order-1 md:order-2">
          <H2 id="epilepsy-title">See what the brain is doing, then bring seizures under control.</H2>
          <p className="mt-6 text-base font-normal leading-relaxed text-white/75 md:text-lg">
            A seizure is frightening for the person and for everyone around them. With video EEG we record the brain
            while an episode happens, identify the type of epilepsy, and choose medication that fits. Follow-up visits
            keep the plan working, and refills come from our pharmacy.
          </p>
          <a
            href="#book"
            onClick={() => onPick('EEG / Video EEG')}
            className="liquid-glass mt-10 inline-flex items-center rounded-full px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
          >
            Book an EEG
          </a>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Band */

export function Band() {
  return (
    <section aria-labelledby="band-title" className="relative isolate overflow-hidden">
      <img
        src="/img/band_kids.webp"
        srcSet="/img/band_kids-800.webp 800w, /img/band_kids.webp 1600w"
        sizes="100vw"
        alt="A group of Nigerian children laughing together"
        width={1600}
        height={1280}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-ink/70" aria-hidden="true" />
      <div className={`${wrap} flex min-h-[70svh] flex-col justify-end gap-8 py-20 md:flex-row md:items-end md:justify-between`}>
        <div className="reveal max-w-2xl">
          <h2
            id="band-title"
            className="text-3xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl"
          >
            <SplitWords text="Fewer seizures. More school days, work days and family days." />
          </h2>
        </div>
        <a
          href="#book"
          className="reveal liquid-glass inline-flex w-max shrink-0 items-center rounded-full px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
        >
          Start with a consultation
        </a>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------- Visit */

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: CalendarCheck, title: 'Book', text: 'Call, WhatsApp or send the form. We confirm a time that suits you, Saturdays included.' },
  { icon: Stethoscope, title: 'Consult', text: 'The neurologist listens, examines you and decides which tests you actually need.' },
  { icon: Activity, title: 'Test on-site', text: 'EEG, EMG or nerve conduction studies are done here, in the same visit where possible.' },
  { icon: Pill, title: 'Treat & follow up', text: 'You leave with a diagnosis, a plan, and your medication from our pharmacy.' },
]

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className={`${wrap} py-16 md:py-28`}>
      <div className="reveal max-w-2xl">
        <H2 id="visit-title">From first symptom to a clear plan.</H2>
      </div>
      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
        {STEPS.map((s, i) => (
          <li
            key={s.title}
            className="reveal liquid-glass glass-panel rounded-3xl p-6"
            style={{ ['--delay' as string]: `${i * 0.08}s` }}
          >
            <div className="flex items-center justify-between">
              <s.icon className="h-5 w-5 text-white/85" strokeWidth={1.5} aria-hidden="true" />
              <span className="text-xs font-normal tabular-nums text-white/70">Step {i + 1}</span>
            </div>
            <h3 className="mt-5 text-lg font-medium tracking-[-0.01em] text-white">{s.title}</h3>
            <p className="mt-2 text-sm font-normal leading-relaxed text-white/75">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ----------------------------------------------------------------- Why */

const REASONS = [
  ['One clinic, start to finish', 'Consultation, neurodiagnostic tests and pharmacy in the same building.'],
  ['Epilepsy expertise', 'A neurologist known for seizure and epilepsy diagnosis and control.'],
  ['Easy to reach', 'Inside Arewa Specialist Hospital, opposite Jabi Lake.'],
  ['Open six days', 'Weekdays 9am to 7pm and Saturday mornings.'],
]

const STRIP = [
  { src: '/img/strip_spine.webp', alt: 'A doctor holding a spine X-ray and pointing with a pen', label: 'Diagnosis', pos: '50% 40%' },
  { src: '/img/strip_hijab.webp', alt: 'A doctor in a hijab and blue scrubs wearing a stethoscope', label: 'Care', pos: '50% 30%' },
  { src: '/img/strip_family.webp', alt: 'A family of women in hijabs with a young boy, smiling together', label: 'Families', pos: '50% 35%' },
]

export function Why() {
  return (
    <section aria-labelledby="why-title" className={`${wrap} py-16 md:py-28`}>
      {/* Phones: one swipeable row instead of three tall photos. */}
      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0">
        {STRIP.map((p, i) => (
          <figure
            key={p.label}
            className="reveal relative w-[80%] shrink-0 snap-center overflow-hidden rounded-3xl sm:w-auto"
            style={{ ['--delay' as string]: `${i * 0.08}s` }}
          >
            <img
              src={p.src}
              alt={p.alt}
              width={900}
              height={600}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
              style={{ objectPosition: p.pos }}
            />
            <figcaption className="liquid-glass absolute bottom-4 left-4 rounded-full bg-black/45 px-3.5 py-1.5 text-xs font-normal text-white/90">
              {p.label}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-16 grid gap-10 md:mt-24 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div className="reveal">
          <H2 id="why-title">Specialist care, without the runaround.</H2>
        </div>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {REASONS.map(([title, text], i) => (
            <li key={title} className="reveal border-t border-white/10 pt-5" style={{ ['--delay' as string]: `${i * 0.08}s` }}>
              <strong className="block text-base font-medium text-white">{title}</strong>
              <span className="mt-1 block text-sm font-normal leading-relaxed text-white/75">{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------- FAQ */

const FAQS = [
  {
    q: 'How should I prepare for an EEG?',
    a: 'Wash your hair the night before and skip oils, gels or extensions. Eat normally and keep taking your medication unless the doctor says otherwise. We will tell you if you need a sleep-deprived EEG.',
  },
  {
    q: 'Do EMG and nerve conduction tests hurt?',
    a: 'Nerve conduction uses small electrical pulses that feel like a quick tap. EMG uses a very fine needle in a few muscles, which can feel like a pinch. Most people manage both without trouble.',
  },
  { q: 'Do I need a referral?', a: 'No. You can book directly. If you already have a referral letter, scans or earlier results, bring them along.' },
  { q: 'How long until I get my results?', a: 'It depends on the test. Ask when you book and we will tell you when to expect your results.' },
  {
    q: 'What does a consultation cost?',
    a: 'Fees depend on the consultation and the tests you need. Ask us when you book and we will tell you the current prices.',
  },
]

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${wrap} py-16 md:py-28`}>
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div className="reveal">
          <H2 id="faq-title">Questions patients ask us.</H2>
        </div>
        <div className="reveal divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium text-white sm:text-lg"
                  >
                    {f.q}
                    <span className="liquid-glass flex h-8 w-8 shrink-0 items-center justify-center rounded-full">
                      <Plus
                        className={`h-4 w-4 text-white/80 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  inert={!isOpen}
                >
                  <p className="overflow-hidden pr-0 text-sm sm:pr-12 font-normal leading-relaxed text-white/75 sm:text-base">
                    <span className="block pb-6">{f.a}</span>
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------- Book & contact */

const field =
  'mt-2 block w-full rounded-2xl border border-white/45 bg-white/[0.04] px-4 py-3 text-base font-semibold text-white placeholder:text-white/60 transition focus:border-white/70 focus:bg-white/[0.07] focus:outline-none'

export function Contact({ service, setService }: { service: Service; setService: (s: Service) => void }) {
  const [sentUrl, setSentUrl] = useState<string | null>(null)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const lines = [
      'Hello Neuromed, I would like to book an appointment.',
      `Name: ${String(data.get('name') || '').trim()}`,
      `Phone: ${String(data.get('phone') || '').trim()}`,
      `Service: ${service}`,
    ]
    const notes = String(data.get('notes') || '').trim()
    if (notes) lines.push(`Symptoms: ${notes}`)
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url // pop-up blocked: open WhatsApp in this tab
    setSentUrl(url)
    requestAnimationFrame(() => document.getElementById('book-done')?.focus())
  }

  return (
    <section id="contact" aria-label="Book and contact" className={`${wrap} py-16 md:py-28`}>
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <div id="book" className="reveal liquid-glass glass-panel scroll-mt-6 rounded-[2rem] p-6 sm:p-10">
          {sentUrl ? (
            <div id="book-done" tabIndex={-1} className="outline-none">
              <H2>Press send in WhatsApp to finish your request.</H2>
              <p className="mt-6 text-base font-normal text-white/75">
                The clinic will reply to confirm a time. If WhatsApp didn’t open,{' '}
                <a href={sentUrl} target="_blank" rel="noopener" className="text-white underline underline-offset-4">
                  open it here
                </a>{' '}
                or call{' '}
                <a href={`tel:${CLINIC.phones[0].tel}`} className="text-white underline underline-offset-4">
                  {CLINIC.phones[0].label}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSentUrl(null)}
                className="liquid-glass mt-8 rounded-full px-6 py-3 text-sm font-medium text-white transition duration-300 hover:bg-white/10"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit}>
              <H2>Tell us what’s going on. We’ll call you back.</H2>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium text-white/80">
                  Full name
                  <input className={field} type="text" name="name" required maxLength={80} autoComplete="name" />
                </label>
                <label className="block text-sm font-medium text-white/80">
                  Phone number
                  <input
                    className={field}
                    type="tel"
                    name="phone"
                    required
                    minLength={7}
                    maxLength={20}
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm font-medium text-white/80">
                What do you need?
                <select
                  className={`${field} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%2214%22 fill=%22none%22 stroke=%22white%22 stroke-width=%221.5%22><path d=%22M3 5l4 4 4-4%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value as Service)}
                >
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o} className="bg-ink-2">
                      {o}
                    </option>
                  ))}
                </select>
              </label>
              <label className="mt-5 block text-sm font-medium text-white/80">
                Symptoms <span className="font-normal text-white/65">(optional)</span>
                <textarea className={`${field} resize-y`} name="notes" rows={3} maxLength={500} />
              </label>
              <label className="mt-6 flex items-start gap-3 text-sm font-normal leading-relaxed text-white/85">
                <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-white" />
                <span>
                  I agree that Neuromed Medical Clinic may use these details to contact me about this appointment, as
                  described in the{' '}
                  <a href="/privacy.html" className="text-white underline underline-offset-4">
                    privacy policy
                  </a>
                  .
                </span>
              </label>
              <button
                type="submit"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink transition duration-300 hover:bg-white/85"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                Send request on WhatsApp
              </button>
              <p className="mt-4 text-xs font-normal text-white/65">
                This opens WhatsApp with your request filled in. Press send to reach the clinic.
              </p>
              <p className="mt-6 rounded-2xl border border-amber-300/30 bg-amber-300/[0.06] px-4 py-3 text-sm font-normal text-amber-100">
                Sudden weakness, a drooping face or slurred speech can be a stroke.{' '}
                <a href="tel:112" className="font-medium text-white underline underline-offset-2">
                  Call 112
                </a>{' '}
                or go to the nearest emergency room now.
              </p>
            </form>
          )}
        </div>

        <div id="reach-us" className="flex scroll-mt-6 flex-col gap-6">
          <a
            href={CLINIC.mapUrl}
            target="_blank"
            rel="noopener"
            className="reveal liquid-glass glass-panel group relative block overflow-hidden rounded-[2rem] p-6 sm:p-8"
          >
            {/* Stylised street grid, not a real map. */}
            <svg className="absolute inset-0 h-full w-full opacity-[0.18]" aria-hidden="true">
              <defs>
                <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
                  <path d="M36 0H0V36" fill="none" stroke="white" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              <path d="M-20 70 C 120 30, 260 120, 620 40" stroke="white" strokeWidth="6" fill="none" opacity="0.6" />
              <ellipse cx="78%" cy="30%" rx="70" ry="38" fill="#6f8cff" opacity="0.7" />
            </svg>
            <div className="relative">
              <span className="liquid-glass flex h-11 w-11 items-center justify-center rounded-full">
                <MapPin className="h-5 w-5 text-white" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <p className="mt-16 text-sm font-medium text-white/75">Visit us in Jabi, Abuja</p>
              <p className="mt-3 text-lg font-medium leading-snug tracking-[-0.01em] text-white">{CLINIC.addressLine1}</p>
              <p className="mt-1 text-sm font-normal text-white/75">{CLINIC.addressLine2}</p>
              <span className="mt-6 inline-block text-sm font-medium text-white underline decoration-white/50 underline-offset-4 group-hover:decoration-white">
                Open in Google Maps ↗
              </span>
            </div>
          </a>

          <div className="reveal grid gap-6 sm:grid-cols-2">
            <div className="liquid-glass glass-panel rounded-[2rem] p-6">
              <Phone className="h-5 w-5 text-white/85" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-6 text-sm font-medium text-white/75">Call</h3>
              {CLINIC.phones.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="mt-2 block text-lg font-semibold text-white underline-offset-4 hover:underline">
                  {p.label}
                </a>
              ))}
              <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="mt-3 inline-block text-sm font-medium text-white/80 underline decoration-white/50 underline-offset-4 hover:text-white">
                Chat on WhatsApp ↗
              </a>
            </div>
            <div className="liquid-glass glass-panel rounded-[2rem] p-6">
              <Clock className="h-5 w-5 text-white/85" strokeWidth={1.5} aria-hidden="true" />
              <h3 className="mt-6 text-sm font-medium text-white/75">Hours</h3>
              <dl className="mt-2 space-y-1">
                {CLINIC.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 text-base text-white">
                    <dt className="font-normal text-white/85">{h.days}</dt>
                    <dd className="whitespace-nowrap tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm font-normal text-white/65">{CLINIC.hoursNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
