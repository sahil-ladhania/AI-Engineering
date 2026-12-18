import { Link } from 'react-router-dom'
import useTheme from '../../hooks/useTheme'
import { igHandle } from '../../data/event'
import athenaMark from '../../assets/brand/athena-mark.webp'
import finovateEmblem from '../../assets/brand/finovate-emblem.webp'
import fiversOnDark from '../../assets/brand/the5ers-on-dark.png'
import fiversOnLight from '../../assets/brand/the5ers-on-light.png'

export default function HomeFooter() {
  const { isLight } = useTheme()
  const ig = igHandle()
  const hasIg = !!ig
  const igUrl = `https://www.instagram.com/${ig}/`
  const igLabel = `@${ig}`
  return (
    <footer className="bg-bg3 border-t border-line-soft">
    <div className="max-w-[1280px] m-[0_auto] p-[52px_clamp(20px,_5vw,_64px)_36px] grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_240px),_1fr))] gap-[34px]">
    <div className="flex flex-col gap-[14px]">
    <div className="flex items-center gap-[12px]"><img className="w-[44px] h-[44px]" src={athenaMark} alt="" width="44" height="44" /><img className="w-[44px] h-[44px]" src={finovateEmblem} alt="" width="44" height="44" /><img className="h-[26px] w-auto" src={isLight ? fiversOnLight : fiversOnDark} alt="" width="70" height="37" /></div>
    <p className="m-0 text-[14px] leading-[1.6] text-muted">Athena: The Trading Odyssey, with The5ers as trading partner and Round 2 Partner. Round 1 is an event by Finovate, the Finance and Economics Club, School of Business and Management, CHRIST (Deemed to be University), Bangalore Yeshwanthpur Campus.</p>
    </div>
    <div className="flex flex-col gap-[10px] text-[14px]">
    <span className="font-mono text-[11px] tracking-[0.2em] text-muted">CONTACT</span>
    {hasIg && (<><a className="inline-flex items-center gap-[8px] min-h-[32px] font-semibold" href={igUrl} target="_blank" rel="noopener"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>{igLabel}<span className="sr">(opens Instagram in a new tab)</span></a></>)}
    {!hasIg && (<><span className="inline-flex items-center gap-[8px] text-cu-text"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>[Finovate Instagram handle]</span></>)}
    <span className="text-cu-text">[Name &amp; Role]</span>
    <span className="text-cu-text">[email@finovate.in]</span>
    <span className="text-cu-text">[+91 XXXXX XXXXX]</span>
    </div>
    <div className="flex flex-col gap-[10px] text-[14px]">
    <span className="font-mono text-[11px] tracking-[0.2em] text-muted">EXPLORE</span>
    <a className="navl" href="#partner">The5ers</a><a className="navl" href="#format">Format</a><a className="navl" href="#rewards">Prizes</a><a className="navl" href="#faq">FAQ</a><Link className="navl" to="/register">Register</Link>
    </div>
    </div>
    <p className="max-w-[1280px] m-[0_auto] p-[18px_clamp(20px,_5vw,_64px)_34px] text-[12.5px] leading-[1.6] text-muted border-t border-line-soft">Trading in Athena Round 1 takes place on demo / simulated evaluation capital for educational purposes. Trading foreign exchange and leveraged products carries a high risk of loss, and simulated results do not reflect real trading. Nothing on this site is investment advice. Athena is a contest of skill, not betting. Round 2 and any funded account are provided solely by The5ers under its own terms; CHRIST (Deemed to be University) does not organise, sponsor or guarantee them.</p>
    </footer>
  )
}
