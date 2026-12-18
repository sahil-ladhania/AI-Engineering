import AthenaAvatar from './athena/AthenaAvatar'
import { Moon, Sun } from './Icons'
import useTheme from '../hooks/useTheme'

// "Ask Athena" pill + light/dark switch, shared by both page headers.
export default function HeaderControls({ onAsk }: { onAsk: () => void }) {
  const { isLight, toggleTheme } = useTheme()
  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode'
  return (
    <>
      <button className="gsoft inline-flex items-center gap-2 min-h-11 pl-1.5 pr-3.5 rounded-full text-ink [font:inherit] text-sm font-semibold cursor-pointer" type="button" onClick={onAsk}>
        <AthenaAvatar size={32} />
        Ask Athena
      </button>
      <button
        className="gsoft w-11 h-11 rounded-full text-ink inline-flex items-center justify-center cursor-pointer"
        type="button"
        onClick={toggleTheme}
        aria-pressed={isLight}
        aria-label={label}
        title={label}
      >
        {isLight ? <Moon /> : <Sun />}
      </button>
    </>
  )
}
