import { useEffect, useRef } from 'react'
import AthenaAvatar from './AthenaAvatar'
import SpokenWords from './SpokenWords'
import { Close, Send } from '../Icons'
import { ASK_CHIPS } from '../../lib/athena'
import type { Athena } from '../../hooks/useAthena'

// The Ask Athena chat: answers come from the official event details only.
export default function AskAthenaPanel({ athena }: { athena: Athena }) {
  if (!athena.askOpen) return null
  return <Panel athena={athena} />
}

function Panel({ athena }: { athena: Athena }) {
  const msgsRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { msgs, thinking } = athena

  // Focus the question field as the panel opens; keep the newest message in view.
  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 140)
    return () => window.clearTimeout(id)
  }, [])
  useEffect(() => {
    const id = window.setTimeout(() => { const m = msgsRef.current; if (m) m.scrollTop = m.scrollHeight }, 40)
    return () => window.clearTimeout(id)
  }, [msgs, thinking])

  return (
    <section
      className="bin gbub fixed right-4 bottom-[200px] min-[700px]:bottom-[282px] z-[47] w-[min(390px,calc(100vw-32px))] max-h-[min(560px,calc(100vh-220px))] min-[700px]:max-h-[min(560px,calc(100vh-310px))] flex flex-col rounded-[26px] overflow-hidden font-sans origin-bottom-right"
      role="dialog"
      aria-labelledby="ask-title"
      onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); athena.closeAsk() } }}
    >
      <div className="flex items-center gap-3 pt-4 pr-3.5 pb-3 pl-4 border-b border-bubble-edge">
        <AthenaAvatar size={40} />
        <div className="flex flex-col gap-0.5 min-w-0">
          <h2 id="ask-title" className="m-0 text-lg font-extrabold [font-stretch:110%] tracking-[0.01em]">Ask Athena</h2>
          <p className="m-0 flex items-center gap-1.5 text-[12.5px] opacity-80">
            <span className="live w-1.5 h-1.5 rounded-full bg-[#2FD08A]" aria-hidden="true" />
            Answers from the official event details
          </p>
        </div>
        <button className="gsoft ml-auto flex-none w-10 h-10 rounded-full text-inherit inline-flex items-center justify-center cursor-pointer" type="button" onClick={athena.closeAsk} aria-label="Close Ask Athena">
          <Close />
        </button>
      </div>

      <div ref={msgsRef} aria-live="polite" className="flex-auto min-h-[120px] overflow-y-auto px-4 py-3.5 flex flex-col gap-2.5">
        {athena.msgs.map((m, i) =>
          m.from === 'you' ? (
            <p key={i} className="gcu self-end max-w-[85%] m-0 px-3.5 py-2.5 rounded-[18px_18px_6px_18px] text-[15px] leading-[1.45] font-semibold">{m.text}</p>
          ) : (
            <p key={i} className="self-start max-w-[92%] m-0 px-3.5 py-[11px] rounded-[18px_18px_18px_6px] text-[15px] leading-normal bg-ask-ans border border-bubble-edge">
              <span className="sr">{m.text}</span>
              <span aria-hidden="true"><SpokenWords words={m.words} /></span>
            </p>
          ),
        )}
        {athena.thinking && (
          <p aria-label="Athena is thinking" className="self-start m-0 px-4 py-3 rounded-[18px_18px_18px_6px] bg-ask-ans border border-bubble-edge flex gap-[5px]">
            <span className="live w-[7px] h-[7px] rounded-full bg-current" />
            <span className="live w-[7px] h-[7px] rounded-full bg-current [animation-delay:.2s]" />
            <span className="live w-[7px] h-[7px] rounded-full bg-current [animation-delay:.4s]" />
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 px-4 pt-0.5 pb-3">
        {ASK_CHIPS.map((c) => (
          <button key={c} className="gsoft min-h-[34px] px-3 rounded-full text-inherit [font:inherit] text-[13px] cursor-pointer" type="button" onClick={() => athena.ask(c)}>{c}</button>
        ))}
      </div>

      <form
        className="flex gap-2 p-3 border-t border-bubble-edge"
        onSubmit={(e) => { e.preventDefault(); athena.ask(athena.askText) }}
      >
        <label htmlFor="askInput" className="sr">Your question for Athena</label>
        <input
          id="askInput"
          ref={inputRef}
          type="text"
          value={athena.askText}
          onChange={(e) => athena.setAskText(e.target.value)}
          placeholder="Ask about fees, dates, rules, prizes…"
          autoComplete="off"
          maxLength={160}
          className="flex-auto min-w-0 h-12 px-3.5 rounded-[14px] border border-bubble-edge bg-ask-field text-inherit [font:inherit] text-[15px]"
        />
        <button className="gcu flex-none w-12 h-12 rounded-[14px] inline-flex items-center justify-center cursor-pointer" type="submit" aria-label="Send question">
          <Send />
        </button>
      </form>
    </section>
  )
}
