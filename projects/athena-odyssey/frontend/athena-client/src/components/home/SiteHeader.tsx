import { Link } from 'react-router-dom'
import HeaderControls from '../HeaderControls'
import { ArrowRight } from '../Icons'
import athenaMark from '../../assets/brand/athena-mark.webp'

const NAV = [
  ['Odyssey', '#odyssey'],
  ['The5ers', '#partner'],
  ['Format', '#format'],
  ['Schedule', '#schedule'],
  ['Prizes', '#rewards'],
  ['Details', '#details'],
  ['About', '#christ'],
  ['FAQ', '#faq'],
]

// Sticky, blurred top bar of the home page.
export default function SiteHeader({ onAsk }: { onAsk: () => void }) {
  return (
    <header className="sticky top-0 z-30 [background:var(--navBg)] backdrop-blur-[14px] border-b border-line-soft">
      <nav className="max-w-[1280px] mx-auto py-3.5 px-[clamp(20px,5vw,64px)] flex flex-wrap items-center justify-between gap-x-7 gap-y-3" aria-label="Primary">
        <a className="flex items-center gap-3 no-underline text-ink" href="#top" aria-label="Athena, back to top">
          <img className="w-[38px] h-[38px] block" src={athenaMark} alt="" width="38" height="38" />
          <span className="font-extrabold [font-stretch:125%] tracking-[0.14em] text-[15px] text-ink">ATHENA</span>
        </a>
        <div className="navlinks flex gap-6 text-sm whitespace-nowrap">
          {NAV.map(([label, href]) => (
            <a key={href} className="navl" href={href}>{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <HeaderControls onAsk={onAsk} />
          <Link className="cta gcu inline-flex items-center gap-2.5 min-h-11 px-5 no-underline font-bold text-sm tracking-[0.04em] rounded-full" to="/register">
            Register
            <ArrowRight />
          </Link>
        </div>
      </nav>
    </header>
  )
}
