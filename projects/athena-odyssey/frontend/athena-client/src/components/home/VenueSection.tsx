import fiversOnDark from '../../assets/brand/the5ers-on-dark.png'
import finovateEmblem from '../../assets/brand/finovate-emblem.webp'

export default function VenueSection({ rv }: { rv: string }) {
  return (
    <section className="bg-[transparent]" id="venue" data-guide="venue" aria-labelledby="venue-title">
    <div className={`max-w-[1280px] m-[0_auto] p-[clamp(56px,_7vw,_100px)_clamp(20px,_5vw,_64px)] flex flex-col gap-[40px] ${rv}`}>
    <div className="rc flex flex-col gap-[18px]">
    <h2 className="m-0 font-bold [font-stretch:110%] text-[length:clamp(36px,_4.4vw,_56px)] leading-[1.04] text-strong" id="venue-title">Where the odyssey <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">is held.</span></h2>
    </div>
    <div className="rc grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_340px),_1fr))] gap-[18px]">
    <article className="card border border-card-edge rounded-[22px] p-[30px] flex flex-col gap-[14px] [background:var(--card)]">
    <span className="font-mono text-[12px] tracking-[0.2em] text-muted">VENUE</span>
    <h3 className="m-0 font-serif font-medium text-[30px] leading-[1.15] text-strong">Christ University, Bangalore Yeshwanthpur Campus</h3>
    <p className="m-0 text-[15.5px] leading-[1.6] text-muted">Offline and on campus. Day 2 and Day 3 reporting time is 09:00 IST.</p>
    <a className="mt-[auto] inline-flex items-center gap-[8px] min-h-[44px] font-semibold text-[15px]" href="https://www.google.com/maps/search/?api=1&amp;query=Christ%20University%20Yeshwanthpur%20Campus%20Bangalore" target="_blank" rel="noopener">Open in Google Maps<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3h7v7M13 3L4 12" /></svg><span className="sr">(opens in a new tab)</span></a>
    </article>
    <article className="card border border-card-edge rounded-[22px] p-[30px] flex flex-col gap-[14px] [background:var(--card)]">
    <div className="flex items-center gap-[14px]"><img className="w-[60px] h-[60px] block" src={finovateEmblem} alt="Finovate emblem" width="60" height="60" /><span className="font-mono text-[12px] tracking-[0.2em] text-muted">HOST</span></div>
    <h3 className="m-0 font-serif font-medium text-[30px] leading-[1.15] text-strong">Finovate — The Finance and Economics Club</h3>
    <p className="m-0 text-[15.5px] leading-[1.6] text-muted">A student-led association at the School of Business and Management, CHRIST (Deemed to be University), bridging academic theory and real-world finance through simulations, projects and strategic challenges.</p>
    </article>
    <article className="card five-zone border border-[color:rgba(255,_255,_255,_0.12)] rounded-[22px] p-[30px] flex flex-col gap-[14px] bg-[#000000] text-[#FFFFFF]">
    <span className="font-mono text-[12px] tracking-[0.2em] text-[#DDFD6C]">ROUND 2 PARTNER</span>
    <img className="w-[140px] h-auto block m-[4px_0]" src={fiversOnDark} alt="The5ers" width="140" height="74" />
    <p className="m-0 text-[15.5px] leading-[1.6] text-[#BDBDBD]">Runs Round 2 for the top 15 teams, under its own terms.</p>
    <a className="mt-[auto] inline-flex items-center min-h-[44px] font-semibold text-[15px] text-[#DDFD6C]" href="#partner">Why The5ers</a>
    </article>
    </div>
    <div className="rc flex flex-col gap-[18px] mt-[20px]">
    <div className="flex flex-col gap-[8px]"><h3 className="m-0 font-bold [font-stretch:108%] text-[length:clamp(26px,_2.6vw,_36px)] leading-[1.1] text-strong">Coming from another city? <span className="acc font-serif italic font-medium [font-stretch:100%] text-cu-text">Here's how to reach us.</span></h3><p className="m-0 text-[16px] leading-[1.6] text-muted">Bangalore Yeshwanthpur Campus, Nagasandra, near Tumkur Road, Bengaluru 560073.</p></div>
    <div className="grid grid-cols-[repeat(auto-fit,_minmax(min(100%,_240px),_1fr))] gap-[14px]">
    <article className="card [background:var(--card)] border border-card-edge rounded-[20px] p-[24px] flex flex-col gap-[10px]"><span className="w-[44px] h-[44px] rounded-[14px] inline-flex items-center justify-center bg-g-soft border border-g-soft-edge text-cu-text"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2 16l20-6-20-6 4 6-4 6z" /></svg></span><span className="font-mono text-[11.5px] tracking-[0.2em] text-muted">BY AIR</span><h4 className="m-0 text-[18px] text-strong">Kempegowda International Airport</h4><p className="m-0 text-[15px] leading-[1.55] text-muted">About 38 km from campus.</p></article>
    <article className="card [background:var(--card)] border border-card-edge rounded-[20px] p-[24px] flex flex-col gap-[10px]"><span className="w-[44px] h-[44px] rounded-[14px] inline-flex items-center justify-center bg-g-soft border border-g-soft-edge text-cu-text"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 11h14M8 21l2-4M16 21l-2-4" /></svg></span><span className="font-mono text-[11.5px] tracking-[0.2em] text-muted">BY TRAIN</span><h4 className="m-0 text-[18px] text-strong">Yeshwanthpur Railway Station</h4><p className="m-0 text-[15px] leading-[1.55] text-muted">About 8.5 km away. BMTC buses 253P, 258C, 252 and 252A run from the station.</p></article>
    <article className="card [background:var(--card)] border border-card-edge rounded-[20px] p-[24px] flex flex-col gap-[10px]"><span className="w-[44px] h-[44px] rounded-[14px] inline-flex items-center justify-center bg-g-soft border border-g-soft-edge text-cu-text"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M7.5 16V8l4.5 5 4.5-5v8" /></svg></span><span className="font-mono text-[11.5px] tracking-[0.2em] text-muted">BY METRO</span><h4 className="m-0 text-[18px] text-strong">Nagasandra, Green Line</h4><p className="m-0 text-[15px] leading-[1.55] text-muted">The campus is about 2 km from Nagasandra Metro Station.</p></article>
    <article className="card [background:var(--card)] border border-card-edge rounded-[20px] p-[24px] flex flex-col gap-[10px]"><span className="w-[44px] h-[44px] rounded-[14px] inline-flex items-center justify-center bg-g-soft border border-g-soft-edge text-cu-text"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="3" width="16" height="15" rx="3" /><path d="M4 10h16M7 21v-3M17 21v-3" /></svg></span><span className="font-mono text-[11.5px] tracking-[0.2em] text-muted">BY BUS</span><h4 className="m-0 text-[18px] text-strong">From KR Market</h4><p className="m-0 text-[15px] leading-[1.55] text-muted">Buses 263-B, 263-J and 247. Get off at Nagasandra or HMT Layout.</p></article>
    </div>
    <p className="m-0 p-[14px_18px] border border-cu border-dashed rounded-[16px] text-[15px] leading-[1.55] text-soft"><strong className="text-cu-text">Stay for outstation teams:</strong> [Accommodation details to be confirmed by Finovate]. Travel, stay and visa costs are your own.</p>
    </div>
    </div>
    </section>
  )
}
