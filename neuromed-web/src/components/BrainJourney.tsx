import type { ReactNode } from 'react'
import { Activity, AlertTriangle, ArrowUpRight, Brain, Check, Droplets, Footprints, Repeat, Zap, type LucideIcon } from 'lucide-react'
import { Eyebrow } from './Sections'
import { SplitWords } from './SplitWords'

const wrap = 'mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-16 lg:px-20'

/* ------------------------------------------------------------ Visuals */
/* Every animation below waits for its panel to scroll into view: the
   CSS in index.css only runs them inside an element with .is-in. */

// A small network of neurons with signals firing along the links.
const NODES: [number, number][] = [
  [60, 70], [130, 40], [210, 60], [270, 110], [90, 140], [170, 120], [240, 175], [120, 200], [40, 190], [200, 230], [290, 220],
]
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [4, 5], [5, 6], [3, 6], [4, 7], [8, 7], [7, 9], [6, 9], [6, 10], [8, 4], [5, 7],
]

export function NeuronNet() {
  return (
    <svg viewBox="0 0 330 260" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="nn-glow">
          <stop offset="0%" stopColor="#9db1ff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#9db1ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="165" cy="130" r="120" fill="url(#nn-glow)" className="anim-breathe" />
      {LINKS.map(([a, b], i) => (
        <g key={i}>
          <line x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke="white" strokeOpacity="0.18" strokeWidth="1" />
          <line
            x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]}
            stroke="#c7d3ff" strokeWidth="2" strokeLinecap="round" pathLength={100}
            className="anim-fire" style={{ animationDelay: `${(i * 0.37) % 3}s` }}
          />
        </g>
      ))}
      {NODES.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill="#6f8cff" opacity="0.25" className="anim-pulse" style={{ animationDelay: `${(i * 0.29) % 2.4}s`, transformOrigin: `${x}px ${y}px` }} />
          <circle cx={x} cy={y} r="3.5" fill="white" />
        </g>
      ))}
    </svg>
  )
}

// Four channels of EEG, scrolling past like a live recording.
// One 400-unit stretch, drawn twice so the scroll loops without a seam.
function eegPath(seed: number, spikes: boolean) {
  const ys: number[] = []
  for (let x = 0; x < 400; x += 8) {
    const t = (x / 400) * Math.PI * 2
    const n = Math.sin(t * 9 + seed) * 6 + Math.sin(t * 23 + seed * 2) * 4 + Math.sin(t * 51 + seed * 3) * 2
    const spike = spikes && x % 200 > 96 && x % 200 < 120 ? (x % 16 === 0 ? -20 : 18) : 0
    ys.push(30 + n + spike)
  }
  return 'M' + [...ys, ...ys, ys[0]].map((y, i) => `${i * 8} ${y.toFixed(1)}`).join(' L')
}
const EEG = [0, 1, 2, 3].map((i) => eegPath(i * 1.7, i === 1 || i === 2))

export function EegTrace() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true" preserveAspectRatio="none">
      {EEG.map((d, i) => (
        <g key={i} transform={`translate(0 ${20 + i * 58})`}>
          <line x1="0" x2="400" y1="30" y2="30" stroke="white" strokeOpacity="0.06" />
          <g className="anim-scroll" style={{ animationDuration: `${7 + i}s` }}>
            <path d={d} fill="none" stroke={i === 1 || i === 2 ? '#c7d3ff' : 'white'} strokeOpacity={i === 1 || i === 2 ? 0.95 : 0.55} strokeWidth="1.6" strokeLinejoin="round" />
          </g>
        </g>
      ))}
      <text x="8" y="16" fill="white" fillOpacity="0.4" fontSize="10" fontFamily="Inter">Fp1 · F3 · C3 · P3</text>
    </svg>
  )
}

