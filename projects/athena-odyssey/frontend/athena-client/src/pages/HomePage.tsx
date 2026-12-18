import { useCallback, useEffect, useRef, useState } from 'react'
import useAthena from '../hooks/useAthena'
import { HOME_LABELS, HOME_LINES, HOME_ORDER } from '../data/event'
import { prefersReducedMotion } from '../lib/athena'
import SiteHeader from '../components/home/SiteHeader'
import HeroSection, { type Landing } from '../components/home/HeroSection'
import ChristSection from '../components/home/ChristSection'
import FinovateSection from '../components/home/FinovateSection'
import PartnerSection from '../components/home/PartnerSection'
import OdysseySection from '../components/home/OdysseySection'
import FormatSection from '../components/home/FormatSection'
import ScheduleSection from '../components/home/ScheduleSection'
import LearnSection from '../components/home/LearnSection'
import GlossarySection from '../components/home/GlossarySection'
import RewardsSection from '../components/home/RewardsSection'
import DetailsSection from '../components/home/DetailsSection'
import VenueSection from '../components/home/VenueSection'
import FaqSection from '../components/home/FaqSection'
import FinalSection from '../components/home/FinalSection'
import HomeFooter from '../components/home/HomeFooter'
import GuideBubble from '../components/athena/GuideBubble'
import AskAthenaPanel from '../components/athena/AskAthenaPanel'
import BringBackPill from '../components/athena/BringBackPill'
import FallbackAvatar from '../components/athena/FallbackAvatar'

// Soft colour pools behind the long page.
const GLOWS = [
  'left-[-12%] top-[1100px] w-[1000px] h-[1000px] [background:radial-gradient(circle,var(--glowA),transparent_64%)]',
  'right-[-14%] top-[2100px] w-[1100px] h-[1100px] [background:radial-gradient(circle,var(--glowB),transparent_64%)]',
  'left-[-10%] top-[4300px] w-[1000px] h-[1000px] [background:radial-gradient(circle,var(--glowB),transparent_64%)]',
  'right-[-12%] top-[5600px] w-[900px] h-[900px] [background:radial-gradient(circle,var(--glowC),transparent_64%)]',
  'left-[10%] top-[7200px] w-[1100px] h-[1100px] [background:radial-gradient(circle,var(--glowA),transparent_64%)]',
  'right-[-10%] top-[9000px] w-[1000px] h-[1000px] [background:radial-gradient(circle,var(--glowB),transparent_64%)]',
  'left-[-12%] top-[10800px] w-[1000px] h-[1000px] [background:radial-gradient(circle,var(--glowC),transparent_64%)]',
]

const scrollable = () => document.documentElement.scrollHeight > window.innerHeight + 60

