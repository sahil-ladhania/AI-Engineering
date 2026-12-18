

export default function ScheduleSection({ rv, grow }: { rv: string; grow: boolean }) {
  return (
    <section className="bg-[transparent]" id="schedule" data-guide="schedule" aria-labelledby="schedule-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[44px] ${rv}`}>
    <div className="rc flex flex-wrap justify-between items-end gap-[20px]">
    <div className="flex flex-col gap-[18px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_60px)] leading-[1.02] text-strong" id="schedule-title">Three days. <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">Two trading windows.</span></h2>
    </div>
    <p className="m-0 p-[10px_16px] border border-cu border-dashed rounded-full font-mono text-[13px] text-cu-text">[Event dates to be announced] · All times IST</p>
    </div>
    <div className="rc relative h-[4px] rounded-[2px] bg-line overflow-hidden" aria-hidden="true"><div className={`absolute inset-0 [background:linear-gradient(90deg,_var(--cu),_var(--up))] ${grow ? 'grow' : ''}`}></div></div>
    <ol className="rc m-0 p-0 list-none grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_320px),_1fr))] gap-[18px]">
    <li className="card border border-card-edge rounded-[22px] p-[30px] flex flex-col gap-[16px] [background:var(--card)]">
    <div className="flex justify-between items-baseline"><span className="font-serif text-[46px] leading-[1] text-strong">Day 1</span><span className="font-mono text-[12px] tracking-[0.12em] text-cu-text">FROM 10:00</span></div>
    <h3 className="m-0 text-[20px] text-strong">Onboarding &amp; launch</h3>
    <ul className="m-0 p-[0_0_0_18px] flex flex-col gap-[9px] text-[15.5px] leading-[1.55] text-soft">
    <li>Inauguration and industry guest talk</li>
    <li>Hands-on training and skill-development session led by trading professionals</li>
    <li>Refreshment break</li>
    <li>Dashboards and credentials allocated. <strong className="text-up-text">Live trading begins.</strong></li>
    </ul>
    </li>
    <li className="card border border-card-edge rounded-[22px] p-[30px] flex flex-col gap-[16px] [background:var(--card)]">
    <div className="flex justify-between items-baseline"><span className="font-serif text-[46px] leading-[1] text-strong">Day 2</span><span className="font-mono text-[12px] tracking-[0.12em] text-cu-text">REPORT 09:00</span></div>
    <h3 className="m-0 text-[20px] text-strong">The cut &amp; continuation</h3>
    <ul className="m-0 p-[0_0_0_18px] flex flex-col gap-[9px] text-[15.5px] leading-[1.55] text-soft">
    <li>The first trading window closes at <strong className="text-ink">15:00</strong></li>
    <li>Anyone who misses the Level 1 target or exhausts their safety margin is <strong className="text-down">eliminated</strong></li>
    <li>The next window opens at <strong className="text-ink">16:00</strong> for those who advance</li>
    </ul>
    </li>
    <li className="card border border-cu rounded-[22px] p-[30px] flex flex-col gap-[16px] [background:var(--card)]">
    <div className="flex justify-between items-baseline"><span className="font-serif text-[46px] leading-[1] text-strong">Day 3</span><span className="font-mono text-[12px] tracking-[0.12em] text-cu-text">REPORT 09:00</span></div>
    <h3 className="m-0 text-[20px] text-strong">Finals &amp; valedictory</h3>
    <ul className="m-0 p-[0_0_0_18px] flex flex-col gap-[9px] text-[15.5px] leading-[1.55] text-soft">
    <li>Qualified participants report for the final window</li>
    <li>The final window closes at <strong className="text-ink">13:00</strong>; standings lock on cumulative profit %</li>
    <li>Valedictory and prize ceremony</li>
    </ul>
    </li>
    </ol>
    </div>
    </section>
  )
}
