import { useReveal } from '../hooks/useReveal';

const services = [
  { num: '01', name: 'Brand Films', desc: "Cinematic hero videos that tell your brand's story in 60–90 seconds. Shot, directed, and edited in-house." },
  { num: '02', name: 'Social Reels', desc: 'Scroll-stopping short-form content engineered for Instagram and YouTube. Cut for attention in the first 2 seconds.' },
  { num: '03', name: 'CGI & Motion', desc: 'Product visualisations and 3D brand spots without a studio. Photorealistic renders with full creative direction.' },
  { num: '04', name: 'Web Design', desc: 'Conversion-first websites with the same visual language as your films. Not templates — built from scratch.' },
];

function ServiceCard({ service }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal${visible ? ' visible' : ''} group relative overflow-hidden p-8 md:p-10 border-r border-b md:border-b-0 border-borderc transition-all duration-300 hover:bg-[#0e0e0e] hover:-translate-y-1`}
      style={{ cursor: 'none' }}
    >
      <span className="absolute -top-10 -right-10 w-32 h-32 bg-lime/0 group-hover:bg-lime/10 rounded-full blur-2xl transition-all duration-500" />
      <div className="font-display text-5xl text-lime/[0.15] leading-none transition-colors duration-300 group-hover:text-lime/30 relative">{service.num}</div>
      <div className="font-display text-[28px] text-[#F0F0F0] mt-4 tracking-wide relative">{service.name}</div>
      <div className="text-sm text-muted leading-relaxed mt-3 relative">{service.desc}</div>
      <div className="absolute bottom-8 right-8 w-10 h-10 border border-borderc rounded-full flex items-center justify-center transition-all duration-300 group-hover:border-lime group-hover:rotate-45 group-hover:bg-lime/10">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" className="transition-colors duration-300 group-hover:stroke-lime">
          <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7,7 17,7 17,17" />
        </svg>
      </div>
    </div>
  );
}

export default function Services() {
  const [titleRef, titleVisible] = useReveal();

  return (
    <section id="services" className="px-6 md:px-12 py-24 md:py-32 bg-dark">
      <div className="text-[11px] tracking-[3px] text-muted uppercase flex items-center gap-3 mb-6">
        <span className="block w-10 h-px bg-borderc" />
        What We Do
      </div>
      <h2
        ref={titleRef}
        className={`reveal${titleVisible ? ' visible' : ''} font-display leading-[0.95] tracking-tight text-[clamp(40px,6vw,80px)]`}
      >
        Services built<br /><span className="text-muted">for conversion.</span>
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-borderc mt-16">
        {services.map(s => <ServiceCard key={s.num} service={s} />)}
      </div>
    </section>
  );
}
