import { FAQS } from '../../data/event'
import { Fragment } from 'react'
import AthenaAvatar from '../athena/AthenaAvatar'

export default function FaqSection({ rv, onAsk }: { rv: string; onAsk: (q?: string) => void }) {
  return (
    <section className="bg-[transparent]" id="faq" data-guide="faq" aria-labelledby="faq-title">
    <div className={`max-w-[960px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[34px] ${rv}`}>
    <div className="rc flex flex-col gap-[18px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_56px)] leading-[1.04] text-strong" id="faq-title">Before you <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">enter.</span></h2>
    </div>
    <div className="rc flex flex-col border-t border-line">
    {FAQS.map((f) => (<Fragment key={f.q}><details className="border-b border-line"><summary className="flex justify-between items-center gap-[20px] p-[22px_0] min-h-[44px] text-[19px] font-semibold text-strong">{f.q}<svg className="plus flex-none text-cu-text [transition:transform_0.25s]" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M10 3v14M3 10h14" /></svg></summary><p className="m-[0_0_22px] text-[16px] leading-[1.65] text-muted max-w-[760px]">{f.a}</p></details></Fragment>))}
    </div>
    <div className="rc flex flex-wrap items-center gap-[14px_20px] p-[22px_24px] rounded-[22px] [background:var(--card)] border border-card-edge"><AthenaAvatar size={52} /><div className="flex flex-col gap-[4px] flex-[1_1_260px]"><strong className="text-[18px] text-strong">Still have a question?</strong><span className="text-[15px] text-muted">Athena knows the rules, fees, prizes, travel and trading terms.</span></div><button className="gcu min-h-[50px] p-[0_22px] rounded-full [font:inherit] font-bold text-[15px] cursor-pointer" type="button" onClick={() => onAsk()}>Ask Athena</button></div>
    </div>
    </section>
  )
}
