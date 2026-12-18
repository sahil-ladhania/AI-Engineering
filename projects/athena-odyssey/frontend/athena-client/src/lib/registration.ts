// Registration form state and rules, ported from the design's Register page.

export interface RegForm {
  team: string
  size: '1' | '2'
  nominee: '' | '1' | '2'
  lName: string; lDob: string; lInst: string; lStatus: string; lEmail: string; lPhone: string
  mName: string; mDob: string; mInst: string; mStatus: string; mEmail: string; mPhone: string
}
export type FieldKey = keyof RegForm

export type ConsentKey = 'd1' | 'd2' | 'd3' | 'd4' | 'd5' | 'd6' | 'd7' | 'd8' | 'contact'
export type Consents = Record<ConsentKey, boolean>

export type Errors = Partial<Record<FieldKey | ConsentKey, string>>
export type Step = 1 | 2 | 3 | 4

export const EMPTY_FORM: RegForm = {
  team: '', size: '2', nominee: '',
  lName: '', lDob: '', lInst: '', lStatus: '', lEmail: '', lPhone: '',
  mName: '', mDob: '', mInst: '', mStatus: '', mEmail: '', mPhone: '',
}
export const NO_CONSENTS: Consents = { d1: false, d2: false, d3: false, d4: false, d5: false, d6: false, d7: false, d8: false, contact: false }
export const DECLARATIONS: ConsentKey[] = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8']

export const STEP_NAMES: Record<Step, string> = { 1: 'Entry', 2: 'Traders', 3: 'Oath', 4: 'Review' }

// Element each error links to from the summary.
export function errorTargetId(k: FieldKey | ConsentKey): string {
  if (k === 'team') return 'teamName'
  if (k === 'nominee') return 'mName'
  if (k === 'contact') return 'okCONTACT'
  if (k.startsWith('d') && k.length === 2) return 'okD' + k.slice(1)
  return k
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FREE_MAIL = /@(gmail|googlemail|yahoo|ymail|outlook|hotmail|live|icloud|me|aol|rediffmail|proton|protonmail)\./i

function age(d: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || '')
  if (!m) return -1
  const b = new Date(+m[1], +m[2] - 1, +m[3]), n = new Date()
  let a = n.getFullYear() - b.getFullYear()
  if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--
  return a
}

function phoneOk(v: string): boolean {
  let p = String(v || '').replace(/[\s()-]/g, '')
  if (/^\+/.test(p) && !/^\+91/.test(p)) return /^\+\d{8,15}$/.test(p)
  p = p.replace(/^(\+91|0091|0)/, '')
  return /^[6-9]\d{9}$/.test(p)
}

export function validate(step: Step, f: RegForm, ok: Consents): Errors {
  const e: Errors = {}
  const who = (px: 'l' | 'm', nm: string) => {
    const k = (x: string) => (px + x) as FieldKey
    if (!f[k('Name')].trim()) e[k('Name')] = `Enter ${nm}’s full name, as on their ID.`
    const ag = age(f[k('Dob')])
    if (ag < 0) e[k('Dob')] = `Enter ${nm}’s date of birth.`
    else if (ag < 18) e[k('Dob')] = nm.charAt(0).toUpperCase() + nm.slice(1) + ' must be 18 or older to take part.'
    if (!f[k('Inst')].trim()) e[k('Inst')] = `Enter ${nm}’s institution.`
    if (!f[k('Status')]) e[k('Status')] = `Choose ${nm}’s status at their institution.`
    const m = f[k('Email')].trim()
    if (!EMAIL.test(m)) e[k('Email')] = `Enter a valid institution email for ${nm}, like name@college.edu.`
    else if (FREE_MAIL.test(m)) e[k('Email')] = `Use the email ID issued by ${nm}’s institution, not a personal Gmail-style address.`
    if (!phoneOk(f[k('Phone')])) e[k('Phone')] = `Enter a valid mobile number for ${nm} (10 digits, or with a country code).`
  }
  if (step === 1 && f.team.trim().length < 2) e.team = 'Enter a team name of at least 2 characters.'
  if (step === 2) {
    who('l', 'the team lead')
    if (f.size === '2') {
      who('m', 'the second trader')
      if (!e.mEmail && f.mEmail.trim().toLowerCase() === f.lEmail.trim().toLowerCase()) e.mEmail = 'Each trader needs their own institution email.'
      if (!e.mPhone && f.mPhone.replace(/\D/g, '').slice(-10) === f.lPhone.replace(/\D/g, '').slice(-10)) e.mPhone = 'Each trader needs their own mobile number.'
      if (!f.nominee) e.nominee = 'Choose who receives any cash prize.'
    }
  }
  if (step === 3) DECLARATIONS.forEach((d, i) => { if (!ok[d]) e[d] = `Tick declaration ${i + 1} to continue.` })
  return e
}

export const feeFor = (f: RegForm) => (f.size === '1' ? '₹700' : '₹1,000')

function person(f: RegForm, px: 'l' | 'm'): string {
  const g = (x: string) => f[(px + x) as FieldKey]
  return [g('Name'), g('Status'), g('Inst'), g('Email'), g('Phone'), g('Dob') ? 'born ' + g('Dob') : ''].filter(Boolean).join(' · ') || '—'
}

export function reviewRows(f: RegForm, ok: Consents): { k: string; v: string }[] {
  const rows = [
    { k: 'ENTRY', v: (f.size === '2' ? 'Duo Entry · ' : 'Solo Entry · ') + feeFor(f) + ' plus applicable taxes' },
    { k: 'TEAM', v: f.team || '—' },
    { k: 'TRADER I', v: person(f, 'l') },
  ]
  if (f.size === '2') {
    rows.push({ k: 'TRADER II', v: person(f, 'm') })
    rows.push({ k: 'PRIZE PAYEE', v: f.nominee === '2' ? 'Trader II' : f.nominee === '1' ? 'Trader I (team lead)' : '—' })
  }
  rows.push({ k: 'DECLARATIONS', v: DECLARATIONS.every((d) => ok[d]) ? 'All eight given' : 'Incomplete' })
  rows.push({ k: 'CONTACT', v: ok.contact ? 'Finovate may contact us about the event' : 'No contact consent given' })
  return rows
}

// What the Odyssey Pass card shows as the visitor fills the form.
export function passPreview(f: RegForm, step: Step, done: boolean) {
  const twoInst = f.size === '2' && f.mInst && f.mInst.trim().toLowerCase() !== f.lInst.trim().toLowerCase()
  return {
    team: f.team || 'Your team name',
    teamColor: f.team ? '#F3F6FB' : '#8A98B2',
    inst: (twoInst ? `${f.lInst} + ${f.mInst}` : f.lInst) || '—',
    lead: f.lName || '—',
    mate: f.size === '2' ? f.mName || '—' : 'Solo entry',
    status: done ? 'READY TO SEND' : `STEP ${step} / 4`,
  }
}
