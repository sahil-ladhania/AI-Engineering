// Placeholders the organisers still have to fill in. Leave empty to show the
// dashed "[Finovate Instagram handle]" placeholder from the design.
export const EVENT_CONFIG = {
  scope: 'Pan-India' as 'Pan-India' | 'Pan-Bengaluru',
  instagram: '',
}

export function igHandle(): string {
  return EVENT_CONFIG.instagram.trim().replace(/^@+/, '').replace(/[^A-Za-z0-9._]/g, '')
}

// What Athena says as you scroll past each section of the home page.
export const HOME_LINES: Record<string, string> = {
  hero: "Hello, trader. I'm Athena. Scroll with me and I'll explain every stop of the Odyssey.",
  tour: "Let's go! Follow me, and I'll tell you what each part means as we pass it.",
  christ: 'Our story starts at CHRIST University, founded in 1969. Its Yeshwanthpur campus is where the Odyssey happens.',
  finovate: "Meet Finovate, the student-led Finance and Economics Club that built this arena. I'm their flagship.",
  odyssey: "Here you don't study trading, you trade it. Live forex, simulated capital, and not one rupee of your own at risk.",
  partner: 'Meet The5ers, our Round 2 Partner. The top fifteen teams go forward to them, with a shared one-million-dollar simulated funding pool.',
  format: 'Round 1 has two levels. Hit the profit target inside the window. Touch the red safety line and your run is over.',
  schedule: 'Three days on campus. The cut lands at 15:00 on Day 2, so trade carefully from the very first window.',
  learn: 'Win or lose, you leave with real skills: risk, leverage, execution, and nerves that hold under pressure.',
  rewards: 'The top two teams share fifty thousand rupees in cash, and the top fifteen go forward to The5ers for Round 2.',
  details: 'Everything in ten lines. Solo for ₹700, duo for ₹1,000, and every trader must be 18 or older. Dates are coming soon.',
  venue: 'We meet at Christ University, Yeshwanthpur. Coming from another city? Air, train, metro and bus routes are right here.',
  glossary: "New to prop trading? Learn these words and you'll understand every rule. Tap Ask Athena on any card.",
  faq: 'Still unsure? Open any question. The answers are short, I promise.',
  final: "The gate is open. Shall we register your team? I'll walk you through every step.",
}

export const HOME_LABELS: Record<string, string> = {
  hero: 'WELCOME', christ: 'THE HOST', finovate: 'THE ORGANISER', tour: 'THE TOUR', odyssey: 'THE ODYSSEY',
  partner: 'THE5ERS', format: 'FORMAT', schedule: 'SCHEDULE', learn: 'SKILLS', glossary: 'GLOSSARY',
  rewards: 'PRIZES', details: 'DETAILS', venue: 'VENUE', faq: 'QUESTIONS', final: 'REGISTER',
}

// The tour order: the "Next stop" button walks through these.
export const HOME_ORDER = ['hero', 'christ', 'finovate', 'partner', 'odyssey', 'format', 'schedule', 'learn', 'glossary', 'rewards', 'details', 'venue', 'faq', 'final']

export const REGISTER_LINES: Record<string, string> = {
  s1: "Welcome! Four quick steps, and I'm right here for each one. First, solo or duo, and your team name.",
  s2: 'Now your traders. Each of you adds your institution email, and you must be eighteen or older.',
  s3: 'The oath. Read each line carefully. These eight declarations come straight from the Terms.',
  s4: 'Check every detail once. When registration opens, pay only through the official link.',
  err: "A few fields need attention. I've listed them at the top of the form.",
  done: 'Your pass is ready! Remember: discipline over luck. See you at Yeshwanthpur.',
}

export const REGISTER_LABELS: Record<string, string> = {
  s1: 'STEP 1', s2: 'STEP 2', s3: 'STEP 3', s4: 'STEP 4', err: 'HOLD ON', done: 'ALL SET',
}