export default function HomePage() {
  const athena = useAthena({ lines: HOME_LINES, labels: HOME_LABELS, autoHide: true })
  const { guideOn, line, speak } = athena
  const rootRef = useRef<HTMLDivElement>(null)
  const spoken = useRef<Record<string, boolean>>({})
  const guideOnRef = useRef(guideOn)
  useEffect(() => { guideOnRef.current = guideOn }, [guideOn])

  const [revealed, setRevealed] = useState<Record<string, boolean>>(() =>
    'IntersectionObserver' in window ? {} : Object.fromEntries(HOME_ORDER.map((k) => [k, true])))
  const [sec, setSec] = useState('hero')
  const [landing, setLanding] = useState<Landing>(() =>
    prefersReducedMotion() ? { phase: '', drop: false, quake: false } : { phase: 'descend', drop: true, quake: false })

  const say = useCallback((id: string, text?: string) => {
    spoken.current[id] = true
    speak(id, text)
  }, [speak])

  // Poster landing: Athena descends on a beam, lands with a shockwave, then greets.
  useEffect(() => {
    const greet = () => { if (guideOnRef.current && !spoken.current.hero) say('hero') }
    const timers: number[] = []
    if (prefersReducedMotion()) {
      timers.push(window.setTimeout(greet, 600))
    } else {
      timers.push(window.setTimeout(() => setLanding({ phase: 'landed', drop: true, quake: true }), 930))
      timers.push(window.setTimeout(() => setLanding({ phase: '', drop: true, quake: false }), 2700))
      timers.push(window.setTimeout(greet, 2300))
    }
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [say])

  // Reveal each section once, and let Athena speak about the one in the middle of the screen.
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const secs = root.querySelectorAll<HTMLElement>('[data-guide]')
    if (!('IntersectionObserver' in window)) return
    let secTimer = 0
    const revealIO = new IntersectionObserver((es) => {
      const add: Record<string, boolean> = {}
      es.forEach((e) => {
        if (!e.isIntersecting) return
        add[e.target.getAttribute('data-guide') || ''] = true
        revealIO.unobserve(e.target)
      })
      if (Object.keys(add).length) setRevealed((r) => ({ ...r, ...add }))
    }, { threshold: 0.12 })
    const guideIO = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return
        const id = e.target.getAttribute('data-guide') || ''
        setSec(id)
        window.clearTimeout(secTimer)
        secTimer = window.setTimeout(() => {
          if (guideOnRef.current && scrollable() && !spoken.current[id] && id !== 'hero') say(id)
        }, 700)
      })
    }, { rootMargin: '-42% 0px -48% 0px' })
    secs.forEach((s) => { revealIO.observe(s); guideIO.observe(s) })
    return () => { revealIO.disconnect(); guideIO.disconnect(); window.clearTimeout(secTimer) }
  }, [say])

  const goTo = (id: string) => {
    const el = rootRef.current?.querySelector(`[data-guide="${id}"]`)
    el?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }

  const tourStart = () => {
    athena.enableGuide()
    spoken.current = { hero: true }
    say('tour')
    window.setTimeout(() => goTo('christ'), 900)
  }

  // The bubble offers the next stop on the tour, or Register at the end.
  const cur = line ? line.id : sec
  const idx = HOME_ORDER.indexOf(cur === 'tour' ? 'hero' : cur)
  const nextId = idx >= 0 && idx < HOME_ORDER.length - 1 ? HOME_ORDER[idx + 1] : null
  const next = nextId
    ? { label: nextId === 'christ' && cur === 'hero' ? 'Start tour' : 'Next stop', onClick: () => goTo(nextId) }
    : null
  const rv = (id: string) => (revealed[id] ? 'rv-in' : '')
  const bubbleOn = guideOn && athena.bubbleVisible && !!line && !athena.askOpen

  return (
    <div ref={rootRef} className="th w-full min-h-screen bg-bg text-ink font-sans overflow-x-hidden relative isolate">
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
        {GLOWS.map((g) => <div key={g} className={`absolute rounded-full ${g}`} />)}
      </div>

      <a className="sr z-[60]" href="#main">Skip to content</a>
      <SiteHeader onAsk={() => athena.openAsk()} />

      <main className="relative" id="main">
        <HeroSection landing={landing} onTour={tourStart} />
        <ChristSection rv={rv('christ')} />
        <FinovateSection rv={rv('finovate')} onAsk={athena.openAsk} />
        <PartnerSection rv={rv('partner')} grow={!!revealed.partner} />
        <OdysseySection rv={rv('odyssey')} />
        <FormatSection rv={rv('format')} />
        <ScheduleSection rv={rv('schedule')} grow={!!revealed.schedule} />
        <LearnSection rv={rv('learn')} />
        <GlossarySection rv={rv('glossary')} onAsk={athena.openAsk} />
        <RewardsSection rv={rv('rewards')} />
        <DetailsSection rv={rv('details')} />
        <VenueSection rv={rv('venue')} />
        <FaqSection rv={rv('faq')} onAsk={athena.openAsk} />
        <FinalSection rv={rv('final')} />
        {/* faint blueprint grid over the page (dark theme only) */}
        <div
          className="fixed inset-0 z-[1] pointer-events-none [background-image:linear-gradient(var(--gridLine)_1px,transparent_1px),linear-gradient(90deg,var(--gridLine)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_85%_75%_at_50%_45%,#000_30%,transparent_100%)]"
          aria-hidden="true"
        />
      </main>

      <HomeFooter />

      <p className="sr" aria-live="polite">{line && guideOn ? `Athena says: ${line.text}` : ''}</p>

      {guideOn && <FallbackAvatar onClick={() => athena.openAsk()} />}
      {bubbleOn && line && (
        <div className="fixed z-[46] right-6 bottom-[150px] w-max max-w-[min(340px,76vw)]">
          <GuideBubble
            line={line}
            slot={athena.slot}
            onReplay={athena.replay}
            onAsk={() => athena.openAsk()}
            onHide={athena.hideGuide}
            next={next}
            showRegister={!nextId}
          />
          <span className="gtail absolute w-[22px] h-[14px] z-0 left-[calc(100%-56px)] top-[calc(100%-1px)]" aria-hidden="true" />
        </div>
      )}
      {!guideOn && <BringBackPill onClick={() => { athena.enableGuide(); say(sec) }} />}
      <AskAthenaPanel athena={athena} />
    </div>
  )
}
