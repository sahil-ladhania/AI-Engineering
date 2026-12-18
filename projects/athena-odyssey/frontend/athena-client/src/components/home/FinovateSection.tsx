import { igHandle } from '../../data/event'
import AthenaAvatar from '../athena/AthenaAvatar'
import finovateEmblem from '../../assets/brand/finovate-emblem.webp'

export default function FinovateSection({ rv, onAsk }: { rv: string; onAsk: (q?: string) => void }) {
  const ig = igHandle()
  const hasIg = !!ig
  const igUrl = `https://www.instagram.com/${ig}/`
  const igLabel = `@${ig}`
  return (
    <section className="relative" id="finovate" data-guide="finovate" aria-labelledby="fin-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(40px,_5vw,_72px)_clamp(20px,_5vw,_64px)_clamp(64px,_8vw,_112px)] grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_420px),_1fr))] gap-[48px_clamp(40px,_6vw,_96px)] items-center ${rv}`}>
    <div className="rc relative flex justify-center items-center min-h-[380px]">
    <svg className="spin absolute w-[min(100%,_420px)] h-auto opacity-[0.8]" aria-hidden="true" viewBox="0 0 400 400"><circle className="[stroke:var(--blue)]" cx="200" cy="200" r="194" fill="none" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="2 10" /><circle className="[stroke:var(--cu)]" cx="200" cy="200" r="176" fill="none" strokeOpacity="0.5" strokeWidth="1" /><path className="[fill:var(--cu)]" d="M200 6 L206 24 L194 24 Z" /></svg>
    <div className="absolute w-[300px] h-[300px] rounded-full [background:radial-gradient(circle,_rgba(56,_140,_255,_0.35),_transparent_70%)]" aria-hidden="true"></div>
    <img className="relative w-[min(70%,_280px)] h-auto block [filter:drop-shadow(0_20px_50px_rgba(2,_8,_24,_0.45))]" src={finovateEmblem} alt="Finovate emblem: Driving excellence in finance and economics, School of Business and Management" width="280" height="280" />
    </div>
    <div className="rc flex flex-col gap-[22px]">
    <p className="m-0 font-serif italic text-[20px] text-cu-text">Driving excellence in finance and economics</p>
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(34px,_4vw,_54px)] leading-[1.04] text-strong" id="fin-title">Finovate, <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">the club that built the arena.</span></h2>
    <p className="m-0 text-[17.5px] leading-[1.7] text-soft">Finovate is the student-led Finance and Economics Club of the School of Business and Management. It bridges academic theory and real-world finance by recreating the fast-paced, high-pressure environment of the professional financial sector, so students learn to think critically and lead with precision.</p>
    <ul className="m-0 p-0 list-none flex flex-col border-t border-line">
    <li className="flex gap-[16px] items-baseline p-[14px_0] border-b border-line"><span className="text-up-text" aria-hidden="true">▲</span><span className="text-[16px] text-ink"><strong>Immersive simulations</strong> <span className="text-muted">put students inside live markets.</span></span></li>
    <li className="flex gap-[16px] items-baseline p-[14px_0] border-b border-line"><span className="text-cu-text" aria-hidden="true">◆</span><span className="text-[16px] text-ink"><strong>Real-world projects</strong> <span className="text-muted">turn classroom theory into actionable insight.</span></span></li>
    <li className="flex gap-[16px] items-baseline p-[14px_0] border-b border-line"><span className="text-blue" aria-hidden="true">●</span><span className="text-[16px] text-ink"><strong>Strategic challenges</strong> <span className="text-muted">like Athena, the club's flagship.</span></span></li>
    </ul>
    <div className="flex flex-wrap gap-[10px] items-center">
    {hasIg && (<><a className="gsoft inline-flex items-center gap-[8px] min-h-[46px] p-[0_18px] rounded-full text-ink no-underline font-semibold text-[15px]" href={igUrl} target="_blank" rel="noopener"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>Follow {igLabel}<span className="sr">(opens Instagram in a new tab)</span></a></>)}
    {!hasIg && (<><span className="inline-flex items-center min-h-[46px] p-[0_18px] rounded-full border border-cu border-dashed text-cu-text text-[15px]">[Finovate Instagram handle]</span></>)}
    <button className="gsoft inline-flex items-center gap-[8px] min-h-[46px] p-[0_16px_0_6px] rounded-full text-ink [font:inherit] text-[15px] font-semibold cursor-pointer" type="button" onClick={() => onAsk('What is Finovate?')}><AthenaAvatar size={34} />Ask Athena about Finovate</button>
    </div>
    </div>
    </div>
    </section>
  )
}
