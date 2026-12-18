import { useEffect, useRef, useState } from 'react'
import useTheme from '../../hooks/useTheme'
import { igHandle } from '../../data/event'
import fiversOnDark from '../../assets/brand/the5ers-on-dark.png'
import fiversOnLight from '../../assets/brand/the5ers-on-light.png'
import { Link } from 'react-router-dom'
import athenaMark from '../../assets/brand/athena-mark.webp'

const SHARE_MSG = 'Join me at Athena: The Trading Odyssey, a live prop-trading championship with The5ers. ₹700 solo or ₹1,000 duo. ₹50,000 cash for the top 2, and the top 15 go forward to The5ers for Round 2. '

export default function FinalSection({ rv }: { rv: string }) {
  const { isLight } = useTheme()
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const pageUrl = window.location.href
  const waUrl = 'https://wa.me/?text=' + encodeURIComponent(SHARE_MSG + pageUrl)
  const ig = igHandle()
  const hasIg = !!ig
  const igUrl = `https://www.instagram.com/${ig}/`
  const igLabel = `@${ig}`
  const copyLink = () => {
    navigator.clipboard?.writeText(pageUrl).then(() => {
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    }, () => {})
  }
  const copyLabel = copied ? 'Link copied' : 'Copy invite link'
  const copyStatus = copied ? 'Invite link copied to your clipboard' : ''
  return (
    <section className="relative [background:radial-gradient(ellipse_60%_90%_at_50%_100%,_var(--heroA)_0%,_var(--bg2)_50%,_var(--bg)_100%)] overflow-hidden" data-guide="final" aria-labelledby="final-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(80px,_10vw,_140px)_clamp(20px,_5vw,_64px)] flex flex-col items-center text-center gap-[26px] ${rv}`}>
    <div className="rc flex items-center gap-[22px]"><img className="w-[96px] h-[96px] block" src={athenaMark} alt="Athena — The Trading Odyssey" width="96" height="96" /><span className="font-serif italic text-[44px] text-cu-text" aria-hidden="true">×</span><img className="w-[130px] h-auto block" src={isLight ? fiversOnLight : fiversOnDark} alt="The5ers" width="130" height="69" /></div>
    <h2 className="rc m-0 font-extrabold [font-stretch:118%] text-[length:clamp(40px,_6vw,_86px)] leading-[0.98] tracking-[-0.01em] max-w-[960px] text-strong" id="final-title">The gate is open. <span className="acc block font-serif italic font-medium [font-stretch:100%] text-cu-text">Will you climb?</span></h2>
    <p className="rc m-0 text-[18px] leading-[1.6] text-soft max-w-[560px]">Register solo for ₹700, or as a duo for ₹1,000 (plus applicable taxes).</p>
    <Link className="cta gcu rc inline-flex items-center gap-[12px] min-h-[58px] p-[0_34px] bg-cu text-btn-ink no-underline font-bold text-[17px] rounded-full shadow-[0_14px_40px_-12px_var(--cu)]" to="/register">Register your team<svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></Link>
    <div className="rc flex flex-col items-center gap-[14px] mt-[18px]">
    <span className="font-mono text-[11.5px] tracking-[0.22em] text-muted">BRING YOUR TRADING PARTNER</span>
    <div className="flex flex-wrap justify-center gap-[10px]">
    <a className="gsoft inline-flex items-center gap-[10px] min-h-[48px] p-[0_20px] rounded-full text-ink no-underline font-semibold text-[15px]" href={waUrl} target="_blank" rel="noopener"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1.4-4.2A8 8 0 1 1 8.2 18.6z" /></svg>Share on WhatsApp<span className="sr">(opens in a new tab)</span></a>
    <button className="gsoft inline-flex items-center gap-[10px] min-h-[48px] p-[0_20px] rounded-full text-ink [font:inherit] font-semibold text-[15px] cursor-pointer" type="button" onClick={copyLink}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>{copyLabel}</button>
    {hasIg && (<><a className="gsoft inline-flex items-center gap-[10px] min-h-[48px] p-[0_20px] rounded-full text-ink no-underline font-semibold text-[15px]" href={igUrl} target="_blank" rel="noopener"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>Follow {igLabel}<span className="sr">(opens Instagram in a new tab)</span></a></>)}
    {!hasIg && (<><span className="inline-flex items-center gap-[10px] min-h-[48px] p-[0_20px] rounded-full border border-cu border-dashed text-cu-text text-[15px]"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>[Finovate Instagram handle]</span></>)}
    </div>
    <p className="sr" role="status">{copyStatus}</p>
    </div>
    </div>
    </section>
  )
}
