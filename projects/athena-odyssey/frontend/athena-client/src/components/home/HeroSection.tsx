import heroWatermark from '../../assets/brand/hero-watermark.png'
import useTheme from '../../hooks/useTheme'
import { EVENT_CONFIG } from '../../data/event'
import { HeroCandles } from './CandleDecor'
import fiversOnDark from '../../assets/brand/the5ers-on-dark.png'
import fiversOnLight from '../../assets/brand/the5ers-on-light.png'
import { Link } from 'react-router-dom'
import athenaPoster from '../../assets/brand/athena-poster.webp'
import athenaHalo from '../../assets/brand/athena-halo.webp'

export interface Landing {
  // '' | 'descend' | 'landed': drives the beam, flash and shockwave (.lfx)
  phase: string
  drop: boolean
  quake: boolean
}

export default function HeroSection({ landing, onTour }: { landing: Landing; onTour: () => void }) {
  const { isLight } = useTheme()
  const { phase, drop, quake } = landing
  return (
    <>
      <section className="relative [background:var(--heroGlow),_radial-gradient(ellipse_70%_65%_at_74%_36%,_var(--heroA)_0%,_var(--heroB)_48%,_var(--bg)_82%)] overflow-hidden" id="top" data-guide="hero" aria-labelledby="hero-title">
      <HeroCandles />
      <img className="absolute -left-[70px] top-[120px] w-[400px] opacity-[0.06] pointer-events-none" src={heroWatermark} alt="" aria-hidden="true" />
      <div className={`max-w-[1280px] m-[0_auto] p-[clamp(36px,_6vw,_84px)_clamp(20px,_5vw,_64px)_clamp(48px,_6vw,_80px)] grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_460px),_1fr))] gap-[clamp(40px,_5vw,_72px)] items-center relative ${quake ? 'quake' : ''}`}>

      <div className="rv-in flex flex-col gap-[26px] min-w-0">
      <p className="rc m-0 inline-flex items-center gap-[10px] font-mono text-[12.5px] tracking-[0.18em] text-cu-text uppercase"><span className="live w-[8px] h-[8px] rounded-full bg-up shadow-[0_0_12px_var(--up)]" aria-hidden="true"></span>{EVENT_CONFIG.scope} prop-trading championship</p>
      <h1 className="rc m-0 flex flex-col gap-[6px]" id="hero-title">
      <span className="font-extrabold [font-stretch:112%] text-[length:clamp(56px,_7.6vw,_112px)] leading-[0.88] tracking-[-0.015em] text-strong">ATHENA</span>
      <span className="acc font-serif italic font-medium text-[length:clamp(32px,_4.3vw,_62px)] leading-[1.05] text-cu-text">The Trading Odyssey</span>
      </h1>
      <div className="rc flex items-center gap-[16px] flex-wrap">
      <span className="font-mono text-[11.5px] tracking-[0.2em] text-muted">IN PARTNERSHIP WITH</span>
      <a className="inline-flex items-center p-[10px_18px] rounded-[14px] border border-line bg-chip" href="#partner" aria-label="The5ers, our trading partner"><img className="h-[34px] w-auto block" src={isLight ? fiversOnLight : fiversOnDark} alt="" width="96" height="51" /></a>
      </div>
      <p className="rc m-0 max-w-[560px] text-[length:clamp(17px,_1.45vw,_19.5px)] leading-[1.6] text-soft">A live prop-trading championship for students. Round 1 runs on campus on simulated evaluation capital: hit each level's profit target inside a fixed window and never breach your safety margin. The top 15 teams go forward to The5ers for Round 2 and a share of a $1M simulated funding pool.</p>
      <div className="rc flex flex-wrap gap-[14px] items-center">
      <Link className="cta gcu inline-flex items-center gap-[12px] min-h-[56px] p-[0_30px] bg-cu text-btn-ink no-underline font-bold text-[16px] rounded-full shadow-[0_14px_40px_-12px_var(--cu)]" to="/register">Register your team<svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></Link>
      <button className="ghost gsoft inline-flex items-center gap-[10px] min-h-[56px] p-[0_24px] border border-line bg-[transparent] text-ink [font:inherit] font-medium text-[16px] rounded-full cursor-pointer [transition:border-color_0.2s]" type="button" onClick={onTour}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h3l2-6 4 12 2-6h5" /></svg>Take the tour with Athena</button>
      </div>
      <dl className="rc m-[6px_0_0] grid grid-cols-[repeat(auto-fit,_minmax(118px,_1fr))] border-t border-line max-w-[600px]">
      <div className="p-[16px_14px_0_0] border-r border-line-soft"><dt className="font-mono text-[11px] tracking-[0.16em] text-muted">ENTRY</dt><dd className="m-[6px_0_0] text-[22px] font-bold">₹700<span className="text-[13.5px] font-normal text-muted"> solo</span><span className="block mt-[2px] text-[13.5px] font-medium text-soft">₹1,000 duo</span></dd></div>
      <div className="p-[16px_14px_0] border-r border-line-soft"><dt className="font-mono text-[11px] tracking-[0.16em] text-muted">TEAM</dt><dd className="m-[6px_0_0] text-[22px] font-bold">1–2<span className="text-[13.5px] font-normal text-muted"> traders</span></dd></div>
      <div className="p-[16px_14px_0] border-r border-line-soft"><dt className="font-mono text-[11px] tracking-[0.16em] text-muted">ROUND 2 POOL</dt><dd className="m-[6px_0_0] text-[22px] font-bold"><span className="inline-block p-[1px_9px_2px] rounded-[8px] bg-[#000000] text-[#DDFD6C]">$1M</span><span className="text-[13.5px] font-normal text-muted"> simulated</span></dd></div>
      <div className="p-[16px_0_0_14px]"><dt className="font-mono text-[11px] tracking-[0.16em] text-muted">DATES</dt><dd className="m-[6px_0_0] text-[15px] font-semibold text-cu-text leading-[1.35]">[To be announced]</dd></div>
      </dl>
      </div>

      <div className="relative flex justify-center min-w-0 p-[20px_0]">
      <svg className="spin absolute w-[min(118%,_640px)] top-[50%] left-[50%] m-[max(-59%,_-320px)_0_0_max(-59%,_-320px)] opacity-[0.6] pointer-events-none" aria-hidden="true" viewBox="0 0 600 600"><circle className="[stroke:var(--cu)]" cx="300" cy="300" r="292" fill="none" strokeOpacity="0.45" strokeWidth="1" /><circle className="[stroke:var(--blue)]" cx="300" cy="300" r="280" fill="none" strokeOpacity="0.35" strokeWidth="6" strokeDasharray="1.2 13.4" /><circle className="[stroke:var(--up)]" cx="300" cy="300" r="262" fill="none" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="120 40 30 40" /></svg>
      <svg className="spin-r absolute w-[min(104%,_560px)] top-[50%] left-[50%] m-[max(-52%,_-280px)_0_0_max(-52%,_-280px)] opacity-[0.7] pointer-events-none" aria-hidden="true" viewBox="0 0 600 600"><circle className="[stroke:var(--ink)]" cx="300" cy="300" r="296" fill="none" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 8" /><path className="[fill:var(--cu)]" d="M300 4 L306 22 L294 22 Z" /></svg>
      <figure className="m-0 relative w-[min(100%,_460px)] aspect-[480_/_640] rounded-[230px_230px_28px_28px] overflow-hidden [background:radial-gradient(ellipse_80%_60%_at_50%_42%,_#1A3F78_0%,_#0D2550_45%,_#081631_100%)] border border-[color:rgba(208,_138,_99,_0.55)] shadow-[0_40px_120px_var(--shadow),_inset_0_0_0_8px_rgba(6,_14,_34,_0.35)]">
      <div className={`lfx ${phase}`} aria-hidden="true"><span className="beam"></span><span className="core"></span><span className="flash"></span><span className="dust"></span><span className="shock"></span><span className="shock s2"></span></div>
      <span className={`absolute inset-0 [transition:opacity_0.8s] ${drop ? 'drop' : ''}`}><img className="hspin absolute left-[18.75%] top-[11.51%] w-[62.5%] h-[46.875%]" src={athenaHalo} alt="" aria-hidden="true" />
      <img className="absolute inset-0 w-full h-full object-cover" src={athenaPoster} alt="Athena, the divine guardian: an owl warrior in pearl, copper and navy armour, with a spear, a shield and a turning halo" /></span>
      <div className="absolute left-0 right-0 bottom-0 h-[24%] [background:linear-gradient(to_top,_rgba(6,_14,_34,_0.9),_rgba(6,_14,_34,_0))]" aria-hidden="true"></div>
      <figcaption className="absolute left-0 right-0 bottom-[18px] text-center font-mono text-[11px] tracking-[0.2em] text-[#C4CFE0]">MEET ATHENA</figcaption>
      </figure>
      <div className="flo absolute left-0 top-[16%] inline-flex items-center gap-[8px] p-[9px_14px] rounded-full bg-chip border border-line shadow-[0_10px_30px_var(--shadow)] font-mono text-[12px] tracking-[0.1em] text-ink" aria-hidden="true"><span className="text-up-text">▲</span>DISCIPLINE</div>
      <div className="flo2 absolute right-0 top-[30%] inline-flex items-center gap-[8px] p-[9px_14px] rounded-full bg-chip border border-line shadow-[0_10px_30px_var(--shadow)] font-mono text-[12px] tracking-[0.1em] text-ink" aria-hidden="true"><span className="text-down">▼</span>FOMO</div>
      <div className="flo2 absolute left-[4%] bottom-[14%] inline-flex items-center gap-[8px] p-[9px_14px] rounded-full bg-chip border border-line shadow-[0_10px_30px_var(--shadow)] font-mono text-[12px] tracking-[0.1em] text-ink" aria-hidden="true"><span className="text-up-text">▲</span>RISK CONTROL</div>
      <div className="flo absolute right-[3%] bottom-[8%] inline-flex items-center gap-[8px] p-[9px_14px] rounded-full bg-chip border border-line shadow-[0_10px_30px_var(--shadow)] font-mono text-[12px] tracking-[0.1em] text-ink" aria-hidden="true"><span className="text-down">▼</span>OVERTRADING</div>
      </div>
      </div>
      </section>

      <div className="border-t border-line border-b border-line bg-bg3 overflow-hidden whitespace-nowrap" aria-hidden="true">
      <div className="mq inline-flex p-[15px_0] font-mono text-[13px] tracking-[0.16em] text-soft">
      <span className="pr-[40px]">ATHENA × THE5ERS <span className="text-cu-text">◆</span> DISCIPLINE <span className="text-up-text">▲</span> FOMO <span className="text-down">▼</span> RISK CONTROL <span className="text-up-text">▲</span> OVERTRADING <span className="text-down">▼</span> LIVE 24×7 FOREX <span className="text-cu-text">◆</span> PATIENCE <span className="text-up-text">▲</span> REVENGE TRADES <span className="text-down">▼</span> ₹700 SOLO · ₹1,000 DUO <span className="text-cu-text">◆</span> ₹50,000 CASH PRIZE <span className="text-up-text">▲</span> TOP 15 TO THE5ERS <span className="text-[#DDFD6C]">◆</span> $1M ROUND 2 POOL <span className="text-up-text">▲</span></span>
      <span className="pr-[40px]">ATHENA × THE5ERS <span className="text-cu-text">◆</span> DISCIPLINE <span className="text-up-text">▲</span> FOMO <span className="text-down">▼</span> RISK CONTROL <span className="text-up-text">▲</span> OVERTRADING <span className="text-down">▼</span> LIVE 24×7 FOREX <span className="text-cu-text">◆</span> PATIENCE <span className="text-up-text">▲</span> REVENGE TRADES <span className="text-down">▼</span> ₹700 SOLO · ₹1,000 DUO <span className="text-cu-text">◆</span> ₹50,000 CASH PRIZE <span className="text-up-text">▲</span> TOP 15 TO THE5ERS <span className="text-[#DDFD6C]">◆</span> $1M ROUND 2 POOL <span className="text-up-text">▲</span></span>
      </div>
      </div>
    </>
  )
}
