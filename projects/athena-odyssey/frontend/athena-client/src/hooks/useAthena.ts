import { useCallback, useEffect, useRef, useState } from 'react'
import { kbAnswer, schedule } from '../lib/athena'
import { igHandle } from '../data/event'
import type { AskMessage, GuideLine } from '../types/athena'

const GUIDE_KEY = 'athena-guide'

function loadGuideOn(): boolean {
  try { return window.localStorage.getItem(GUIDE_KEY) !== 'off' } catch { return true }
}
function storeGuide(on: boolean) {
  try { window.localStorage.setItem(GUIDE_KEY, on ? 'on' : 'off') } catch { /* storage blocked */ }
}

interface Options {
  lines: Record<string, string>
  labels: Record<string, string>
  // Home hides the bubble 9 s after Athena finishes; Registration keeps it inline.
  autoHide: boolean
}

export interface Athena {
  guideOn: boolean
  line: GuideLine | null
  slot: number
  bubbleVisible: boolean
  speak: (id: string, text?: string) => void
  replay: () => void
  hideGuide: () => void
  showGuide: (speakId: string) => void
  enableGuide: () => void
  // Ask Athena
  askOpen: boolean
  msgs: AskMessage[]
  thinking: boolean
  askText: string
  setAskText: (v: string) => void
  openAsk: (q?: string) => void
  closeAsk: () => void
  ask: (q: string) => void
}

// Athena, the event's guide: speaks a line per section/step, and answers
// questions from the official event details in the Ask Athena panel.
export default function useAthena({ lines, labels, autoHide }: Options): Athena {
  const [guideOn, setGuideOn] = useState(loadGuideOn)
  const [line, setLine] = useState<GuideLine | null>(null)
  const [slot, setSlot] = useState(0)
  const [bubbleVisible, setBubbleVisible] = useState(false)
  const [askOpen, setAskOpen] = useState(false)
  const [msgs, setMsgs] = useState<AskMessage[]>([])
  const [thinking, setThinking] = useState(false)
  const [askText, setAskText] = useState('')

  const lastLine = useRef<{ id: string; text: string } | null>(null)
  const hideTimer = useRef(0)
  const askTimer = useRef(0)
  const askReturn = useRef<Element | null>(null)

  useEffect(() => () => { clearTimeout(hideTimer.current); clearTimeout(askTimer.current) }, [])

  const speak = useCallback((id: string, text?: string) => {
    const said = text || lines[id]
    if (!said) return
    const sc = schedule(said)
    lastLine.current = { id, text: said }
    setLine({ id, text: said, label: labels[id] || 'GUIDE', words: sc.words })
    setSlot((s) => (s + 1) % 2)
    setBubbleVisible(true)
    clearTimeout(hideTimer.current)
    if (autoHide) hideTimer.current = window.setTimeout(() => setBubbleVisible(false), sc.total + 9000)
  }, [lines, labels, autoHide])

  const pushAthena = useCallback((text: string) => {
    const sc = schedule(text)
    setMsgs((m) => [...m, { from: 'athena' as const, text, words: sc.words }].slice(-12))
    setThinking(false)
  }, [])

  const ask = useCallback((raw: string) => {
    const q = String(raw || '').trim()
    if (!q) return
    setMsgs((m) => [...m, { from: 'you' as const, text: q, words: [] }].slice(-12))
    setAskText('')
    setThinking(true)
    const r = kbAnswer(q, igHandle())
    clearTimeout(askTimer.current)
    askTimer.current = window.setTimeout(() => pushAthena(r.a), 520)
  }, [pushAthena])

  const openAsk = useCallback((q?: string) => {
    askReturn.current = document.activeElement
    setAskOpen(true)
    setGuideOn(true)
    setBubbleVisible(false)
    storeGuide(true)
    if (!q) {
      setMsgs((m) => {
        if (m.length) return m
        const text = "Hi! I'm Athena. Ask me anything about the Odyssey, or tap a question below."
        return [{ from: 'athena', text, words: schedule(text).words }]
      })
    } else {
      window.setTimeout(() => ask(q), 80)
    }
  }, [ask])

  const closeAsk = useCallback(() => {
    setAskOpen(false)
    setThinking(false)
    const r = askReturn.current as HTMLElement | null
    if (r && typeof r.focus === 'function' && document.body.contains(r)) r.focus({ preventScroll: true })
  }, [])

  return {
    guideOn, line, slot, bubbleVisible,
    speak,
    replay: () => { if (lastLine.current) speak(lastLine.current.id, lastLine.current.text) },
    hideGuide: () => { setGuideOn(false); setBubbleVisible(false); storeGuide(false) },
    showGuide: (speakId: string) => { setGuideOn(true); storeGuide(true); window.setTimeout(() => speak(speakId), 0) },
    enableGuide: () => { setGuideOn(true); storeGuide(true) },
    askOpen, msgs, thinking, askText, setAskText, openAsk, closeAsk, ask,
  }
}