export const GLOSSARY = [
  { tag: '▲ YOUR STAKE', color: 'var(--upText)', term: 'Evaluation capital', def: 'A simulated account that trades on live prices. You feel real market pressure without risking your own money.', q: 'What is evaluation capital?' },
  { tag: '◆ THE GOAL', color: 'var(--cuText)', term: 'Profit target', def: 'The gain you must reach inside a level’s trading window to clear that level.', q: 'What is a profit target?' },
  { tag: '▼ THE LIMIT', color: 'var(--down)', term: 'Safety margin (drawdown)', def: 'The most your account may fall from where it started. Touch it and your run ends.', q: 'What is drawdown?' },
  { tag: '● THE CLOCK', color: 'var(--blue)', term: 'Trading window', def: 'The fixed time you get to hit a target. Day 2’s first window closes at 15:00 IST.', q: 'What time does it start?' },
  { tag: '◆ THE AMPLIFIER', color: 'var(--cuText)', term: 'Leverage', def: 'Controlling a bigger position than your capital. It magnifies gains and losses alike.', q: 'What is leverage?' },
  { tag: '▲ THE SCORE', color: 'var(--upText)', term: 'Cumulative profit %', def: 'Your total percentage gain across the levels you clear. The highest wins.', q: 'How are winners decided?' },
  { tag: '● ROUND 1', color: 'var(--blue)', term: 'On-campus round', def: 'Run by Finovate on demo / simulated accounts. Nothing can be deposited or withdrawn.', q: 'How does it work?' },
  { tag: '◆ ROUND 2', color: 'var(--cuText)', term: 'Funded account', def: 'A simulated account The5ers may offer qualifying teams on its own terms. Not cash or a loan.', q: 'What is a funded account?' },
  { tag: '▲ THE POOL', color: 'var(--upText)', term: 'Funding pool', def: 'The $1M simulated allocation The5ers shares among the top 15 teams as it decides. Not guaranteed per team.', q: 'What is the 1 million pool?' },
]

export const FAQS = [
  { q: 'Do I need to put in my own money to trade?', a: 'No. Round 1 runs on demo / simulated accounts. You don’t deposit or risk your own money, and nothing in a Round 1 account can be withdrawn.' },
  { q: 'Who can take part, and in what team size?', a: 'Anyone aged 18 or over who is enrolled at, or formally associated with, a recognised educational institution anywhere in the world. Enter solo or as a duo; each member registers individually, and duo members may be from different institutions.' },
  { q: 'How much is the entry fee, and is it refundable?', a: '₹700 for a Solo Entry and ₹1,000 for a Duo Entry, plus applicable taxes, paid only through the official channel. The fee is non-refundable, unless the University cancels the Championship before Round 1 begins.' },
  { q: 'What documents do I need?', a: 'An active institution-issued email ID and a valid institution photo ID card. You may be asked to verify your email, upload your ID, show a government photo ID, and bring your original ID card to campus.' },
  { q: 'Do I need my parents’ consent?', a: 'Yes. Every participant must inform their parent(s) or guardian(s) and obtain their consent before registering, whatever their age. You may be asked for written proof.' },
  { q: 'What gets a team eliminated?', a: 'Missing a level’s profit target inside its window, or breaching the safety margin. Account sharing, collusion or copy-trading between teams, bots, exploiting platform errors and multiple registrations lead to disqualification.' },
  { q: 'How are the winners decided?', a: 'On cumulative profit percentage, as set out in the Round 1 rulebook [link to be shared]. Standings lock at 13:00 IST on Day 3. Tie-break: [to be announced].' },
  { q: 'What do the top teams win?', a: 'A total cash prize of ₹50,000 goes to the top 2 teams (split to be announced). Every member must be present on campus at the finale, share PAN and bank details, and tax is deducted as applicable.' },
  { q: 'What is Round 2 and the $1M pool?', a: 'The top 15 Round 1 teams who pass verification are put forward to The5ers, which runs Round 2 solely under its own terms. The USD 1,000,000 is a simulated funding allocation shared as The5ers decides: not cash, and not guaranteed per team.' },
  { q: 'Is it online or in person?', a: 'Round 1 is offline, on campus at Christ University, Bangalore Yeshwanthpur Campus. Dates to be announced.' },
  { q: 'Is this betting or financial advice?', a: 'Neither. It is a contest of skill, not betting or a lottery, and nothing here is investment advice. Trading foreign exchange and leveraged products carries a high risk of loss.' },
]
