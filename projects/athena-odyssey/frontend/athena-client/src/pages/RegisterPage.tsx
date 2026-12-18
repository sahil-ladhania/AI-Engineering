import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import useAthena from '../hooks/useAthena'
import { REGISTER_LABELS, REGISTER_LINES } from '../data/event'
import {
  EMPTY_FORM, NO_CONSENTS, passPreview, reviewRows, validate,
  type ConsentKey, type Consents, type Errors, type FieldKey, type RegForm, type Step,
} from '../lib/registration'
import HeaderControls from '../components/HeaderControls'
import { ArrowLeft, ArrowRight } from '../components/Icons'
import OdysseyPass from '../components/register/OdysseyPass'
import AthenaStage from '../components/register/AthenaStage'
import { DoneState, EntryStep, ErrorSummary, OathStep, ReviewStep, StepIndicator, TradersStep } from '../components/register/RegisterSteps'
import AskAthenaPanel from '../components/athena/AskAthenaPanel'
import BringBackPill from '../components/athena/BringBackPill'
import athenaMark from '../assets/brand/athena-mark.webp'

const without = <T extends object>(o: T, k: keyof T): T => {
  const n = { ...o }
  delete n[k]
  return n
}

export default function RegisterPage() {
  const athena = useAthena({ lines: REGISTER_LINES, labels: REGISTER_LABELS, autoHide: false })
  const { guideOn, speak } = athena
  const [step, setStep] = useState<Step>(1)
  const [done, setDone] = useState(false)
  const [f, setF] = useState<RegForm>(EMPTY_FORM)
  const [ok, setOk] = useState<Consents>(NO_CONSENTS)
  const [errs, setErrs] = useState<Errors>({})
  const headRef = useRef<HTMLHeadingElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)

  // Athena only speaks here while the guide is on.
  const say = useCallback((id: string) => { if (guideOn) speak(id) }, [guideOn, speak])

  // Greet once on arrival.
  const greeted = useRef(false)
  useEffect(() => {
    if (greeted.current) return
    const id = window.setTimeout(() => { greeted.current = true; say('s1') }, 700)
    return () => window.clearTimeout(id)
  }, [say])

  const focusLater = (which: 'head' | 'summary') => {
    window.setTimeout(() => {
      const el = which === 'summary' ? summaryRef.current : headRef.current
      if (el) { el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'nearest' }) }
    }, 30)
  }

  const setField = (k: FieldKey, v: string) => {
    setF((p) => ({ ...p, [k]: v }))
    setErrs((e) => without(e, k))
  }
  const toggle = (k: ConsentKey, v: boolean) => {
    setOk((p) => ({ ...p, [k]: v }))
    setErrs((e) => without(e, k))
  }

  const go = (n: Step) => {
    setStep(n); setErrs({}); setDone(false)
    focusLater('head')
    say('s' + n)
  }

  const fail = (e: Errors, at?: Step) => {
    if (at) setStep(at)
    setErrs(e)
    focusLater('summary')
    say('err')
  }

  const next = () => {
    if (step < 4) {
      const e = validate(step, f, ok)
      if (Object.keys(e).length) return fail(e)
      return go((step + 1) as Step)
    }
    for (const n of [1, 2, 3] as Step[]) {
      const e = validate(n, f, ok)
      if (Object.keys(e).length) return fail(e, n)
    }
    // INTEGRATION POINT: send the registration here, e.g.
    // fetch('[REGISTRATION ENDPOINT]', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ team: f, consents: ok }) })
    // and show the confirmation only after it succeeds.
    setDone(true); setErrs({})
    focusLater('head')
    say('done')
  }

  const stepProps = { f, errs, setField, headRef }

  return (
    <div className="th reg-scope w-full min-h-screen text-ink font-sans overflow-x-hidden [background:radial-gradient(ellipse_60%_50%_at_18%_0%,var(--heroA)_0%,var(--bg2)_45%,var(--bg)_85%)]">
      <div
        className="fixed inset-0 z-[1] pointer-events-none [background-image:linear-gradient(var(--gridLine)_1px,transparent_1px),linear-gradient(90deg,var(--gridLine)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_85%_75%_at_50%_45%,#000_30%,transparent_100%)]"
        aria-hidden="true"
      />

      <header className="relative z-[2] border-b border-line-soft">
        <nav className="max-w-[1360px] mx-auto py-3.5 px-[clamp(20px,4vw,56px)] flex flex-wrap items-center justify-between gap-3" aria-label="Primary">
          <Link className="flex items-center gap-3 no-underline text-ink" to="/" aria-label="Athena home">
            <img className="w-[38px] h-[38px] block" src={athenaMark} alt="" width="38" height="38" />
            <span className="font-extrabold [font-stretch:125%] tracking-[0.14em] text-[15px] text-ink">ATHENA</span>
          </Link>
          <div className="flex items-center gap-2.5">
            <Link className="navl inline-flex items-center gap-2 min-h-11 px-1.5 text-sm no-underline" to="/"><ArrowLeft />Back to event</Link>
            <HeaderControls onAsk={() => athena.openAsk()} />
          </div>
        </nav>
      </header>

      <main className="relative z-[2] max-w-[1360px] mx-auto pt-[clamp(32px,4vw,64px)] px-[clamp(20px,4vw,56px)] pb-24 flex flex-wrap gap-x-12 gap-y-10 items-start">
        <OdysseyPass pv={passPreview(f, step, done)} />

        <section className="flex-[999_1_520px] min-w-0 border border-line rounded-[28px] [background:var(--panel)] p-[clamp(22px,3.6vw,48px)] flex flex-col gap-8" aria-labelledby="flow-title">
          <h2 className="sr" id="flow-title">Registration form</h2>
          {!done && <StepIndicator step={step} />}
          {!done && <ErrorSummary errs={errs} summaryRef={summaryRef} />}

          {!done && step === 1 && <EntryStep {...stepProps} />}
          {!done && step === 2 && <TradersStep {...stepProps} />}
          {!done && step === 3 && <OathStep ok={ok} errs={errs} toggle={toggle} headRef={headRef} />}
          {!done && step === 4 && <ReviewStep f={f} rows={reviewRows(f, ok)} go={go} headRef={headRef} />}

          {!done && (
            <div className="flex flex-wrap-reverse justify-between items-center gap-3.5 pt-2 border-t border-line-soft">
              {step > 1 && (
                <button className="ath-ghost gsoft min-h-[52px] px-6 rounded-full bg-transparent text-ink border border-line [font:inherit] text-[15px] font-medium cursor-pointer" type="button" onClick={() => go((step - 1) as Step)}>Back</button>
              )}
              {step === 1 && <span className="text-sm text-muted">Takes about two minutes.</span>}
              <button className="ath-cta gcu ml-auto inline-flex items-center gap-2.5 min-h-14 px-[30px] rounded-full border-0 [font:inherit] text-base font-bold tracking-[0.02em] cursor-pointer" type="button" onClick={next}>
                {step === 4 ? 'Finish my pass' : 'Continue'}
                <ArrowRight />
              </button>
            </div>
          )}

          {done && <DoneState f={f} onEdit={() => go(4)} headRef={headRef} />}
        </section>

        <AthenaStage athena={athena} />
      </main>

      <p className="sr" aria-live="polite">{athena.line && guideOn ? `Athena says: ${athena.line.text}` : ''}</p>
      {!guideOn && <BringBackPill onClick={() => { athena.enableGuide(); window.setTimeout(() => speak('s' + step), 0) }} />}
      <AskAthenaPanel athena={athena} />
    </div>
  )
}
