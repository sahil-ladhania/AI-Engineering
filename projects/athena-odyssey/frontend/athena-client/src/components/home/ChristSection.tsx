import useTheme from '../../hooks/useTheme'
import christOnDark from '../../assets/brand/christ-logo-on-dark.png'
import christOnLight from '../../assets/brand/christ-logo-on-light.png'


export default function ChristSection({ rv }: { rv: string }) {
  const { isLight } = useTheme()
  return (
    <section className="relative" id="christ" data-guide="christ" aria-labelledby="christ-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(64px,_8vw,_112px)_clamp(20px,_5vw,_64px)_clamp(40px,_5vw,_72px)] grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_440px),_1fr))] gap-[48px_clamp(40px,_6vw,_96px)] items-start ${rv}`}>
    <div className="rc flex flex-col gap-[22px]">
    <img className="w-[280px] max-w-[100%] h-auto block" src={isLight ? christOnLight : christOnDark} alt="CHRIST (Deemed to be University), Bangalore, India" width="280" height="92" />
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(34px,_4vw,_54px)] leading-[1.04] text-strong" id="christ-title">The university <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">that hosts the Odyssey.</span></h2>
    <p className="m-0 text-[17.5px] leading-[1.7] text-soft">CHRIST (Deemed to be University) grew out of the educational vision of St. Kuriakose Elias Chavara, a nineteenth-century educationist and social reformer from South India. The congregation he founded, the Carmelites of Mary Immaculate (CMI), administers the university today.</p>
    <p className="m-0 text-[17.5px] leading-[1.7] text-soft">Founded in 1969 as Christ College, it pioneered new directions in Indian higher education: modern curricula, academic discipline, holistic education and global practices. Its School of Business and Management has shaped managers and entrepreneurs since 1991.</p>
    <figure className="m-[10px_0_0] pl-[22px] border-l-[3px] border-cu">
    <blockquote className="m-0 font-serif italic text-[length:clamp(28px,_3vw,_40px)] leading-[1.1] text-strong">Excellence and Service.</blockquote>
    <figcaption className="mt-[8px] text-[14px] text-muted">The university's motto</figcaption>
    </figure>
    <a className="gsoft self-start inline-flex items-center gap-[8px] min-h-[46px] p-[0_20px] rounded-full text-ink no-underline font-semibold text-[15px]" href="https://christuniversity.in" target="_blank" rel="noopener">Visit christuniversity.in<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h7v7M13 3L4 12" /></svg><span className="sr">(opens in a new tab)</span></a>
    </div>
    <ol className="rc m-0 p-0 list-none relative flex flex-col" aria-label="Milestones">
    <li className="absolute left-[11px] top-[14px] bottom-[14px] w-[2px] [background:linear-gradient(180deg,_var(--cu),_var(--blue)_60%,_var(--up))]" aria-hidden="true"></li>
    <li className="relative grid grid-cols-[24px_1fr] gap-[20px] p-[0_0_30px]"><span className="w-[24px] h-[24px] rounded-full bg-bg border-[2px] border-cu shadow-[0_0_0_5px_var(--gSoft)]" aria-hidden="true"></span><div className="flex flex-col gap-[4px]"><span className="font-extrabold [font-stretch:115%] text-[28px] leading-[1] text-strong">1831</span><span className="text-[15.5px] leading-[1.55] text-muted">St. Kuriakose Elias Chavara founds the Carmelites of Mary Immaculate, the first Catholic indigenous congregation.</span></div></li>
    <li className="relative grid grid-cols-[24px_1fr] gap-[20px] p-[0_0_30px]"><span className="w-[24px] h-[24px] rounded-full bg-bg border-[2px] border-cu shadow-[0_0_0_5px_var(--gSoft)]" aria-hidden="true"></span><div className="flex flex-col gap-[4px]"><span className="font-extrabold [font-stretch:115%] text-[28px] leading-[1] text-strong">1969</span><span className="text-[15.5px] leading-[1.55] text-muted">Christ College is founded in Bangalore.</span></div></li>
    <li className="relative grid grid-cols-[24px_1fr] gap-[20px] p-[0_0_30px]"><span className="w-[24px] h-[24px] rounded-full bg-bg border-[2px] border-blue shadow-[0_0_0_5px_var(--gSoft)]" aria-hidden="true"></span><div className="flex flex-col gap-[4px]"><span className="font-extrabold [font-stretch:115%] text-[28px] leading-[1] text-strong">1991</span><span className="text-[15.5px] leading-[1.55] text-muted">The School of Business and Management opens, with programmes in Business and Administration, Management and Finance.</span></div></li>
    <li className="relative grid grid-cols-[24px_1fr] gap-[20px] p-[0_0_30px]"><span className="w-[24px] h-[24px] rounded-full bg-bg border-[2px] border-blue shadow-[0_0_0_5px_var(--gSoft)]" aria-hidden="true"></span><div className="flex flex-col gap-[4px]"><span className="font-extrabold [font-stretch:115%] text-[28px] leading-[1] text-strong">2022</span><span className="text-[15.5px] leading-[1.55] text-muted">The Bangalore Yeshwanthpur Campus, the "Joyful Campus" in Nagasandra, begins its first academic year.</span></div></li>
    <li className="relative grid grid-cols-[24px_1fr] gap-[20px]"><span className="live w-[24px] h-[24px] rounded-full bg-up shadow-[0_0_0_5px_var(--gSoft),_0_0_22px_var(--up)]" aria-hidden="true"></span><div className="flex flex-col gap-[4px]"><span className="font-extrabold [font-stretch:115%] text-[28px] leading-[1] text-up-text">Next</span><span className="text-[15.5px] leading-[1.55] text-muted">The campus hosts Athena: The Trading Odyssey. <span className="text-cu-text">[Dates to be announced]</span></span></div></li>
    </ol>
    </div>
    </section>
  )
}
