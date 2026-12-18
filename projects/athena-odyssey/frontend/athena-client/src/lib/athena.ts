import type { SpokenWord } from '../types/athena'

// Splits a line into words with a delay each, so the bubble can "type" it
// at roughly speaking pace (longer words take longer, punctuation pauses).
export function schedule(text: string): { words: SpokenWord[]; total: number } {
  const parts = String(text).split(/\s+/).filter(Boolean)
  let t = 0
  const words: SpokenWord[] = []
  for (const w of parts) {
    const letters = w.replace(/[^A-Za-z0-9₹$]/g, '').length || 1
    const dur = Math.min(520, 150 + letters * 34)
    words.push({ t: w, d: Math.round(t) })
    t += dur + 40
    if (/[.!?]$/.test(w)) t += 300
    else if (/[,;:]$/.test(w)) t += 140
  }
  return { words, total: t }
}

interface Intent {
  k: string[]
  a: string
}

// Keyword-scored answers, taken verbatim from the official event details.
export function kbAnswer(q: string, ig = ''): { ok: boolean; a: string } {
  const s = ' ' + String(q || '').toLowerCase().replace(/[^a-z0-9₹$%\s]/g, ' ').replace(/\s+/g, ' ') + ' '
  const igText = ig ? 'on Instagram at @' + ig : 'on their Instagram, linked at the bottom of the home page'
  const intents: Intent[] = [
    { k: ['hi', 'hello', 'hey', 'namaste', 'hola', 'yo'], a: "Hello, trader! Ask me about fees, eligibility, rounds, prizes, the venue or any trading term." },
    { k: ['who are you', 'your name', 'mascot', 'owl', 'are you real', 'are you ai', 'athena', 'goddess', 'halo'], a: "I'm Athena, the Odyssey's guardian, named after the Greek goddess of wisdom and strategy. I answer only from the official event details." },
    { k: ['fee', 'fees', 'cost', 'price', 'charge', 'how much', 'registration amount', '700', '1000', '1 000', 'pay', 'payment', 'gst', 'tax'], a: "The entry fee is ₹700 for a Solo Entry and ₹1,000 for a Duo Entry (for the whole team), plus applicable taxes. Pay only through the official channel; payments to any individual are not valid." },
    { k: ['refund', 'refundable', 'money back', 'cancel my', 'withdraw my'], a: "The entry fee is non-refundable. The one exception: if the University cancels the Championship before Round 1 begins, the fee is refunded (T&C clause 16.2)." },
    { k: ['own money', 'invest', 'deposit', 'lose money', 'real money', 'my money', 'risk my', 'need money'], a: "No. Round 1 runs on demo / simulated accounts. You don't deposit or risk your own money, and nothing in a Round 1 account can be withdrawn." },
    { k: ['date', 'dates', 'when', 'which day', 'month', 'happening', 'deadline', 'last date'], a: "The dates haven't been announced yet. Round 1 is a three-day event at Christ University, Yeshwanthpur, so keep an eye on this page." },
    { k: ['team', 'solo', 'duo', 'alone', 'members', 'how many people', 'team size', 'partner up', 'teammate', 'three of us', '3 people', '3 of us', 'of us join', 'four of us'], a: "Enter solo (a team of one) or as a duo (two). No other team size is allowed. Each member registers individually, and duo members may be from different institutions." },
    { k: ['eligible', 'eligibility', 'who can', 'ug', 'pg', 'undergrad', 'postgrad', 'student', 'other college', 'any college', 'outside', 'other state', 'abroad', 'international'], a: "You must be at least 18 and enrolled at, or formally associated with, a recognised educational institution anywhere in the world. You need an active institution email ID and a valid institution photo ID card." },
    { k: ['age', '18', 'minor', 'under 18', 'old enough', '17', '16', 'i am 17', 'i am 16', 'years old', 'am 17'], a: "Every participant must be at least 18 years old." },
    { k: ['document', 'documents', 'id card', 'verification', 'verify', 'college email', 'institution email', 'proof', 'kyc'], a: "You need an active institution-issued email ID and a valid institution photo ID card. We may ask you to verify your email, upload your ID, show a government photo ID, and bring your original ID card to campus." },
    { k: ['parent', 'parents', 'guardian', 'consent', 'family', 'mom', 'dad'], a: "Yes. Every participant must inform their parent(s) or guardian(s) and get their consent before registering, whatever your age (T&C clause 4). You can upload a signed consent form, and you may be asked for written proof." },
    { k: ['round 2', 'second round', 'round two', 'next round', 'after round 1', 'qualify', 'qualification', 'top 15', 'top fifteen'], a: "The top 15 Teams from Round 1 who pass verification are put forward to The5ers. Round 2 is run solely by The5ers under its own terms, and you accept those terms directly with them." },
    { k: ['pool', '1 million', '1000000', 'million', '1m', 'funding pool'], a: "The USD 1,000,000 is an aggregate, simulated funding allocation that The5ers shares among qualifying Teams as it decides. It is not cash, not a prize, and not guaranteed per Team." },
    { k: ['funded', 'funded account', 'what is funded', 'withdraw', 'withdrawal', 'payout', 'profit share'], a: "A funded account in Round 2 is a simulated trading account from The5ers. Whether any profits can be withdrawn, and how, is decided only by The5ers' own terms. The University doesn't hold or pay any of it." },
    { k: ['prize', 'prizes', 'win', 'winning', 'reward', 'cash', 'certificate', 'get if', 'winners get', 'what do winners', '50000', '50 000', 'first prize', 'top 2'], a: "A total cash prize of ₹50,000 goes to the top 2 Teams (the split between 1st and 2nd is to be announced). The top 15 go forward to The5ers for Round 2. All finalists get certificates." },
    { k: ['present', 'presence', 'attend finale', 'ceremony', 'collect prize', 'pan', 'bank account'], a: "To receive the cash prize, every member of the winning Team must be physically present at the finale on campus. Winners must share PAN (or an equivalent tax ID) and Indian bank details, and tax is deducted as applicable." },
    { k: ['5ers', 'the5ers', 'sponsor', 'prop firm', 'trading partner', 'round 2 partner'], a: "The5ers is our trading partner and Round 2 Partner, a prop trading firm founded in 2016 and registered in Israel and the UK. It is independent of the University and runs Round 2 on its own terms." },
    { k: ['rule', 'rules', 'eliminat', 'disqualif', 'knocked out', 'kicked out', 'fail', 'lose', 'loss', 'what happens if', 'bot', 'bots', 'copy trading', 'cheat'], a: "Miss a level's profit target in its window, or breach the safety margin, and your run ends. Account sharing, collusion, copy-trading between Teams, bots and multiple registrations lead to disqualification." },
    { k: ['winner', 'decide', 'decided', 'rank', 'ranking', 'judge', 'score', 'leaderboard', 'cumulative', 'tie'], a: "Teams are ranked on cumulative profit percentage, as set out in the Round 1 rulebook. Standings lock at 13:00 IST on Day 3. The tie-break rule is still to be announced." },
    { k: ['level', 'levels', 'format', 'round', 'rounds', 'stage', 'how does it work', 'structure'], a: "Round 1 is on campus, in two levels: Level 1 tests execution, Level 2 tests consistency. Then the top 15 Teams go to Round 2, which The5ers runs." },
    { k: ['forex', 'market', 'currency', 'stock', 'stocks', 'crypto', 'instrument', 'what do we trade', 'what will we trade', 'platform'], a: "You trade the live, 24×7 international forex market on simulated capital. The exact platform and instruments will be in the Round 1 rulebook." },
    { k: ['time', 'timing', 'timings', 'report', 'what time', 'start', 'starts', 'schedule'], a: "Day 1 starts at 10:00. On Days 2 and 3 you report by 09:00. Day 2's window closes at 15:00, and the final window closes at 13:00 on Day 3." },
    { k: ['online', 'remote', 'virtual', 'in person', 'offline', 'attend', 'physically'], a: "Round 1 is in person, on campus. Dashboards and trading credentials are handed out on Day 1." },
    { k: ['beginner', 'experience', 'new to trading', 'never traded', 'no experience', 'training', 'learn trading', 'first time'], a: "Beginners are welcome. Day 1 includes a hands-on training session led by trading professionals before live trading starts." },
    { k: ['metro', 'train', 'railway', 'airport', 'flight', 'bus', 'reach', 'how to get', 'directions', 'travel', 'route', 'visa'], a: "The campus is about 2 km from Nagasandra Metro on the Green Line, 8.5 km from Yeshwanthpur Railway Station and about 38 km from Kempegowda Airport. Travel, stay and visa costs are your own." },
    { k: ['where', 'venue', 'location', 'campus', 'address', 'place'], a: "We meet at Christ University's Bangalore Yeshwanthpur Campus, Nagasandra, near Tumkur Road, Bengaluru 560073." },
    { k: ['stay', 'hostel', 'accommodation', 'hotel', 'room', 'food', 'meal', 'lunch'], a: "Stay and food details for outstation teams aren't confirmed yet. Message Finovate " + igText + " and they'll help." },
    { k: ['laptop', 'bring', 'carry', 'device', 'phone allowed', 'need to bring'], a: "Bring your original institution ID card. The full kit list isn't confirmed yet, so message Finovate " + igText + " before the event." },
    { k: ['register', 'sign up', 'signup', 'join', 'apply', 'enroll', 'enrol', 'participate'], a: "Hit Register: pick solo or duo, add each trader with their institution email, take the oath, then pay through the official link once it opens." },
    { k: ['contact', 'email', 'phone number', 'call', 'instagram', 'insta', 'reach finovate', 'reach out', 'complaint'], a: "You can reach Finovate, the organising club, " + igText + ". Complaints go to the email in the Terms within 7 days; Round 2 complaints go to The5ers directly." },
    { k: ['finovate', 'organiser', 'organizer', 'who runs', 'who organis', 'who organiz', 'club'], a: "Finovate is the student-led Finance and Economics Club at Christ University's School of Business and Management. It runs simulations, projects and challenges, and Athena is its flagship." },
    { k: ['christ', 'university', 'host', 'deemed', 'college hosting', 'sbm', 'school of business'], a: "CHRIST (Deemed to be University) hosts Round 1 through Finovate. It was founded in 1969 as Christ College, and its Bangalore Yeshwanthpur Campus opened in 2022." },
    { k: ['betting', 'gambling', 'lottery', 'advice', 'financial advice', 'legal'], a: "Neither. Athena is a contest of skill, not betting or a lottery, and nothing here is investment advice. Trading carries a high risk of loss." },
    { k: ['drawdown', 'safety margin', 'margin limit'], a: "Your safety margin is a drawdown limit: the most your account may fall from its start. Touch it, and your run ends." },
    { k: ['leverage'], a: "Leverage lets you control a bigger position than your capital. It magnifies gains and losses alike, so size carefully." },
    { k: ['pip', 'pips'], a: "A pip is the smallest standard price move in a forex pair, usually the fourth decimal place, like 1.1050 to 1.1051." },
    { k: ['evaluation capital', 'evaluation account', 'virtual capital', 'simulated', 'demo'], a: "Evaluation capital is a simulated account that trades on live prices. It's how prop firms test traders before funding them." },
    { k: ['profit target', 'target'], a: "A profit target is the gain you must reach inside the trading window to clear a level." },
  ]

  let best: Intent | null = null
  let bestScore = 0
  for (const intent of intents) {
    let sc = 0
    for (const kw of intent.k) {
      if (kw.includes(' ')) { if (s.includes(' ' + kw)) sc += 2.5 }
      else if (kw.length <= 3) { if (s.includes(' ' + kw + ' ')) sc += 1 }
      else if (s.includes(' ' + kw)) sc += 1.2
    }
    if (sc > bestScore) { bestScore = sc; best = intent }
  }
  if (!best) return { ok: false, a: "I don't have that one yet. Try fees, eligibility, rounds or prizes, or message Finovate " + igText + '.' }
  return { ok: true, a: best.a }
}

export const ASK_CHIPS = [
  "What's the fee?",
  'Can I enter solo?',
  'What do winners get?',
  'What is Round 2?',
  'Who is eligible?',
  'Do I need parental consent?',
  'How do I get there?',
  "What's a drawdown?",
]

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}