// A nerve, with signals travelling along it.
const NERVE = 'M20 200 C 80 200, 90 80, 160 90 S 225 200, 270 150 S 295 60, 310 40'
export function NerveSignal() {
  return (
    <svg viewBox="0 0 330 240" className="h-full w-full" aria-hidden="true">
      <path d={NERVE} fill="none" stroke="white" strokeOpacity="0.12" strokeWidth="14" strokeLinecap="round" />
      <path d={NERVE} fill="none" stroke="white" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
      {[0, 1.2, 2.4].map((delay) => (
        <g key={delay}>
          <circle r="10" fill="#6f8cff" opacity="0.35">
            <animateMotion dur="3.6s" begin={`${delay}s`} repeatCount="indefinite" path={NERVE} />
          </circle>
          <circle r="4" fill="white">
            <animateMotion dur="3.6s" begin={`${delay}s`} repeatCount="indefinite" path={NERVE} />
          </circle>
        </g>
      ))}
      <circle cx="20" cy="200" r="6" fill="none" stroke="white" strokeOpacity="0.6" />
      <circle cx="310" cy="40" r="6" fill="none" stroke="white" strokeOpacity="0.6" />
      <text x="22" y="226" fill="white" fillOpacity="0.45" fontSize="10" fontFamily="Inter">stimulus</text>
      <text x="238" y="30" fill="white" fillOpacity="0.45" fontSize="10" fontFamily="Inter">response</text>
    </svg>
  )
}

// Muscle fibres contracting, with an EMG burst beneath.
function emgPath() {
  const ys: number[] = []
  for (let x = 0; x < 320; x += 4) {
    const burst = x % 160 > 50 && x % 160 < 110
    ys.push(40 + (burst ? (x % 8 === 0 ? -1 : 1) * (8 + (x % 20)) : Math.sin(x * 0.8) * 1.5))
  }
  return 'M' + [...ys, ...ys, ys[0]].map((y, i) => `${i * 4} ${y.toFixed(1)}`).join(' L')
}
const EMG = emgPath()

export function MuscleResponse() {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x="40" y={30 + i * 18} width="240" height="11" rx="5.5"
          fill="white" fillOpacity={0.14 + (i % 2) * 0.08}
          className="anim-contract" style={{ animationDelay: `${i * 0.08}s`, transformOrigin: '160px 0' }}
        />
      ))}
      <g transform="translate(0 150)">
        <line x1="0" x2="320" y1="40" y2="40" stroke="white" strokeOpacity="0.08" />
        <g className="anim-scroll" style={{ animationDuration: '6s' }}>
          <path d={EMG} fill="none" stroke="#c7d3ff" strokeWidth="1.4" />
        </g>
      </g>
    </svg>
  )
}

// Blood flowing through a vessel toward the brain (stroke care).
const VESSEL = 'M-10 190 C 60 190, 90 130, 150 130 S 240 70, 340 60'
export function BloodFlow() {
  return (
    <svg viewBox="0 0 330 240" className="h-full w-full" aria-hidden="true">
      <path d={VESSEL} fill="none" stroke="#ff8a8a" strokeOpacity="0.14" strokeWidth="26" strokeLinecap="round" />
      <path d={VESSEL} fill="none" stroke="#ffb4b4" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 8" />
      {[0, 0.6, 1.2, 1.8, 2.4].map((d) => (
        <ellipse key={d} rx="7" ry="4.5" fill="#ff7a7a" opacity="0.85">
          <animateMotion dur="3s" begin={`${d}s`} repeatCount="indefinite" rotate="auto" path={VESSEL} />
        </ellipse>
      ))}
      <circle cx="285" cy="62" r="34" fill="none" stroke="white" strokeOpacity="0.25" strokeDasharray="4 6" className="anim-pulse" style={{ transformOrigin: '285px 62px' }} />
    </svg>
  )
}

