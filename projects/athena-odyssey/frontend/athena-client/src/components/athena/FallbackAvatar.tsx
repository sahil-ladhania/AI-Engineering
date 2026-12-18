import halo from '../../assets/brand/athena-halo.webp'
import bust from '../../assets/brand/athena-bust.webp'

// Athena docked bottom-right on the home page (poster mode, no 3D model). Opens Ask Athena.
export default function FallbackAvatar({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="fixed right-5 bottom-5 z-[45] w-28 h-28 p-0 rounded-full overflow-hidden border-2 border-cu bg-[#0A1A38] cursor-pointer shadow-[0_20px_50px_var(--shadow)]"
      type="button"
      onClick={onClick}
      aria-label="Ask Athena about this part of the page"
    >
      <span className="absolute inset-0 [background:radial-gradient(circle_at_50%_38%,#2456A0_0%,#0C2148_62%,#060E22_100%)]" aria-hidden="true" />
      <img className="hspin absolute -left-[4%] -top-[6%] w-[108%] h-[108%]" src={halo} alt="" />
      <img className="absolute inset-[6%] w-[88%] h-[88%] object-cover" src={bust} alt="" />
    </button>
  )
}
