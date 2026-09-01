import { useReveal } from '../hooks/useReveal';

const industries = [
  {
    name: 'Clinic', sub: "Healthcare brands that need to build trust at first sight — before a patient books.",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
  },
  {
    name: 'Cafe', sub: "F&B brands that live and die by the vibe. We make your space irresistible on a 6-second scroll.",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.5"><path d="M18 8h1a4 4 0 010 8h-1" /><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>
  },
  {
    name: 'Real Estate', sub: "Cinematic walkthroughs and drone aerials that sell the lifestyle, not just the square footage.",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9,22 9,12 15,12 15,22" /></svg>
  },
  {
    name: 'Product', sub: "E-commerce and D2C brands that need photography-grade CGI and launch reels that convert.",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="1.5"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /></svg>
  },
];

function IndustryCard({ ind }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal${visible ? ' visible' : ''} group p-8 md:p-10 border-r border-b lg:border-b-0 border-borderc transition-colors duration-300 hover:bg-[#0e0e0e]`}
      style={{ cursor: 'none' }}
    >
      <div className="w-12 h-12 border border-borderc rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:border-lime group-hover:rotate-6 group-hover:scale-110">
        {ind.icon}
      </div>
      <div className="font-display text-2xl tracking-wide">{ind.name}</div>
      <div className="text-[13px] text-muted mt-2">{ind.sub}</div>
      <div className="inline-flex items-center gap-1.5 mt-4 text-[11px] tracking-wider uppercase text-lime opacity-70 group-hover:opacity-100 transition-opacity">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20,6 9,17 4,12" /></svg>
        Verified deliveries
      </div>
    </div>
  );
}

export default function Industries() {
  const [titleRef, titleVisible] = useReveal();
  return (
    <section id="industries" className="px-6 md:px-12 py-24 md:py-32 bg-dark">
      <div className="text-[11px] tracking-[3px] text-muted uppercase flex items-center gap-3 mb-6">
        <span className="block w-10 h-px bg-borderc" />Industries
      </div>
      <h2
        ref={titleRef}
        className={`reveal${titleVisible ? ' visible' : ''} font-display leading-[0.95] tracking-tight text-[clamp(40px,6vw,80px)]`}
      >
        Four verticals.<br /><span className="text-muted">Deep expertise.</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-borderc mt-16">
        {industries.map(ind => <IndustryCard key={ind.name} ind={ind} />)}
      </div>
    </section>
  );
}
