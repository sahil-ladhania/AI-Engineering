import { EVENT_CONFIG } from '../../data/event'
import { Link } from 'react-router-dom'

export default function DetailsSection({ rv }: { rv: string }) {
  return (
    <section className="bg-[transparent]" id="details" data-guide="details" aria-labelledby="details-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_380px),_1fr))] gap-[44px_80px] items-start ${rv}`}>
    <div className="rc flex flex-col gap-[18px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_56px)] leading-[1.04] text-strong" id="details-title">The event <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">in ten lines.</span></h2>
    <p className="m-0 text-[18px] leading-[1.65] text-soft">Everything you need before you register.</p>
    <Link className="cta gcu self-start mt-[10px] inline-flex items-center gap-[12px] min-h-[52px] p-[0_26px] bg-cu text-btn-ink no-underline font-bold text-[15px] rounded-full" to="/register">Start registration<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></Link>
    </div>
    <dl className="rc m-0 flex flex-col text-[16px]">
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">CONCEPT</dt><dd className="m-0 leading-[1.5]">Athena — The Trading Odyssey, a live prop-trading championship</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">FORMAT</dt><dd className="m-0 leading-[1.5]">{EVENT_CONFIG.scope} · multi-college · offline, on campus</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">ORGANISED BY</dt><dd className="m-0 leading-[1.5]">Finovate — the Finance and Economics Club, Christ University</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">TRADING PARTNER</dt><dd className="m-0 leading-[1.5]">The5ers (Round 2 Partner)</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">DISCIPLINE</dt><dd className="m-0 leading-[1.5]">Live 24×7 international forex, on demo / simulated evaluation capital</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">WHO CAN ENTER</dt><dd className="m-0 leading-[1.5]">18+, enrolled at (or formally associated with) a recognised institution · institution email + photo ID · solo or duo</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">ENTRY FEE</dt><dd className="m-0 leading-[1.5]">₹700 solo · ₹1,000 duo, plus applicable taxes</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">PARTICIPATION</dt><dd className="m-0 leading-[1.5]">~500 competing teams (projected) · ₹50,000 cash prize to the top 2</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">STRUCTURE</dt><dd className="m-0 leading-[1.5]">Round 1 on campus (two levels) → top 15 to Round 2 with The5ers</dd></div>
    <div className="grid grid-cols-[minmax(120px,_0.42fr)_1fr] gap-[20px] p-[15px_0] border-t border-line border-b border-line"><dt className="font-mono text-[12px] tracking-[0.16em] text-muted pt-[3px]">VENUE · DATES</dt><dd className="m-0 leading-[1.5]">Christ University, Bangalore Yeshwanthpur Campus · <span className="text-cu-text">[dates to be announced]</span></dd></div>
    </dl>
    </div>
    </section>
  )
}
