

export default function LearnSection({ rv }: { rv: string }) {
  return (
    <section className="bg-[transparent]" id="learn" data-guide="learn" aria-labelledby="learn-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_380px),_1fr))] gap-[44px_80px] ${rv}`}>
    <div className="rc flex flex-col gap-[18px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_56px)] leading-[1.04] text-strong" id="learn-title">Market-tested skill, <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">earned under pressure.</span></h2>
    <p className="m-0 text-[18px] leading-[1.65] text-soft">Whether or not you finish on top, you leave knowing how live markets behave when your decisions count.</p>
    </div>
    <ul className="rc m-0 p-0 list-none grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_260px),_1fr))] gap-[0_40px]">
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">Leveraged transactions</strong><span className="text-[15px] leading-[1.55] text-muted">How margin, leverage and position sizing actually behave.</span></li>
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">Risk &amp; money management</strong><span className="text-[15px] leading-[1.55] text-muted">Surviving drawdowns and protecting capital.</span></li>
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">Derivatives &amp; contracts</strong><span className="text-[15px] leading-[1.55] text-muted">The instruments behind modern trading.</span></li>
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">Trading psychology</strong><span className="text-[15px] leading-[1.55] text-muted">Decisions under genuine, high-stakes pressure.</span></li>
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">International settlements</strong><span className="text-[15px] leading-[1.55] text-muted">How cross-border trades clear and settle.</span></li>
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">Macro awareness</strong><span className="text-[15px] leading-[1.55] text-muted">How markets move around global events and news.</span></li>
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">Real-time execution</strong><span className="text-[15px] leading-[1.55] text-muted">Reading and reacting to a live 24×7 market.</span></li>
    <li className="p-[18px_0] border-t border-line flex flex-col gap-[6px]"><strong className="text-[17px] text-strong">Career readiness</strong><span className="text-[15px] leading-[1.55] text-muted">A direct feel for roles in trading and investment banking.</span></li>
    </ul>
    </div>
    </section>
  )
}
