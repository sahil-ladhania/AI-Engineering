import { useCallback, useEffect, useRef, useState, type PointerEvent, type ChangeEvent } from 'react'
import { CHART_DATA } from '../data/chart'
import { prefersReducedMotion } from '../lib/athena'

// Element refs the chart drives directly, frame by frame (no re-render per frame).
type RefKey = 'box' | 'reveal' | 'bx' | 'l1' | 'fin' | 'cross' | 'hl' | 'ph' | 'dot' | 'tag' | 'tagTxt' | 'tip' | 't1' | 't2' | 't3' | 'scrub'
const REF_KEYS: RefKey[] = ['box', 'reveal', 'bx', 'l1', 'fin', 'cross', 'hl', 'ph', 'dot', 'tag', 'tagTxt', 'tip', 't1', 't2', 't3', 'scrub']
type Els = Partial<Record<RefKey, HTMLElement & SVGElement & HTMLInputElement>>

const D = CHART_DATA
const FIRST_L1 = (() => {
  for (const k of D) if (k.x < 560 && k.c <= 132) return k.x
  return 552
})()

function chartY(x: number) {
  let px = 40, py = 236
  for (const k of D) {
    if (x <= k.x) return py + (k.c - py) * (x - px) / Math.max(1, k.x - px)
    px = k.x; py = k.c
  }
  return py
}
function idxAt(x: number) {
  let idx = -1
  D.forEach((k, i) => { if (k.x <= x + 0.5) idx = i })
  return idx
}
function phase(x: number) {
  const day = x < 300 ? 1 : x < 760 ? 2 : 3
  const lvl = x <= 566 ? 'Level 1 window' : x < 606 ? 'window closed' : 'Level 2 window'
  return { day, lvl, label: `Day ${day}, ${lvl}` }
}

