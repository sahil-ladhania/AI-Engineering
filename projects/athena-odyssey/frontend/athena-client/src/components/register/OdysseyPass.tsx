import athenaMark from '../../assets/brand/athena-mark.webp'
import fiversOnDark from '../../assets/brand/the5ers-on-dark.png'
import type { passPreview } from '../../lib/registration'

const label = 'font-mono text-[10.5px] tracking-[0.2em] text-[#A9B6CC]'

// Left column: the page intro and a live preview of the team's pass (always on the dark card).
export default function OdysseyPass({ pv }: { pv: ReturnType<typeof passPreview> }) {
  return (
    <aside className="flex-[1_1_300px] min-w-0 max-w-[380px] flex flex-col gap-[26px]" aria-label="Your Odyssey Pass">
      <div className="flex flex-col gap-3.5">
        <p className="m-0 inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.2em] text-cu-text">
          <span className="live w-2 h-2 rounded-full bg-up" aria-hidden="true" />
          REGISTRATION · ₹700 SOLO · ₹1,000 DUO
        </p>
        <h1 className="m-0 font-extrabold [font-stretch:118%] text-[length:clamp(40px,4.4vw,60px)] leading-[0.98] text-strong">
          Enter the <span className="acc block font-serif italic font-medium [font-stretch:100%] text-cu-text">Odyssey.</span>
        </h1>
        <p className="m-0 text-[17px] leading-[1.6] text-soft">Four short steps: solo or duo, each trader's details, the declarations every trader signs, and a final check.</p>
      </div>

      <div className="relative rounded-[26px] overflow-hidden border border-[rgba(208,138,99,0.6)] [background:linear-gradient(150deg,#1B2D52_0%,#0C1D3F_50%,#241C26_100%)] text-[#EAF0F8] shadow-[0_30px_90px_var(--shadow)]">
        <svg className="spin absolute -right-[60px] -top-[60px] w-[220px] h-[220px] opacity-35" aria-hidden="true" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="96" fill="none" stroke="#D08A63" strokeWidth="1" />
          <circle cx="100" cy="100" r="88" fill="none" stroke="#7AB6FF" strokeWidth="4" strokeDasharray="1 7" />
        </svg>
        <div className="relative px-6 pt-6 pb-[22px] flex flex-col gap-[18px]">
          <div className="flex items-center justify-between gap-2.5">
            <span className="flex items-center gap-2.5">
              <img className="w-[34px] h-[34px]" src={athenaMark} alt="" width="34" height="34" />
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#C4CFE0]">ODYSSEY PASS</span>
            </span>
            <img className="h-5 w-auto" src={fiversOnDark} alt="The5ers" width="56" height="30" />
          </div>
          <div className="flex flex-col gap-1">
            <span className={label}>TEAM</span>
            <span className="font-serif text-[30px] leading-[1.1] wrap-anywhere" style={{ color: pv.teamColor }}>{pv.team}</span>
          </div>
          <dl className="m-0 grid grid-cols-2 gap-x-[18px] gap-y-3.5 text-sm">
            <div className="col-span-full"><dt className={label}>INSTITUTION</dt><dd className="mt-1 mx-0 mb-0 wrap-anywhere">{pv.inst}</dd></div>
            <div><dt className={label}>TRADER I</dt><dd className="mt-1 mx-0 mb-0 wrap-anywhere">{pv.lead}</dd></div>
            <div><dt className={label}>TRADER II</dt><dd className="mt-1 mx-0 mb-0 wrap-anywhere">{pv.mate}</dd></div>
          </dl>
          <div className="flex justify-between items-center gap-3 pt-3.5 border-t border-dashed border-[rgba(201,216,240,0.28)] font-mono text-[11.5px] tracking-[0.12em] text-[#C4CFE0]">
            <span><span className="text-[#2FD08A]">▲</span> L1 → L2</span>
            <span className="text-[#E9A882]">{pv.status}</span>
          </div>
        </div>
      </div>

      <ul className="m-0 p-0 list-none flex flex-col gap-3 text-[15px] leading-normal text-soft">
        <li className="flex gap-3"><span className="text-up-text" aria-hidden="true">▲</span>Top 2 teams share ₹50,000 · top 15 go on to The5ers for Round 2</li>
        <li className="flex gap-3"><span className="text-cu-text" aria-hidden="true">◆</span>18+ · institution email and photo ID · solo or duo</li>
        <li className="flex gap-3"><span className="text-cu-text" aria-hidden="true">◆</span>Round 1 runs on simulated capital, so no money of your own is at risk</li>
        <li className="flex gap-3"><span className="text-cu-text" aria-hidden="true">◆</span><span>Christ University, Yeshwanthpur · <span className="text-cu-text">[dates to be announced]</span></span></li>
      </ul>
    </aside>
  )
}
