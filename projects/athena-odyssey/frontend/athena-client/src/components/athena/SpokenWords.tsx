import type { SpokenWord } from '../../types/athena'

// Words that pop in one by one at speaking pace.
export default function SpokenWords({ words }: { words: SpokenWord[] }) {
  return (
    <>
      {words.map((w, i) => (
        <span key={i} className="w" style={{ animationDelay: `${w.d}ms` }}>{w.t}</span>
      ))}
    </>
  )
}
