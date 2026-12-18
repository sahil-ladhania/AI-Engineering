import { Fragment, useEffect } from 'react'
import useRunChart from '../../hooks/useRunChart'
import { CHART_DATA } from '../../data/chart'

// Static candle geometry; the hook animates reveal, playhead, tooltip and the live last candle.
const CANDLES = CHART_DATA.map((k) => {
  const up = k.c <= k.o
  return { x: k.x, h: k.h, l: k.l, bx: k.x - 6, by: Math.min(k.o, k.c), bh: Math.max(2, Math.abs(k.c - k.o)), col: up ? 'var(--up)' : 'var(--down)' }
})

export default function FormatSection({ rv }: { rv: string }) {
  const chart = useRunChart()
  const { play, playing, showB } = chart
  // Callback refs the chart animates directly (destructured: the lint reads `x.y` in a ref prop as a ref read).
  const { box: boxRef, reveal: revealRef, bx: bxRef, l1: l1Ref, fin: finRef, cross: crossRef, hl: hlRef, ph: phRef, dot: dotRef, tag: tagRef, tagTxt: tagTxtRef, tip: tipRef, t1: t1Ref, t2: t2Ref, t3: t3Ref, scrub: scrubRef } = chart.bind
  const revealed = rv !== ''

  // The run plays once, shortly after the section scrolls into view.
  useEffect(() => {
    if (!revealed) return
    const id = window.setTimeout(() => play(0), 350)
    return () => window.clearTimeout(id)
  }, [revealed, play])

  return (
    <section className="bg-[transparent]" id="format" data-guide="format" aria-labelledby="format-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[44px] ${rv}`}>
    <div className="rc flex flex-wrap justify-between items-end gap-[24px]">
    <div className="flex flex-col gap-[18px] max-w-[760px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_60px)] leading-[1.02] text-strong" id="format-title">Progressive levels. <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">One disciplined climb.</span></h2>
    <p className="m-0 text-[18px] leading-[1.65] text-soft">Round 1 runs on campus in two levels. Each is a self-contained challenge: hit its profit target inside the trading window to advance. Miss it, or breach your safety margin, and the odyssey ends there. The top 15 teams go on to Round 2 with The5ers.</p>
    </div>
    <button className="ghost gsoft inline-flex items-center gap-[10px] min-h-[48px] p-[0_20px] rounded-full border border-line bg-surface text-ink [font:inherit] text-[15px] cursor-pointer" type="button" onClick={() => play(0)}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>Replay the run</button>
    </div>
    <figure className="rc m-0 border border-card-edge rounded-[22px] [background:var(--card)] p-[clamp(18px,_3vw,_34px)] flex flex-col gap-[18px] shadow-[0_30px_80px_-40px_var(--shadow)]">
    <div className="overflow-x-auto overflow-y-visible pt-[6px]">
    <div className="relative min-w-[720px] [touch-action:pan-y] [cursor:crosshair]" ref={boxRef} onPointerMove={chart.onMove} onPointerDown={chart.onMove} onPointerLeave={chart.onLeave}>
    <svg className="block w-full h-auto font-mono overflow-visible" role="img" aria-labelledby="chart-t chart-d" viewBox="0 0 1000 400">
    <title id="chart-t">How a run plays out across the three days</title>
    <desc id="chart-d">Illustration, not real data. Team A's candles climb past the Level 1 target before the 15:00 cut on Day 2, continue after the 16:00 reopening and reach the final target before standings lock at 13:00 on Day 3. Team B's equity falls to the safety-margin line on Day 1 and is eliminated.</desc>
    <defs>
    <clipPath id="athReveal"><rect ref={revealRef} x="0" y="0" width="1000" height="400" /></clipPath>
    <linearGradient id="athWin" x1="0" y1="0" x2="0" y2="1"><stop className="[stop-color:var(--up)]" offset="0" stopOpacity="0.22" /><stop className="[stop-color:var(--up)]" offset="1" stopOpacity="0" /></linearGradient>
    </defs>
    <g className="[stroke:var(--ink)]" strokeOpacity="0.08"><line x1="40" y1="60" x2="960" y2="60" /><line x1="40" y1="120" x2="960" y2="120" /><line x1="40" y1="180" x2="960" y2="180" /><line x1="40" y1="240" x2="960" y2="240" /><line x1="40" y1="300" x2="960" y2="300" /></g>
    <rect className="[fill:var(--ink)]" x="566" y="40" width="40" height="320" fillOpacity="0.05" />
    <text className="[fill:var(--muted)]" x="586" y="210" fontSize="10" textAnchor="middle" letterSpacing="1" transform="rotate(-90 586 210)">WINDOW CLOSED</text>
    <line className="[stroke:var(--ink)]" x1="300" y1="30" x2="300" y2="360" strokeOpacity="0.2" strokeDasharray="3 5" />
    <line className="[stroke:var(--ink)]" x1="760" y1="30" x2="760" y2="360" strokeOpacity="0.2" strokeDasharray="3 5" />
    <text className="[fill:var(--muted)]" x="44" y="24" fontSize="12" letterSpacing="2">DAY 1 · LAUNCH</text>
    <text className="[fill:var(--muted)]" x="306" y="24" fontSize="12" letterSpacing="2">DAY 2 · THE CUT</text>
    <text className="[fill:var(--muted)]" x="766" y="24" fontSize="12" letterSpacing="2">DAY 3 · FINALS</text>
    <line className="[stroke:var(--cu)]" x1="40" y1="132" x2="566" y2="132" strokeWidth="1.5" strokeDasharray="7 6" />
    <text className="[fill:var(--cuText)]" x="44" y="150" fontSize="12" letterSpacing="1.5">LEVEL 1 TARGET</text>
    <line className="[stroke:var(--cu)]" x1="606" y1="72" x2="960" y2="72" strokeWidth="1.5" strokeDasharray="7 6" />
    <text className="[fill:var(--cuText)]" x="612" y="62" fontSize="12" letterSpacing="1.5">FINAL TARGET</text>
    <line className="[stroke:var(--down)]" x1="40" y1="330" x2="960" y2="330" strokeWidth="1.5" strokeDasharray="2 5" />
    <text className="[fill:var(--down)]" x="44" y="352" fontSize="12" letterSpacing="1.5">SAFETY MARGIN — BREACH IT AND YOUR RUN ENDS</text>
    <text className="[fill:var(--muted)]" x="44" y="264" fontSize="11" letterSpacing="1">START</text>
    <g clipPath="url(#athReveal)">
    <path className="[fill:url(#athWin)]" d="M40 236 L90 242 L130 220 L170 228 L210 200 L250 208 L300 182 L340 190 L380 164 L420 172 L470 146 L520 136 L556 122 L556 330 L40 330 Z" />
    <path className="[fill:url(#athWin)]" d="M610 124 L644 114 L690 128 L740 102 L790 110 L840 88 L890 80 L944 64 L944 330 L610 330 Z" />
    <g className="[transition:opacity_0.4s]" style={{ opacity: showB ? 1 : 0 }}><path className="[stroke:var(--down)]" d="M40 236 L100 250 L150 268 L190 256 L240 290 L280 306 L316 330" fill="none" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="7 5" /></g>
    {CANDLES.map((c) => (<Fragment key={c.x}>
    <line className="cwk" x1={c.x} y1={c.h} x2={c.x} y2={c.l} strokeWidth="1.6" style={{ stroke: c.col }} />
    <rect className="cbd" x={c.bx} y={c.by} width="12" height={c.bh} rx="2" style={{ fill: c.col }} />
    </Fragment>))}
    </g>
    <g className="opacity-[0] [transition:opacity_0.35s]" ref={bxRef}><circle className="[fill:var(--down)]" cx="316" cy="330" r="15" fillOpacity="0.16" /><path className="[stroke:var(--down)]" d="M308 322 L324 338 M324 322 L308 338" strokeWidth="3" strokeLinecap="round" /><text className="[fill:var(--down)]" x="334" y="318" fontSize="12" fontWeight="600" letterSpacing="1">TEAM B · ELIMINATED</text></g>
    <g className="opacity-[0] [transition:opacity_0.35s]" ref={l1Ref}><rect className="[fill:var(--upText)]" x="420" y="88" width="132" height="26" rx="13" /><text className="[fill:var(--onUp)]" x="486" y="105" textAnchor="middle" fontSize="12" fontWeight="600" letterSpacing="1">LEVEL 1 CLEARED ▲</text></g>
    <g className="opacity-[0] [transition:opacity_0.35s]" ref={finRef}><rect className="[fill:var(--upText)]" x="790" y="24" width="160" height="26" rx="13" /><text className="[fill:var(--onUp)]" x="870" y="41" textAnchor="middle" fontSize="12" fontWeight="600" letterSpacing="1">FINAL TARGET HIT ▲</text></g>
    <line className="[stroke:var(--ink)] opacity-[0]" ref={crossRef} x1="0" y1="36" x2="0" y2="362" strokeOpacity="0.45" strokeDasharray="3 4" />
    <rect className="[fill:var(--ink)] opacity-[0]" ref={hlRef} x="0" y="0" width="22" height="0" rx="5" fillOpacity="0.08" />
    <line className="[stroke:var(--cu)]" ref={phRef} x1="1000" y1="36" x2="1000" y2="362" strokeWidth="1.5" strokeOpacity="0.8" />
    <circle className="[fill:var(--up)] [stroke:var(--bg)]" ref={dotRef} cx="944" cy="64" r="6" strokeWidth="2.5" />
    <text className="[fill:var(--muted)]" x="582" y="390" fontSize="11" textAnchor="middle" letterSpacing="1">15:00 → 16:00 IST</text>
    <text className="[fill:var(--muted)]" x="958" y="390" fontSize="11" textAnchor="end" letterSpacing="1">13:00 IST · STANDINGS LOCK</text>
    </svg>
    <div className="absolute left-[94.4%] top-[16%] [transform:translate(14px,_-50%)] inline-flex items-center gap-[6px] p-[5px_10px] rounded-full bg-up-text text-on-up font-mono text-[11px] font-semibold tracking-[0.1em] whitespace-nowrap pointer-events-none shadow-[0_6px_18px_rgba(0,_0,_0,_0.18)]" ref={tagRef} aria-hidden="true"><span ref={tagTxtRef}>TEAM A ▲</span></div>
    <div className="gbub absolute left-0 top-0 min-w-[200px] p-[12px_14px] rounded-[16px] text-[13px] leading-[1.45] pointer-events-none opacity-[0] [transform:translate(-50%,_-100%)] [transition:opacity_0.15s]" ref={tipRef} aria-hidden="true">
    <div className="font-mono text-[10.5px] tracking-[0.16em] opacity-[0.8]" ref={t1Ref}>DAY 1 · LEVEL 1 WINDOW</div>
    <div className="font-bold mt-[4px]" ref={t2Ref}>▲ Up candle</div>
    <div className="mt-[2px]" ref={t3Ref}>Level 1 target: 40% of the way</div>
    <div className="mt-[2px] opacity-[0.85]">Safety margin: <span className="text-up-text font-semibold">safe</span></div>
    </div>
    </div>
    </div>
    <div className="flex flex-wrap items-center gap-[12px_18px]">
    <button className="gcu flex-none w-[46px] h-[46px] rounded-full inline-flex items-center justify-center cursor-pointer" type="button" onClick={chart.toggle} aria-label={playing ? 'Pause the chart' : 'Play the chart'}>
    {playing && (<><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><rect x="3" y="2" width="3.5" height="12" rx="1" /><rect x="9.5" y="2" width="3.5" height="12" rx="1" /></svg></>)}
    {!playing && (<><svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.5v11l9.5-5.5z" /></svg></>)}
    </button>
    <label className="font-mono text-[11px] tracking-[0.18em] text-muted" htmlFor="athScrub">TIMELINE</label>
    <input className="flex-[1_1_220px] min-w-[160px] h-[28px] [accent-color:var(--cu)] cursor-pointer" id="athScrub" ref={scrubRef} type="range" min="0" max="1000" step="1" defaultValue="1000" onChange={chart.onScrub} aria-valuetext="Day 3, standings locked" />
    <button className="gsoft inline-flex items-center gap-[8px] min-h-[40px] p-[0_14px] rounded-full text-ink [font:inherit] text-[13.5px] cursor-pointer" type="button" onClick={chart.toggleTeamB} aria-pressed={showB}><span className="w-[18px] h-[0] border-t-[2px] border-down border-dashed" aria-hidden="true"></span>{showB ? 'Hide Team B' : 'Show Team B'}</button>
    </div>
    <figcaption className="flex flex-wrap gap-[10px_26px] text-[14px] text-muted"><span className="inline-flex items-center gap-[8px]"><span className="inline-flex gap-[3px]" aria-hidden="true"><span className="w-[6px] h-[14px] rounded-[2px] bg-up"></span><span className="w-[6px] h-[10px] mt-[4px] rounded-[2px] bg-down"></span></span>Team A advances (green candle up, red candle down)</span><span className="inline-flex items-center gap-[8px]"><span className="w-[22px] border-t-[2px] border-down border-dashed" aria-hidden="true"></span>Team B touches the safety margin</span><span>Hover or drag across the chart. Illustration only, not real market data.</span></figcaption>
    </figure>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_420px),_1fr))] gap-[18px]">
    <article className="card border border-card-edge rounded-[22px] p-[30px] [background:var(--card)] grid grid-cols-[auto_1fr] gap-[10px_22px]">
    <span className="row-[span_3] font-serif text-[46px] leading-[1] text-cu-text">L1</span>
    <h3 className="m-0 text-[20px] text-strong">Level 1 · Baseline execution</h3>
    <p className="m-0 text-[15.5px] leading-[1.55] text-muted">Opening, managing and closing live positions under pressure.</p>
    <p className="m-0 text-[15.5px] leading-[1.55] text-ink"><span className="text-up-text font-bold">To advance ▲</span> Reach Target 1 within the window and stay inside the safety margin.</p>
    </article>
    <article className="card border border-card-edge rounded-[22px] p-[30px] [background:var(--card)] grid grid-cols-[auto_1fr] gap-[10px_22px]">
    <span className="row-[span_3] font-serif text-[46px] leading-[1] text-cu-text">L2</span>
    <h3 className="m-0 text-[20px] text-strong">Level 2 · Consistency</h3>
    <p className="m-0 text-[15.5px] leading-[1.55] text-muted">Repeating disciplined performance as the stakes rise.</p>
    <p className="m-0 text-[15.5px] leading-[1.55] text-ink"><span className="text-up-text font-bold">To win ▲</span> Clear the final target. Teams are ranked on cumulative profit %.</p>
    </article>
    </div>
    </div>
    </section>
  )
}
