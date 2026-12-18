import AthenaAvatar from './AthenaAvatar'

// Shown once the visitor hides Athena.
export default function BringBackPill({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="cta gsoft fixed right-5 bottom-5 z-[46] inline-flex items-center gap-2.5 min-h-[52px] pl-2 pr-[18px] rounded-full bg-surface text-ink [font:inherit] text-sm font-semibold cursor-pointer shadow-[0_16px_40px_var(--shadow)]"
      type="button"
      onClick={onClick}
    >
      <AthenaAvatar size={38} />
      Bring Athena back
    </button>
  )
}
