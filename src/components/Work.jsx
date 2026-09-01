import { useEffect, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const videoByCat = {
  clinic: [
'clinic1.mp4',
 'clinic2.mp4'
  ],
  cafe: [
    'cafe.mp4',
    'chill1.mp4',
    'chill 4.mp4',
  ],
  'real-estate': [
    'realestate1.mp4',
    'realestate2.mp4',
  ],
  product: [
    'coca final.mp4',
    'web.mp4',
    'king colddrink.mp4',
  ],
  'Brand Flim': [
    '1st yr.mp4',  ],
};


const baseProjects = [
  { cat: 'clinic', tag: 'Clinic', title: 'informational reel', type: 'Video Edit ' },
  { cat: 'cafe', tag: 'Cafe', title: 'Cinematic Reel', type: 'Video Edit + Shoot' },
  { cat: 'real-estate', tag: 'Real Estate', title: 'Aurelia Heights — Cinematic Walkthrough', type: 'Video Edit ' },
  { cat: 'product', tag: 'Product', title: ' CGI Launch', type: 'CGI + Motion Design' },
  { cat: 'clinic', tag: 'Clinic', title: 'Social Reel', type: 'Short-Form Video' },
  { cat: 'Brand Flim', tag: 'Brand Flim', title: ' Brand Film', type: 'Video Edit + Shoot' },
];

// यहां असली fix है — हर video को अपना अलग project entry बना दो
const projects = baseProjects.flatMap((p) => {
  const sources = Array.isArray(videoByCat[p.cat]) ? videoByCat[p.cat] : [videoByCat[p.cat]];
  return sources.map((src, i) => ({
    ...p,
    src,
    // दूसरे video के लिए title थोड़ा unique बना दो, चाहो तो हटा भी सकते हो
    title: sources.length > 1 ? `${p.title} — Cut ${i + 1}` : p.title,
    key: `${p.title}-${i}`,
  }));
});

const filters = ['all', 'clinic', 'cafe', 'real-estate', 'product'];

function WorkCard({ project, isFirst }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      data-cat={project.cat}
      className={`reveal${visible ? ' visible' : ''} group relative overflow-hidden bg-card ${isFirst ? 'sm:row-span-2' : 'aspect-[3/4]'}`}
      style={{ cursor: 'none' }}
    >
      <video
        className={`absolute inset-0 w-full h-full ${isFirst ? 'min-h-[400px]' : 'min-h-[200px]'} object-cover transition-transform duration-700 group-hover:scale-110`}
        src={project.src}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
      <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/90 to-transparent translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
        <div className="text-[10px] tracking-[2px] uppercase text-lime mb-2">{project.tag}</div>
        <div className="font-display text-[22px] tracking-wide text-white">{project.title}</div>
        <div className="text-xs text-muted mt-1">{project.type}</div>
      </div>
      <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-lime/90 flex items-center justify-center opacity-0 scale-75 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#080808" strokeWidth="2.5"><polygon points="5,3 19,12 5,21" /></svg>
      </div>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState('all');
  const [titleRef, titleVisible] = useReveal();

  const filtered = active === 'all' ? projects : projects.filter(p => p.cat === active);

  return (
    <section id="work" className="px-6 md:px-12 py-24 md:py-32 bg-[#050505]">
      <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
        <div>
          <div className="text-[11px] tracking-[3px] text-muted uppercase flex items-center gap-3 mb-6">
            <span className="block w-10 h-px bg-borderc" />Selected Work
          </div>
          <h2
            ref={titleRef}
            className={`reveal${titleVisible ? ' visible' : ''} font-display leading-[0.95] tracking-tight text-[clamp(40px,6vw,80px)]`}
          >
            Recent sample reels.<br /><span className="text-muted">Built for real businesses.</span>
          </h2>
        </div>
        <div className="flex gap-2 flex-wrap">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-xs tracking-wider uppercase transition-all duration-200 border font-body ${
                active === f
                  ? 'border-lime text-lime bg-lime/5 shadow-[0_0_20px_rgba(200,255,0,0.15)]'
                  : 'border-borderc text-muted hover:border-white/30 hover:text-[#F0F0F0]'
              }`}
              style={{ cursor: 'none' }}
            >
              {f === 'real-estate' ? 'Real Estate' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
        {filtered.map((p, i) => <WorkCard key={p.key} project={p} isFirst={i === 0 && active === 'all'} />)}
      </div>
    </section>
  );
}