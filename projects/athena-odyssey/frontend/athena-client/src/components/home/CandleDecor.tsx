import type { CSSProperties } from 'react'
import { HERO_CANDLES, PARTNER_CANDLES, PARTNER_TREND } from '../../data/decor'

// Faint candlestick strip along the bottom of the hero.
export function HeroCandles() {
  return (
    <svg className="absolute left-0 right-0 bottom-[70px] w-full h-[200px] opacity-[0.28] pointer-events-none" aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none">
      {HERO_CANDLES.map(([x, wt, wb, bt, bh, up]) => {
        const c = up ? 'var(--up)' : 'var(--down)'
        const o = up ? 0.55 : 0.5
        return (
          <g key={x}>
            <line x1={x} y1={wt} x2={x} y2={wb} style={{ stroke: c, strokeOpacity: o }} strokeWidth="1" />
            <rect x={(x - 7.85).toFixed(2)} y={bt} width="15.7" height={bh} rx="1" style={{ fill: c, fillOpacity: o }} />
          </g>
        )
      })}
    </svg>
  )
}

// The5ers zone: lime candles that grow in (class "cg" on reveal), a trend line and a live last candle.
export function PartnerCandles({ grow }: { grow: boolean }) {
  const last = PARTNER_CANDLES.length - 1
  return (
    <svg
      className={`absolute left-0 right-0 bottom-0 w-full h-[70%] opacity-[0.55] pointer-events-none [mask-image:linear-gradient(to_top,_#000_30%,_transparent_100%)] ${grow ? 'cg' : ''}`}
      aria-hidden="true"
      viewBox="0 0 1200 300"
      preserveAspectRatio="xMidYMax slice"
      style={{ '--up': '#DDFD6C', '--down': '#6B6B6B' } as CSSProperties}
    >
      {[60, 120, 180, 240].map((y) => (
        <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#C9D8F0" strokeOpacity="0.07" />
      ))}
      {PARTNER_CANDLES.map(([x, wt, wb, bt, bh, up], i) => {
        const c = up ? 'var(--up)' : 'var(--down)'
        const live = i === last ? ' live' : ''
        const delay = { animationDelay: `${i * 38}ms` }
        return (
          <g key={x}>
            <line className={`k${live}`} x1={x} y1={wt} x2={x} y2={wb} style={{ stroke: c, ...delay }} strokeWidth="1.5" />
            <rect className={`c${live}`} x={(x - 6.2).toFixed(2)} y={bt} width="12.4" height={bh} rx="1.5" style={{ fill: c, ...delay }} />
          </g>
        )
      })}
      <path className="ma" d={PARTNER_TREND} fill="none" stroke="#E9A882" strokeWidth="2" strokeOpacity="0.9" strokeLinejoin="round" pathLength={1} />
    </svg>
  )
}
