import fiversOnDark from '../../assets/brand/the5ers-on-dark.png'

export default function RewardsSection({ rv }: { rv: string }) {
  return (
    <section className="relative" id="rewards" data-guide="rewards" aria-labelledby="rewards-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[40px] relative ${rv}`}>
    <div className="rc flex flex-col gap-[18px] max-w-[760px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_60px)] leading-[1.02] text-strong" id="rewards-title">Real skills. <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">Real rewards.</span></h2>
    </div>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_460px),_1fr))] gap-[18px]">
    <article className="border border-cu rounded-[28px] p-[clamp(28px,_4vw,_48px)] flex flex-col gap-[16px] [background:var(--card)] shadow-[0_40px_100px_-40px_var(--shadow)]" aria-labelledby="tier-cash">
    <span className="font-mono text-[12px] tracking-[0.2em] text-cu-text">ROUND 1 · CASH PRIZE</span>
    <h3 className="m-0 font-extrabold [font-stretch:115%] text-[length:clamp(48px,_6vw,_84px)] leading-[0.95] text-strong" id="tier-cash">₹50,000</h3>
    <p className="m-0 text-[17px] leading-[1.6] text-soft">Shared by the <strong className="text-strong">top 2 teams</strong>, paid by the University in INR after verification.</p>
    <dl className="m-[6px_0_0] grid grid-cols-[1fr_1fr] border-t border-line">
    <div className="p-[14px_14px_0_0] border-r border-line-soft"><dt className="font-mono text-[11px] tracking-[0.16em] text-muted">1ST PLACE</dt><dd className="m-[6px_0_0] text-[16px] font-semibold text-cu-text">[₹ to be announced]</dd></div>
    <div className="p-[14px_0_0_14px]"><dt className="font-mono text-[11px] tracking-[0.16em] text-muted">2ND PLACE</dt><dd className="m-[6px_0_0] text-[16px] font-semibold text-cu-text">[₹ to be announced]</dd></div>
    </dl>
    <p className="m-0 text-[14px] leading-[1.55] text-muted">Every member of a winning team must be present on campus at the finale to collect it. Tax is deducted as applicable.</p>
    </article>
    <article className="five-zone rounded-[28px] p-[clamp(28px,_4vw,_48px)] flex flex-col gap-[16px] bg-[#000000] text-[#FFFFFF] shadow-[0_40px_100px_-40px_var(--shadow)]" aria-labelledby="tier-r2">
    <div className="flex items-center justify-between gap-[12px]"><span className="font-mono text-[12px] tracking-[0.2em] text-[#DDFD6C]">ROUND 2 · THE5ERS</span><img className="h-[28px] w-auto block" src={fiversOnDark} alt="The5ers" width="80" height="42" /></div>
    <h3 className="m-0 font-extrabold [font-stretch:115%] text-[length:clamp(48px,_6vw,_84px)] leading-[0.95] text-[#DDFD6C]" id="tier-r2">Top 15</h3>
    <p className="m-0 text-[17px] leading-[1.6] text-[#D6D6D6]">teams go forward to The5ers, with a share of a <strong className="text-[#FFFFFF]">$1,000,000 simulated funding pool</strong> as The5ers decides.</p>
    <p className="m-[auto_0_0] pt-[14px] border-t border-[color:rgba(255,_255,_255,_0.14)] text-[14px] leading-[1.55] text-[#9A9A9A]">Not cash · not guaranteed per team · The5ers' terms apply</p>
    </article>
    </div>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_340px),_1fr))] gap-[18px]">
    <article className="card border border-card-edge rounded-[22px] p-[30px] flex flex-col gap-[12px] [background:var(--card)]">
    <span className="font-mono text-[12px] tracking-[0.2em] text-muted">ALL FINALISTS</span>
    <h3 className="m-0 text-[22px] text-strong">Recognition &amp; certificates</h3>
    <p className="m-0 text-[16px] leading-[1.6] text-muted">And standing as a screened, market-tested trader.</p>
    </article>
    <article className="card border border-card-edge rounded-[22px] p-[30px] flex flex-col gap-[12px] [background:var(--card)]">
    <span className="font-mono text-[12px] tracking-[0.2em] text-muted">EVERY PARTICIPANT</span>
    <h3 className="m-0 text-[22px] text-strong">Hands-on live-market experience</h3>
    <p className="m-0 text-[16px] leading-[1.6] text-muted">On simulated capital, with no money of your own at risk.</p>
    </article>
    </div>
    <details className="rc border border-card-edge rounded-[18px] p-[0_22px] [background:var(--card)]"><summary className="flex justify-between items-center gap-[16px] min-h-[56px] text-[16px] font-semibold text-strong">What does “funded” mean here?<svg className="plus flex-none text-cu-text [transition:transform_0.25s]" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M10 3v14M3 10h14" /></svg></summary><p className="m-[0_0_18px] text-[15px] leading-[1.65] text-muted">Any funded amount, allocation or account in Round 2 is a simulated trading amount provided by The5ers. It is not cash, a deposit or a loan, and the University does not hold, pay or guarantee it. Qualifying participants may trade it and may generate profits, but whether those can be withdrawn, and how, is decided only by The5ers' own terms. Nothing here is investment advice.</p></details>
    </div>
    </section>
  )
}