// Capsules gently floating (in-house pharmacy).
export function Pills() {
  const pills = [
    { x: 70, y: 90, r: -25, d: 0 },
    { x: 170, y: 140, r: 20, d: 0.4 },
    { x: 250, y: 80, r: -10, d: 0.8 },
    { x: 120, y: 175, r: 35, d: 1.2 },
  ]
  return (
    <svg viewBox="0 0 330 240" className="h-full w-full" aria-hidden="true">
      {pills.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
          <g className="anim-float" style={{ animationDelay: `${p.d}s` }}>
            <rect x="-34" y="-13" width="68" height="26" rx="13" fill="white" fillOpacity="0.9" />
            <rect x="0" y="-13" width="34" height="26" rx="13" fill="#6f8cff" />
            <rect x="0" y="-13" width="10" height="26" fill="#6f8cff" />
          </g>
        </g>
      ))}
    </svg>
  )
}

// The plan coming together, one tick at a time.
function PlanTicks() {
  const items = ['Diagnosis explained', 'Treatment plan', 'Medication from our pharmacy', 'Follow-up booked']
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 px-5 sm:gap-3 sm:px-10" aria-hidden="true">
      {items.map((t, i) => (
        <div key={t} className="anim-tick flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3" style={{ animationDelay: `${0.3 + i * 0.35}s` }}>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink">
            <Check className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="text-sm font-semibold text-white sm:text-base">{t}</span>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------ Journey */

const STEPS: { label: string; title: string; text: string; test: string; visual: ReactNode }[] = [
  {
    label: 'The brain',
    title: 'Your brain runs on electrical signals.',
    text: 'Billions of nerve cells talk to each other in tiny electrical pulses. When that pattern goes wrong, it can show up as seizures, blank spells or sudden jerks.',
    test: 'EEG and video EEG record this activity, even during an episode.',
    visual: <NeuronNet />,
  },
  {
    label: 'The recording',
    title: 'We read the brain’s rhythm.',
    text: 'Small sensors on the scalp pick up the brain’s waves. The neurologist looks for the patterns that point to epilepsy or other brain disorders.',
    test: 'Done here in the clinic, with results reviewed by the same neurologist.',
    visual: <EegTrace />,
  },
  {
    label: 'The nerves',
    title: 'Signals travel along your nerves.',
    text: 'Numbness, tingling or burning feet can mean a nerve is damaged and signals are slowing down on the way.',
    test: 'Nerve conduction studies measure how fast signals travel, and how far any damage goes.',
    visual: <NerveSignal />,
  },
  {
    label: 'The muscles',
    title: 'Muscles answer the nerves.',
    text: 'When a muscle is weak, cramping or wasting, the cause can be in the muscle itself or in the nerve that drives it.',
    test: 'EMG shows how your muscles respond to nerve signals.',
    visual: <MuscleResponse />,
  },
  {
    label: 'The plan',
    title: 'Then one neurologist puts it together.',
    text: 'Your consultation, tests and treatment all happen under one roof, so nothing gets lost between clinics.',
    test: 'You leave with answers, a plan and your medication.',
    visual: <PlanTicks />,
  },
]

export function BrainJourney() {
  return (
    <section aria-labelledby="journey-title" className="relative overflow-x-clip py-16 md:py-28">
      <div className={wrap}>
        <div className="reveal max-w-3xl">
          <Eyebrow>From brain to muscle</Eyebrow>
          <h2 id="journey-title" className="text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
            <SplitWords text="Your nervous system, and how we test every part of it." />
          </h2>
        </div>

        <ol className="relative mt-12 md:mt-20">
          {/* The line that links the steps. */}
          <span className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-white/0 via-white/20 to-white/0 md:left-1/2" aria-hidden="true" />
          {STEPS.map((s, i) => (
            <li key={s.label} className="relative grid gap-6 pb-16 pl-12 last:pb-0 md:grid-cols-2 md:gap-16 md:pb-28 md:pl-0">
              <span
                className="absolute left-0 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-ink text-xs font-semibold text-white ring-1 ring-white/30 md:left-1/2 md:-translate-x-1/2"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className={`reveal ${i % 2 ? 'reveal-right md:order-2' : 'reveal-left'} liquid-glass glass-panel anim-zone overflow-hidden rounded-[2rem] ${s.label === 'The plan' ? 'py-6 sm:aspect-[4/3] sm:py-0' : 'aspect-[4/3]'}`}>
                {s.visual}
              </div>
              <div className={`reveal flex flex-col justify-center ${i % 2 ? 'md:order-1 md:items-end md:text-right' : ''}`} style={{ ['--delay' as string]: '0.12s' }}>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-glow">{s.label}</p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-3xl"><SplitWords text={s.title} /></h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-white/75">{s.text}</p>
                <p className="mt-4 max-w-md border-l-2 border-glow/70 pl-4 text-sm font-semibold text-white md:text-base">{s.test}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------ Ticker */

const TICKER = ['Epilepsy', 'EEG', 'Stroke', 'Nerve conduction', 'Neuropathy', 'EMG', 'Migraine', 'Video EEG', 'Weakness', 'Fainting spells', 'Seizure control', 'Pharmacy']

export function Ticker() {
  const row = TICKER.map((t) => (
    <span key={t} className="flex items-center gap-6 whitespace-nowrap pr-6 text-4xl font-semibold italic tracking-[-0.04em] text-white sm:gap-10 sm:pr-10 sm:text-6xl">
      {t}
      <span className="liquid-glass flex h-11 w-11 items-center justify-center rounded-full not-italic sm:h-16 sm:w-16">
        <ArrowUpRight className="h-5 w-5 text-white/85 sm:h-7 sm:w-7" strokeWidth={1.5} />
      </span>
    </span>
  ))
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink/75 py-7 sm:py-10 md:bg-ink/40 md:backdrop-blur-md" aria-label="Conditions and tests we cover">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink/80 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink/80 to-transparent" aria-hidden="true" />
      <div className="ticker flex w-max">
        <div className="flex">{row}</div>
        <div className="flex" aria-hidden="true">{row}</div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------ Signs */

const SIGNS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Zap, title: 'Seizures or blank spells', text: 'Jerking, staring episodes or moments you can’t remember.' },
  { icon: Footprints, title: 'Numbness or burning feet', text: 'Tingling, pins and needles, or pain in the hands and feet.' },
  { icon: Activity, title: 'Weakness or cramps', text: 'Muscles that tire, cramp, twitch or waste away.' },
  { icon: Brain, title: 'Headaches that keep coming', text: 'Migraine or headaches that won’t settle.' },
  { icon: Droplets, title: 'Fainting or blackouts', text: 'Spells where you collapse or lose awareness.' },
  { icon: Repeat, title: 'Life after a stroke', text: 'Recovery follow-up and preventing a second stroke.' },
]

export function Signs() {
  return (
    <section aria-labelledby="signs-title" className={`${wrap} py-16 md:py-28`}>
      <div className="reveal max-w-3xl">
        <Eyebrow>When to see a neurologist</Eyebrow>
        <h2 id="signs-title" className="text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
          <SplitWords text="Signs worth checking with a specialist." />
        </h2>
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-14 lg:grid-cols-3">
        {SIGNS.map((s, i) => (
          <li
            key={s.title}
            className="reveal reveal-scale liquid-glass glass-panel group rounded-3xl p-4 sm:p-6"
            style={{ ['--delay' as string]: `${(i % 3) * 0.1 + Math.floor(i / 3) * 0.05}s` }}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition duration-500 group-hover:bg-white group-hover:text-ink sm:h-11 sm:w-11">
              <s.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-sm font-semibold leading-snug text-white sm:mt-6 sm:text-lg">{s.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/70 sm:text-sm">{s.text}</p>
          </li>
        ))}
      </ul>
      <a
        href="tel:112"
        className="reveal mt-4 flex items-start gap-3 rounded-3xl border border-amber-300/30 bg-amber-300/[0.07] p-4 text-sm text-amber-50 sm:p-5 sm:text-base"
      >
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" strokeWidth={1.75} aria-hidden="true" />
        <span>
          <strong className="font-semibold text-white">Sudden weakness, a drooping face or slurred speech is an emergency.</strong> Call{' '}
          <span className="font-semibold text-white underline underline-offset-2">112</span> or go to the nearest emergency room now.
        </span>
      </a>
    </section>
  )
}
