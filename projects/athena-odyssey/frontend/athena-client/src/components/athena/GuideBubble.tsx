import { Link } from 'react-router-dom'
import SpokenWords from './SpokenWords'
import type { GuideLine } from '../../types/athena'

interface GuideBubbleProps {
  line: GuideLine
  slot: number
  onReplay: () => void
  onAsk: () => void
  onHide: () => void
  next?: { label: string; onClick: () => void } | null
  showRegister?: boolean
}

const pill = 'min-h-[34px] px-3 rounded-full cursor-pointer [font:inherit]'

// Athena's speech bubble. Keyed by slot so each new line replays its entrance.
export default function GuideBubble({ line, slot, onReplay, onAsk, onHide, next, showRegister }: GuideBubbleProps) {
  return (
    <div key={slot} className="bin gbub relative z-[1] px-[18px] pt-3.5 pb-3 rounded-[22px] text-base leading-normal">
      <div className="flex items-center gap-2 mb-1.5 font-mono text-[10.5px] tracking-[0.2em] opacity-75">
        <span className="live w-1.5 h-1.5 rounded-full bg-[#2FD08A]" aria-hidden="true" />
        ATHENA · {line.label}
      </div>
      <p aria-hidden="true" className="m-0 font-medium"><SpokenWords words={line.words} /></p>
      <div className="flex flex-wrap gap-1.5 mt-2.5 justify-end text-[13px]">
        <button className={`gsoft ${pill} border border-current bg-transparent text-inherit opacity-80`} type="button" onClick={onReplay} aria-label="Replay what Athena said">Replay</button>
        {next && (
          <button className={`gcu ${pill} px-3.5 font-bold`} type="button" onClick={next.onClick}>{next.label} →</button>
        )}
        {showRegister && (
          <Link className={`gcu ${pill} inline-flex items-center px-3.5 font-bold no-underline`} to="/register">Register →</Link>
        )}
        <button className={`gsoft ${pill} text-inherit font-semibold`} type="button" onClick={onAsk}>Ask</button>
        <button className={`${pill} border-0 bg-transparent text-inherit opacity-70`} type="button" onClick={onHide} aria-label="Hide Athena">Hide</button>
      </div>
    </div>
  )
}
