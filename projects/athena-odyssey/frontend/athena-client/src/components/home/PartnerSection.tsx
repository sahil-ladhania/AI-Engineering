import { PartnerCandles } from './CandleDecor'
import fiversTenYears from '../../assets/brand/the5ers-10-years.png'
import fiversOnDark from '../../assets/brand/the5ers-on-dark.png'
import athenaMark from '../../assets/brand/athena-mark.webp'

export default function PartnerSection({ rv, grow }: { rv: string; grow: boolean }) {
  return (
    <section className="five-zone relative bg-[#000000] text-[#FFFFFF] overflow-hidden" id="partner" data-guide="partner" aria-labelledby="partner-title">
    <PartnerCandles grow={grow} />
    <div className="absolute inset-0 [background:radial-gradient(ellipse_45%_55%_at_85%_15%,_rgba(221,_253,_108,_0.10),_transparent_70%),_radial-gradient(ellipse_40%_50%_at_8%_95%,_rgba(208,_138,_99,_0.10),_transparent_70%)]" aria-hidden="true"></div>
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(80px,_10vw,_136px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[52px] relative ${rv}`}>
    <div className="rc flex flex-wrap items-center gap-[22px_28px]">
    <img className="w-[88px] h-[88px] block" src={athenaMark} alt="Athena: The Trading Odyssey" width="88" height="88" />
    <span className="font-[300] text-[44px] leading-[1] text-[#DDFD6C]" aria-hidden="true">×</span>
    <img className="w-[180px] h-auto block" src={fiversOnDark} alt="The5ers" width="180" height="95" />
    <img className="w-[120px] h-auto block opacity-[0.92]" src={fiversTenYears} alt="The5ers 10 year anniversary" width="120" height="58" />
    <span className="ml-[auto] inline-flex items-center min-h-[38px] p-[0_16px] border border-[color:#FFFFFF] rounded-full text-[14px] tracking-[0.02em] text-[#FFFFFF]">Trading partner · Round 2 Partner</span>
    </div>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_440px),_1fr))] gap-[32px_80px] items-end">
    <h2 className="m-0 font-extrabold [font-stretch:108%] text-[length:clamp(38px,_4.8vw,_68px)] leading-[1] tracking-[-0.015em] text-[#FFFFFF]" id="partner-title">Built on the prop-firm model. <span className="block text-[#DDFD6C]">Backed by The5ers.</span></h2>
    <p className="m-0 text-[18px] leading-[1.65] text-[#D6D6D6]">The5ers is a proprietary trading firm founded in 2016 and registered in Israel and the UK. It funds traders from almost any country who prove themselves on an evaluation account, so skill is tested without risking personal money. Athena's Round 1 follows the same logic: a profit target, a drawdown limit and a clock.</p>
    </div>
    <div className="rc flex flex-wrap justify-between items-end gap-[24px_56px] p-[clamp(24px,_3vw,_40px)_0] border-t border-[color:rgba(255,_255,_255,_0.14)] border-b border-[color:rgba(255,_255,_255,_0.14)]">
    <div className="flex flex-col gap-[6px] flex-[0_1_auto] min-w-0">
    <span className="text-[15px] text-[#FFFFFF]">Round 2 funding pool, up to</span>
    <strong className="font-black [font-stretch:112%] text-[length:clamp(52px,_8.2vw,_122px)] leading-[0.9] tracking-[-0.035em] text-[#DDFD6C]">$1,000,000</strong>
    </div>
    <p className="m-0 flex-[1_1_300px] max-w-[460px] text-[16px] leading-[1.6] text-[#BDBDBD]">An aggregate, <strong className="text-[#FFFFFF]">simulated</strong> funding allocation that The5ers shares among the qualifying Teams as it decides. It is not cash, not a prize, and not guaranteed per Team. Any withdrawals follow The5ers' own terms.</p>
    </div>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_280px),_1fr))] gap-[16px]">
    <article className="card border border-[color:rgba(255,_255,_255,_0.12)] rounded-[22px] p-[30px] bg-[#0B0B0B] flex flex-col gap-[12px]">
    <span className="font-mono text-[11.5px] tracking-[0.2em] text-[#DDFD6C]">▲ THE PATH</span>
    <strong className="font-extrabold [font-stretch:112%] text-[40px] leading-[1] text-[#FFFFFF]">Top 15</strong>
    <p className="m-0 text-[15.5px] leading-[1.55] text-[#BDBDBD]">Teams from Round 1 who pass verification are put forward to The5ers for Round 2.</p>
    </article>
    <article className="card border border-[color:rgba(255,_255,_255,_0.12)] rounded-[22px] p-[30px] bg-[#0B0B0B] flex flex-col gap-[12px]">
    <span className="font-mono text-[11.5px] tracking-[0.2em] text-[#DDFD6C]">◆ THE RULES</span>
    <strong className="text-[22px] leading-[1.25] text-[#FFFFFF]">Evaluation-style, like a real prop challenge</strong>
    <p className="m-0 text-[15.5px] leading-[1.55] text-[#BDBDBD]">Profit targets to clear, a safety margin you cannot breach, fixed trading windows.</p>
    </article>
    <article className="card border border-[color:rgba(255,_255,_255,_0.12)] rounded-[22px] p-[30px] bg-[#0B0B0B] flex flex-col gap-[12px]">
    <span className="font-mono text-[11.5px] tracking-[0.2em] text-[#DDFD6C]">● THE ROAD AHEAD</span>
    <strong className="text-[22px] leading-[1.25] text-[#FFFFFF]">Where funded traders grow</strong>
    <p className="m-0 text-[15.5px] leading-[1.55] text-[#BDBDBD]">The5ers runs funding programs such as Bootcamp, High Stakes and Hyper Growth for traders worldwide.</p>
    </article>
    </div>
    <div className="rc flex flex-wrap items-center gap-[16px_28px]">
    <a className="inline-flex items-center gap-[10px] min-h-[50px] p-[0_24px] rounded-full bg-[#DDFD6C] text-[#000000] no-underline font-bold text-[15px]" href="https://the5ers.com" target="_blank" rel="noopener">Visit the5ers.com<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h7v7M13 3L4 12" /></svg><span className="sr">(opens in a new tab)</span></a>
    <p className="m-0 flex-[1_1_420px] text-[13.5px] leading-[1.55] text-[#9A9A9A]">Round 2 is run solely by The5ers under its own terms. It is not organised, sponsored or guaranteed by CHRIST (Deemed to be University).</p>
    </div>
    </div>
    </section>
  )
}
