import type { RefObject } from 'react'
import { Link } from 'react-router-dom'
import { Check, IdCard } from '../Icons'
import { FieldError, SelectField, TextField } from './Fields'
import { stepHead } from './fieldStyles'
import {
  DECLARATIONS, STEP_NAMES, errorTargetId, feeFor,
  type ConsentKey, type Consents, type Errors, type FieldKey, type RegForm, type Step,
} from '../../lib/registration'

type HeadRef = RefObject<HTMLHeadingElement | null>
const sel = 'var(--cu)'
const unsel = 'var(--line)'

function StepTitle({ n, title, headRef }: { n: number; title: string; headRef: HeadRef }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="m-0 font-mono text-xs tracking-[0.2em] text-cu-text">STEP 0{n} OF 04</p>
      <h3 className={stepHead} ref={headRef} tabIndex={-1}>{title}</h3>
    </div>
  )
}

export function StepIndicator({ step }: { step: Step }) {
  return (
    <ol className="m-0 p-0 list-none grid grid-cols-4 gap-2" aria-label="Registration steps">
      {([1, 2, 3, 4] as Step[]).map((n) => (
        <li key={n} className="flex flex-col gap-2.5" aria-current={n === step ? 'step' : undefined}>
          <span className="h-[3px] rounded-sm" aria-hidden="true" style={{ background: n < step ? 'var(--up)' : n === step ? 'var(--cu)' : 'var(--line)' }} />
          <span className="flex gap-2 items-baseline text-[13px]" style={{ color: n <= step ? 'var(--ink)' : 'var(--muted)' }}>
            <span className="font-mono text-[11px]">0{n}</span><span>{STEP_NAMES[n]}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

export function ErrorSummary({ errs, summaryRef }: { errs: Errors; summaryRef: RefObject<HTMLDivElement | null> }) {
  const keys = Object.keys(errs) as (FieldKey | ConsentKey)[]
  if (!keys.length) return null
  return (
    <div ref={summaryRef} tabIndex={-1} role="alert" className="border border-down bg-err-bg rounded-2xl px-5 py-[18px] flex flex-col gap-2">
      <p className="m-0 font-bold text-err-text">Please fix {keys.length === 1 ? '1 thing' : `${keys.length} things`} before continuing:</p>
      <ul className="m-0 pl-5 list-disc flex flex-col gap-1 text-[15px]">
        {keys.map((k) => <li key={k}><a className="text-err-text" href={`#${errorTargetId(k)}`}>{errs[k]}</a></li>)}
      </ul>
    </div>
  )
}

interface StepProps {
  f: RegForm
  errs: Errors
  setField: (k: FieldKey, v: string) => void
  headRef: HeadRef
}

export function EntryStep({ f, errs, setField, headRef }: StepProps) {
  const option = (value: '1' | '2', title: string, sub: string) => (
    <label className="flex gap-3 items-start p-[18px] rounded-[14px] cursor-pointer bg-field" style={{ border: `1px solid ${f.size === value ? sel : unsel}` }}>
      <input type="radio" name="teamSize" value={value} checked={f.size === value} onChange={(e) => setField('size', e.target.value)} />
      <span className="flex flex-col gap-1"><strong className="text-base">{title}</strong><span className="text-sm text-muted">{sub}</span></span>
    </label>
  )
  return (
    <div className="ath-in flex flex-col gap-[26px]">
      <StepTitle n={1} title="Choose your entry" headRef={headRef} />
      <fieldset className="m-0 p-0 border-0 flex flex-col gap-2.5">
        <legend className="text-[15px] font-semibold mb-2.5">Solo or duo?</legend>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
          {option('1', 'Solo Entry · ₹700', '1 trader, plus applicable taxes')}
          {option('2', 'Duo Entry · ₹1,000', '2 traders, for the whole team, plus applicable taxes')}
        </div>
      </fieldset>
      <TextField
        id="teamName"
        label="Team name"
        value={f.team}
        onChange={(v) => setField('team', v)}
        error={errs.team}
        hint="Shown on leaderboards. Up to 40 characters."
        maxLength={40}
        autoComplete="off"
        className="h-[54px] px-4 rounded-xl bg-field text-ink text-[17px] box-border w-full"
      />
      <p className="m-0 px-4 py-3.5 rounded-[14px] border border-line text-[14.5px] leading-[1.55] text-soft">
        Open to anyone <strong className="text-strong">18 or older</strong> who is enrolled at, or formally associated with, a recognised institution anywhere in the world. Each trader needs an institution email ID and a valid institution photo ID card. One registration per person.
      </p>
    </div>
  )
}

function TraderFieldset({ px, legend, f, errs, setField }: Omit<StepProps, 'headRef'> & { px: 'l' | 'm'; legend: string }) {
  const k = (x: string) => (px + x) as FieldKey
  const lead = px === 'l'
  const field = (x: string) => ({ id: k(x), value: f[k(x)], onChange: (v: string) => setField(k(x), v), error: errs[k(x)] })
  return (
    <fieldset className="m-0 p-[22px] border border-line rounded-[18px] flex flex-col gap-[18px]">
      <legend className="px-2 font-mono text-xs tracking-[0.2em] text-soft">{legend}</legend>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
        <TextField {...field('Name')} label="Full name (as on your ID)" autoComplete={lead ? 'name' : 'off'} />
        <TextField {...field('Dob')} label="Date of birth" type="date" autoComplete={lead ? 'bday' : 'off'} hint="You must be 18 or older." />
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
        <TextField {...field('Inst')} label="Institution" autoComplete={lead ? 'organization' : 'off'} placeholder="e.g. CHRIST (Deemed to be University)" />
        <SelectField {...field('Status')} label="Status at your institution">
          <option value="">Choose one</option>
          <option value="UG">Undergraduate (UG)</option>
          <option value="PG">Postgraduate (PG)</option>
          <option value="PhD">PhD / research</option>
          <option value="Associated">Formally associated (staff or other)</option>
        </SelectField>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-[18px]">
        <TextField {...field('Email')} label="Institution email ID" type="email" autoComplete={lead ? 'email' : 'off'} hint="Issued by your institution, not Gmail or similar." />
        <TextField {...field('Phone')} label="Mobile number" type="tel" autoComplete={lead ? 'tel' : 'off'} placeholder="10-digit mobile" inputMode="tel" hint="With country code if outside India." />
      </div>
    </fieldset>
  )
}

export function TradersStep({ f, errs, setField, headRef }: StepProps) {
  const nominee = (value: '1' | '2', text: string) => (
    <label className="flex gap-2.5 items-center min-h-12 px-[18px] rounded-xl cursor-pointer bg-field" style={{ border: `1px solid ${errs.nominee ? 'var(--down)' : f.nominee === value ? sel : unsel}` }}>
      <input type="radio" name="nominee" value={value} checked={f.nominee === value} onChange={(e) => setField('nominee', e.target.value)} aria-describedby="nominee-err" />
      {text}
    </label>
  )
  return (
    <div className="ath-in flex flex-col gap-[26px]">
      <div className="flex flex-col gap-2">
        <StepTitle n={2} title="Your traders" headRef={headRef} />
        <p className="m-0 text-[15.5px] leading-[1.55] text-muted">Every trader registers individually and must meet the eligibility rules. Duo members may be from different institutions.</p>
      </div>
      <TraderFieldset px="l" legend="TRADER I · TEAM LEAD" f={f} errs={errs} setField={setField} />
      {f.size === '2' && (
        <>
          <TraderFieldset px="m" legend="TRADER II" f={f} errs={errs} setField={setField} />
          <fieldset className="m-0 p-0 border-0 flex flex-col gap-2.5">
            <legend className="text-[15px] font-semibold mb-2.5">If you win a cash prize, who receives the payment?</legend>
            <div className="flex flex-wrap gap-3">
              {nominee('1', 'Trader I (team lead)')}
              {nominee('2', 'Trader II')}
            </div>
            <span className="text-[13.5px] text-muted">The prize is paid as a single payment; you divide it between yourselves (T&amp;C 11.1).</span>
            <FieldError id="nominee-err" msg={errs.nominee} />
          </fieldset>
        </>
      )}
      <div className="flex gap-3.5 items-start px-[18px] py-4 rounded-[14px] border border-dashed border-cu bg-cu-wash">
        <span className="flex-none mt-0.5 text-cu-text"><IdCard /></span>
        <span className="text-[14.5px] leading-[1.55] text-soft">
          <strong className="text-strong">Verification.</strong> When registration opens, each trader confirms their institution email with a one-time code and uploads a photo of their institution ID card. You may also be asked for a government photo ID, and to show your original ID card on campus. <span className="text-cu-text">[Registration opening date]</span>
        </span>
      </div>
    </div>
  )
}

const DECLARATION_TEXT: Record<ConsentKey, string> = {
  d1: 'I have read, understood and accept these Terms and Conditions.',
  d2: 'I am at least 18 years old and currently enrolled at, or formally associated with, a recognised educational institution, and I have an active institutional email ID and a valid institution ID card.',
  d3: 'I have informed my parent(s)/guardian(s) about this Championship and obtained their consent, and I accept that the University has no liability for any claim by them or by anyone else, as set out in Clause 4.',
  d4: 'I understand that Round 2 is run only by the Round 2 Partner, and that I must accept its terms separately.',
  d5: 'I understand that the funded amount in Round 2 is simulated, that any profits are withdrawable only as set out in the Round 2 Partner’s terms, that the University has no liability for any profit, withdrawal or payout, and that I am responsible for complying with the laws that apply to me.',
  d6: 'I understand that the USD 1,000,000 pool is a funding allocation decided by the Round 2 Partner, and is not guaranteed cash.',
  d7: 'I understand that the Entry Fee is non-refundable except as stated in Clause 16.2.',
  d8: 'I understand that trading involves risk and nothing here is financial advice.',
  contact: 'Finovate may contact me by email or phone about this event.',
}

interface OathProps {
  ok: Consents
  errs: Errors
  toggle: (k: ConsentKey, v: boolean) => void
  headRef: HeadRef
}

export function OathStep({ ok, errs, toggle, headRef }: OathProps) {
  const box = (k: ConsentKey) => (
    <label key={k} className="flex gap-3.5 items-start px-[18px] py-4 rounded-[14px] bg-field cursor-pointer" style={{ border: `1px solid ${errs[k] ? 'var(--down)' : ok[k] ? 'var(--cu)' : 'var(--line)'}` }}>
      <input
        id={k === 'contact' ? 'okCONTACT' : `okD${k.slice(1)}`}
        type="checkbox"
        checked={ok[k]}
        onChange={(e) => toggle(k, e.target.checked)}
        aria-invalid={errs[k] ? 'true' : 'false'}
        required={k !== 'contact'}
      />
      <span className="text-[15px] leading-[1.55]">{DECLARATION_TEXT[k]}</span>
    </label>
  )
  return (
    <div className="ath-in flex flex-col gap-[22px]">
      <div className="flex flex-col gap-2">
        <StepTitle n={3} title="The trader's oath" headRef={headRef} />
        <p className="m-0 text-[15.5px] leading-[1.6] text-muted">The Participant Declaration from the Terms and Conditions. All eight are required, and in a duo each trader ticks their own when registration opens. <span className="text-cu-text">[Link to the full Terms and Conditions]</span></p>
      </div>
      <fieldset className="m-0 p-0 border-0 flex flex-col gap-2.5">
        <legend className="sr">Participant declaration</legend>
        {DECLARATIONS.map(box)}
      </fieldset>
      <fieldset className="m-0 p-0 border-0 flex flex-col gap-2.5">
        <legend className="text-[15px] font-semibold mb-2">Optional</legend>
        {box('contact')}
        <p className="m-0 text-sm leading-[1.55] text-muted">You can also upload a signed parental or guardian consent form when registration opens.</p>
      </fieldset>
    </div>
  )
}

const editLink = 'bg-none border-0 p-0 text-cu-text [font:inherit] underline cursor-pointer min-h-6'

interface ReviewProps {
  f: RegForm
  rows: { k: string; v: string }[]
  go: (n: Step) => void
  headRef: HeadRef
}

export function ReviewStep({ f, rows, go, headRef }: ReviewProps) {
  return (
    <div className="ath-in flex flex-col gap-6">
      <StepTitle n={4} title="Review & pay" headRef={headRef} />
      <dl className="m-0 flex flex-col border-t border-line text-[15.5px]">
        {rows.map((r) => (
          <div key={r.k} className="grid grid-cols-[minmax(110px,0.4fr)_1fr] gap-4 py-3.5 border-b border-line">
            <dt className="font-mono text-[11.5px] tracking-[0.16em] text-muted pt-[3px]">{r.k}</dt>
            <dd className="m-0 leading-normal wrap-anywhere">{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className="border border-cu rounded-2xl px-5 py-[18px] flex flex-wrap justify-between items-center gap-3 bg-cu-wash">
        <span className="flex flex-col gap-1">
          <strong className="text-base">Entry fee: {feeFor(f)}{f.size === '2' ? ' for your duo' : ' for your solo entry'}, plus applicable taxes</strong>
          <span className="text-sm leading-normal text-soft">Pay only through the official link: <span className="text-cu-text">[Payment link to be added by Finovate]</span>. Payments to any individual are not valid. Non-refundable, except if the University cancels before Round 1 (T&amp;C 16.2).</span>
        </span>
      </div>
      <p className="m-0 flex gap-2 items-start text-sm text-muted">
        <button className={editLink} type="button" onClick={() => go(1)}>Edit entry</button>
        <span aria-hidden="true">·</span>
        <button className={editLink} type="button" onClick={() => go(2)}>Edit traders</button>
        <span aria-hidden="true">·</span>
        <button className={editLink} type="button" onClick={() => go(3)}>Edit declarations</button>
      </p>
    </div>
  )
}

export function DoneState({ f, onEdit, headRef }: { f: RegForm; onEdit: () => void; headRef: HeadRef }) {
  return (
    <div className="ath-in flex flex-col gap-6">
      <div className="w-16 h-16 rounded-full border border-cu flex items-center justify-center text-cu-text" aria-hidden="true"><Check /></div>
      <h3 className="m-0 font-serif font-medium text-[length:clamp(32px,3.4vw,46px)] leading-[1.08]" ref={headRef} tabIndex={-1}>
        Your pass is ready, {f.team || 'team'}.
      </h3>
      <p className="m-0 text-[17px] leading-[1.6] text-soft">Every field is checked and your team's details are ready. Once registration opens, each trader verifies their institution email and ID, and you pay {feeFor(f)} through the official link.</p>
      <div className="border border-dashed border-cu rounded-2xl px-5 py-[18px] flex flex-col gap-1.5 bg-cu-wash" role="status">
        <strong className="text-[15px] text-cu-text">Not sent yet: registration endpoint not connected</strong>
        <span className="text-[14.5px] leading-[1.55] text-soft">This page validates every field, but no form service is linked, so nothing has been stored or delivered. Finovate needs to connect <span className="font-mono text-cu-text">[REGISTRATION ENDPOINT]</span> and <span className="font-mono text-cu-text">[PAYMENT LINK]</span> before launch.</span>
      </div>
      <div className="flex flex-wrap gap-3">
        <button className="ath-ghost gsoft min-h-[52px] px-6 rounded-full bg-transparent text-ink border border-line [font:inherit] text-[15px] cursor-pointer" type="button" onClick={onEdit}>Edit details</button>
        <Link className="ath-cta gcu inline-flex items-center min-h-[52px] px-6 rounded-full no-underline font-bold text-[15px]" to="/">Back to the event</Link>
      </div>
    </div>
  )
}
