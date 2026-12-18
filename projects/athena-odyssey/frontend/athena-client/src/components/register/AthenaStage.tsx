import GuideBubble from '../athena/GuideBubble'
import type { Athena } from '../../hooks/useAthena'
import athenaHalo from '../../assets/brand/athena-halo.webp'
import athenaPoster from '../../assets/brand/athena-poster.webp'

// Right column of the registration page: Athena's line for the current step, above her poster.
export default function AthenaStage({ athena }: { athena: Athena }) {
  const { guideOn, line } = athena
  return (
    <div className="ath-col flex-[0_1_280px] max-w-[300px] min-w-0 flex flex-col items-center gap-1">
      <div className="ath-say w-full min-h-[150px] flex items-end justify-center">
        {guideOn && line && (
          <div className="relative w-full">
            <GuideBubble line={line} slot={athena.slot} onReplay={athena.replay} onAsk={() => athena.openAsk()} onHide={athena.hideGuide} />
            <span className="gtail absolute left-1/2 -bottom-[13px] -ml-[11px] w-[22px] h-[14px] z-0" aria-hidden="true" />
          </div>
        )}
      </div>
      <div className="ath-stage relative w-full max-w-[280px] aspect-[480/640]">
        <div className="absolute left-[6%] right-[6%] bottom-[3%] h-[16%] rounded-full [background:radial-gradient(ellipse_at_50%_50%,rgba(122,182,255,0.35),transparent_70%)]" aria-hidden="true" />
        <div className="absolute left-[10%] top-[14%] w-[80%] aspect-square rounded-full border border-[rgba(208,138,99,0.5)] [background:radial-gradient(circle_at_50%_40%,rgba(31,74,138,0.55),rgba(12,33,72,0.15)_70%,transparent)]" aria-hidden="true" />
        <span className="absolute inset-0 rounded-[140px_140px_20px_20px] overflow-hidden">
          <img className="hspin absolute left-[18.75%] top-[11.51%] w-[62.5%] h-[46.875%]" src={athenaHalo} alt="" aria-hidden="true" />
          <img className="absolute inset-0 w-full h-full object-cover" src={athenaPoster} alt="Athena, the divine guardian mascot" />
        </span>
      </div>
    </div>
  )
}
