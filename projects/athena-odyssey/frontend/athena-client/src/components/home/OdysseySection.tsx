import odysseyWatermark from '../../assets/brand/odyssey-watermark.png'

export default function OdysseySection({ rv }: { rv: string }) {
  return (
    <section className="relative bg-[transparent]" id="odyssey" data-guide="odyssey" aria-labelledby="odyssey-title">
    <img className="absolute -right-[40px] top-[60px] w-[320px] opacity-[0.06] pointer-events-none" src={odysseyWatermark} alt="" aria-hidden="true" />
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[56px] relative ${rv}`}>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_420px),_1fr))] gap-[28px_72px] items-end">
    <div className="flex flex-col gap-[18px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_60px)] leading-[1.02] tracking-[-0.01em] text-strong" id="odyssey-title">You won't study trading here. <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">You'll trade.</span></h2>
    </div>
    <p className="m-0 text-[18px] leading-[1.65] text-soft max-w-[560px]">Over a multi-day, on-campus format, teams take live positions in the international forex market using simulated evaluation capital, the same model a professional prop-firm evaluation runs on. Real market pressure. No money of your own on the line.</p>
    </div>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_300px),_1fr))] gap-[18px]">
    <article className="card [background:var(--card)] border border-card-edge rounded-[22px] p-[34px_30px_36px] flex flex-col gap-[14px]">
    <div className="flex justify-between items-center"><span className="font-serif text-[44px] leading-[1] text-cu-text" aria-hidden="true">I</span><svg aria-hidden="true" width="64" height="24" viewBox="0 0 64 24"><path className="[stroke:var(--up)]" d="M2 18 L12 14 L20 16 L30 9 L40 12 L50 5 L62 3" fill="none" strokeWidth="2" strokeLinejoin="round" /></svg></div>
    <h3 className="m-0 text-[22px] font-bold text-strong">Real market, no real money</h3>
    <p className="m-0 text-[16px] leading-[1.6] text-muted">Every position runs on live market data through a simulated evaluation account. No participant risks a rupee of their own.</p>
    </article>
    <article className="card [background:var(--card)] border border-card-edge rounded-[22px] p-[34px_30px_36px] flex flex-col gap-[14px]">
    <div className="flex justify-between items-center"><span className="font-serif text-[44px] leading-[1] text-cu-text" aria-hidden="true">II</span><svg aria-hidden="true" width="64" height="24" viewBox="0 0 64 24"><path className="[stroke:var(--cu)]" d="M2 6 H62" strokeDasharray="4 3" strokeWidth="1.5" /><path className="[stroke:var(--up)]" d="M2 20 L14 16 L24 18 L36 11 L48 8 L60 5" fill="none" strokeWidth="2" /></svg></div>
    <h3 className="m-0 text-[22px] font-bold text-strong">Advancement is earned</h3>
    <p className="m-0 text-[16px] leading-[1.6] text-muted">Each level sets a profit target to reach inside a fixed trading window. Breach your safety-margin (drawdown) limit and your run ends.</p>
    </article>
    <article className="card [background:var(--card)] border border-card-edge rounded-[22px] p-[34px_30px_36px] flex flex-col gap-[14px]">
    <div className="flex justify-between items-center"><span className="font-serif text-[44px] leading-[1] text-cu-text" aria-hidden="true">III</span><svg aria-hidden="true" width="64" height="24" viewBox="0 0 64 24"><rect className="[fill:var(--up)]" x="6" y="8" width="6" height="10" rx="1" /><rect className="[fill:var(--up)]" x="18" y="5" width="6" height="9" rx="1" /><rect className="[fill:var(--down)]" x="30" y="9" width="6" height="7" rx="1" /><rect className="[fill:var(--up)]" x="42" y="3" width="6" height="11" rx="1" /><rect className="[fill:var(--up)]" x="54" y="1" width="6" height="9" rx="1" /></svg></div>
    <h3 className="m-0 text-[22px] font-bold text-strong">Discipline is the scoreboard</h3>
    <p className="m-0 text-[16px] leading-[1.6] text-muted">The champion is the team with the highest cumulative profit percentage across the levels cleared. Skill and control, not one lucky spike.</p>
    </article>
    </div>
    <dl className="rc m-0 grid grid-cols-[repeat(auto-fit,_minmax(200px,_1fr))] gap-[24px_40px]">
    <div className="flex [flex-direction:column-reverse] gap-[6px] pl-[18px] border-l-[2px] border-up"><dt className="text-[15px] text-muted">competing teams projected</dt><dd className="m-0 font-extrabold [font-stretch:115%] text-[50px] leading-[1] text-strong [text-shadow:var(--numGlow)]">~500</dd></div>
    <div className="flex [flex-direction:column-reverse] gap-[6px] pl-[18px] border-l-[2px] border-cu"><dt className="text-[15px] text-muted">educational institutions</dt><dd className="m-0 font-extrabold [font-stretch:115%] text-[50px] leading-[1] text-strong [text-shadow:var(--numGlow)]">8+</dd></div>
    <div className="flex [flex-direction:column-reverse] gap-[6px] pl-[18px] border-l-[2px] border-blue"><dt className="text-[15px] text-muted">international forex market</dt><dd className="m-0 font-extrabold [font-stretch:115%] text-[50px] leading-[1] text-strong [text-shadow:var(--numGlow)]">24×7</dd></div>
    <div className="flex [flex-direction:column-reverse] gap-[6px] pl-[18px] border-l-[2px] border-down"><dt className="text-[15px] text-muted">of your own money at risk</dt><dd className="m-0 font-extrabold [font-stretch:115%] text-[50px] leading-[1] text-strong [text-shadow:var(--numGlow)]">₹0</dd></div>
    </dl>
    </div>
    </section>
  )
}