// Plays Team A's run across the three days: reveal, scrub, hover tooltips,
// and a "live" last candle once the run has finished.
export default function useRunChart() {
  const els = useRef<Els>({})
  const st = useRef({ t: 1, playing: false, raf: 0, last: 0, visible: true, hover: -1 })
  const [playing, setPlaying] = useState(false)
  const [showB, setShowB] = useState(true)
  const showBRef = useRef(true)
  const loopRef = useRef<(now: number) => void>(() => {})

  // One stable callback ref per chart element.
  const [refs] = useState(() => Object.fromEntries(REF_KEYS.map((k) => [
    k, (el: Element | null) => { if (el) els.current[k] = el as never },
  ])) as Record<RefKey, (el: Element | null) => void>)

  const apply = useCallback((t: number, fromScrub = false) => {
    const R = els.current
    if (!R.reveal) return
    st.current.t = t
    const x = 40 + t * 920, xd = Math.min(x, 944)
    R.reveal.setAttribute('width', x.toFixed(1))
    if (R.ph) { R.ph.setAttribute('x1', x.toFixed(1)); R.ph.setAttribute('x2', x.toFixed(1)); R.ph.style.opacity = t >= 0.999 ? '0' : '1' }
    const y = chartY(xd)
    const idx = idxAt(x)
    const up = idx < 0 ? true : D[idx].c <= D[idx].o
    if (R.dot) { R.dot.setAttribute('cx', xd.toFixed(1)); R.dot.setAttribute('cy', y.toFixed(1)); R.dot.style.fill = up ? 'var(--up)' : 'var(--down)' }
    if (R.tag) { R.tag.style.left = (xd / 10).toFixed(2) + '%'; R.tag.style.top = (y / 4).toFixed(2) + '%'; R.tag.style.background = up ? 'var(--upText)' : 'var(--down)' }
    if (R.tagTxt) R.tagTxt.textContent = 'TEAM A ' + (up ? '▲' : '▼')
    if (R.bx) R.bx.style.opacity = showBRef.current && x >= 316 ? '1' : '0'
    if (R.l1) R.l1.style.opacity = x >= FIRST_L1 ? '1' : '0'
    if (R.fin) R.fin.style.opacity = x >= 943 ? '1' : '0'
    if (R.scrub) {
      if (!fromScrub) R.scrub.value = String(Math.round(t * 1000))
      R.scrub.setAttribute('aria-valuetext', t >= 0.999 ? 'Day 3, standings locked' : phase(x).label)
    }
  }, [])

  const tip = useCallback((i: number) => {
    const R = els.current
    if (!R.tip) return
    if (i < 0) {
      R.tip.style.opacity = '0'
      if (R.cross) R.cross.style.opacity = '0'
      if (R.hl) R.hl.style.opacity = '0'
      st.current.hover = -1
      return
    }
    const k = D[i], ph = phase(k.x), up = k.c <= k.o
    let prog: number, line3: string
    if (k.x < 566) {
      prog = (236 - k.c) / (236 - 132)
      line3 = prog >= 1 ? 'Level 1 target reached ✓' : `Level 1 target: ${Math.max(0, Math.round(prog * 100))}% of the way`
    } else {
      prog = (122 - k.c) / (122 - 72)
      line3 = prog >= 1 ? 'Final target reached ✓' : `Final target: ${Math.max(0, Math.round(prog * 100))}% of the way`
    }
    if (R.t1) R.t1.textContent = `DAY ${ph.day} · ${ph.lvl.toUpperCase()}`
    if (R.t2) { R.t2.textContent = up ? '▲ Up candle' : '▼ Down candle'; R.t2.style.color = up ? 'var(--upText)' : 'var(--down)' }
    if (R.t3) R.t3.textContent = line3
    const left = Math.max(12, Math.min(88, k.x / 10))
    R.tip.style.left = left.toFixed(2) + '%'
    R.tip.style.top = (k.h / 4).toFixed(2) + '%'
    R.tip.style.transform = 'translate(-50%, calc(-100% - 14px))'
    R.tip.style.opacity = '1'
    if (R.cross) { R.cross.setAttribute('x1', String(k.x)); R.cross.setAttribute('x2', String(k.x)); R.cross.style.opacity = '1' }
    if (R.hl) { R.hl.setAttribute('x', String(k.x - 11)); R.hl.setAttribute('y', (k.h - 6).toFixed(1)); R.hl.setAttribute('height', (k.l - k.h + 12).toFixed(1)); R.hl.style.opacity = '1' }
    st.current.hover = i
  }, [])

  const kick = useCallback(() => {
    const c = st.current
    if (c.raf) return
    c.raf = requestAnimationFrame((n) => loopRef.current(n))
  }, [])

  useEffect(() => {
    loopRef.current = (now: number) => {
      const c = st.current
      c.raf = 0
      const dt = c.last ? Math.min(0.1, (now - c.last) / 1000) : 0.016
      c.last = now
      if (c.playing) {
        let t = c.t + dt / 9
        if (t >= 1) { t = 1; c.playing = false; setPlaying(false) }
        apply(t)
        if (c.hover >= 0) tip(c.hover)
      }
      const R = els.current
      const box = R.box
      const bodies = box?.querySelectorAll<SVGRectElement>('.cbd')
      const wicks = box?.querySelectorAll<SVGLineElement>('.cwk')
      const body = bodies?.[bodies.length - 1]
      const wick = wicks?.[wicks.length - 1]
      const live = !c.playing && c.t >= 0.999 && c.visible && !prefersReducedMotion() && !!body
      if (live && body) {
        const k = D[D.length - 1], s = now / 1000
        const cl = k.c + Math.sin(s * 1.7) * 3 + Math.sin(s * 4.3) * 1.4
        const top = Math.min(k.o, cl), h = Math.max(2, Math.abs(cl - k.o)), upL = cl <= k.o
        body.setAttribute('y', top.toFixed(1)); body.setAttribute('height', h.toFixed(1))
        body.style.fill = upL ? 'var(--up)' : 'var(--down)'
        if (wick) { wick.setAttribute('y1', Math.min(k.h, cl - 2).toFixed(1)); wick.style.stroke = upL ? 'var(--up)' : 'var(--down)' }
        if (R.dot) { R.dot.setAttribute('cy', cl.toFixed(1)); R.dot.style.fill = upL ? 'var(--up)' : 'var(--down)' }
        if (R.tag) { R.tag.style.top = (cl / 4).toFixed(2) + '%'; R.tag.style.background = upL ? 'var(--upText)' : 'var(--down)' }
        if (R.tagTxt) R.tagTxt.textContent = 'TEAM A ' + (upL ? '▲' : '▼') + ' LIVE'
      }
      if ((c.playing || live) && c.visible) c.raf = requestAnimationFrame((n) => loopRef.current(n))
    }
  }, [apply, tip])

  // Draw the finished state at first, and pause the loop while off-screen.
  useEffect(() => {
    apply(1)
    const box = els.current.box
    let io: IntersectionObserver | undefined
    if (box && 'IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => { st.current.visible = es[0].isIntersecting; if (st.current.visible) kick() })
      io.observe(box)
    }
    const c = st.current
    return () => { io?.disconnect(); if (c.raf) cancelAnimationFrame(c.raf); c.raf = 0 }
  }, [apply, kick])

  const play = useCallback((from?: number) => {
    const c = st.current
    if (prefersReducedMotion()) { apply(1); setPlaying(false); return }
    if (from != null) c.t = from
    if (c.t >= 1) c.t = 0
    c.playing = true; c.last = 0
    setPlaying(true)
    kick()
  }, [apply, kick])

  const pause = useCallback(() => { st.current.playing = false; setPlaying(false) }, [])

  return {
    bind: refs,
    playing,
    showB,
    play,
    toggle: () => { if (st.current.playing) pause(); else play() },
    toggleTeamB: () => {
      const nb = !showBRef.current
      showBRef.current = nb
      setShowB(nb)
      apply(st.current.t)
    },
    onScrub: (e: ChangeEvent<HTMLInputElement>) => {
      if (st.current.playing) pause()
      const v = Math.max(0, Math.min(1, Number(e.target.value) / 1000))
      apply(v, true)
      tip(idxAt(40 + v * 920))
      if (v >= 0.999) kick()
    },
    onMove: (e: PointerEvent<HTMLDivElement>) => {
      const box = els.current.box
      if (!box) return
      const r = box.getBoundingClientRect()
      if (!r.width) return
      const vx = (e.clientX - r.left) / r.width * 1000, reveal = 40 + st.current.t * 920
      let best = -1, bd = 1e9
      for (let i = 0; i < D.length; i++) {
        if (D[i].x > reveal + 0.5) break
        const dd = Math.abs(D[i].x - vx)
        if (dd < bd) { bd = dd; best = i }
      }
      if (best < 0 || bd > 34) { tip(-1); return }
      if (best !== st.current.hover) tip(best)
    },
    onLeave: () => tip(-1),
  }
}
