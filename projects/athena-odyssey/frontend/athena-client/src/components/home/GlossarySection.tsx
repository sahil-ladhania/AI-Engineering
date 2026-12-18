import { GLOSSARY } from '../../data/event'
import { Fragment } from 'react'
import AthenaAvatar from '../athena/AthenaAvatar'

export default function GlossarySection({ rv, onAsk }: { rv: string; onAsk: (q?: string) => void }) {
  return (
    <section className="bg-[transparent]" id="glossary" data-guide="glossary" aria-labelledby="gl-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[40px] ${rv}`}>
    <div className="rc flex flex-col gap-[18px] max-w-[760px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_56px)] leading-[1.04] text-strong" id="gl-title">Speak the language <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">before the first bell.</span></h2>
    <p className="m-0 text-[18px] leading-[1.65] text-soft">New to prop trading? These nine ideas decide how Athena is played. Ask Athena about any of them.</p>
    </div>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_320px),_1fr))] gap-[16px]">
    {GLOSSARY.map((g) => (<Fragment key={g.term}>
    <article className="card [background:var(--card)] border border-card-edge rounded-[22px] p-[26px] flex flex-col gap-[10px]">
    <span className="font-mono text-[11.5px] tracking-[0.2em]" style={{ color: g.color }}>{g.tag}</span>
    <h3 className="m-0 text-[21px] text-strong">{g.term}</h3>
    <p className="m-0 text-[15.5px] leading-[1.6] text-muted">{g.def}</p>
    <button className="gsoft mt-[auto] self-start inline-flex items-center gap-[8px] min-h-[40px] p-[0_14px_0_6px] rounded-full text-ink [font:inherit] text-[13.5px] cursor-pointer" type="button" onClick={() => onAsk(g.q)}><AthenaAvatar size={28} />Ask Athena</button>
    </article>
    </Fragment>))}
    </div>
    </div>
    </section>
  )
}
