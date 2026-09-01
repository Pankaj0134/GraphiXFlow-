import { useReveal } from '../hooks/useReveal';

const steps = [
  { num: '01', name: 'Discovery Call', desc: "We hear your brand, goals, and audience. 30 minutes, zero jargon. You leave with a clear plan and sample direction.", days: 'Day 1' },
  { num: '02', name: 'Script & Storyboard', desc: "Full pre-production deck: shot list, mood boards, script, locations. Nothing goes on set without your sign-off.", days: 'Days 2–4' },
  { num: '03', name: 'Shoot Day', desc: "One focused production day. Our crew handles direction, lighting, and audio so you don't have to manage anything.", days: 'Day 5' },
  { num: '04', name: 'Edit & Deliver', desc: "First cut in 72 hours. Two revision rounds included. Final files delivered for every platform simultaneously.", days: 'Days 6–10' },
];

function ProcessItem({ step }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal${visible ? ' visible' : ''} group grid grid-cols-[50px_1fr] md:grid-cols-[80px_1fr_auto] gap-4 md:gap-8 items-center py-8 border-b border-borderc transition-all duration-300 hover:bg-[#0e0e0e] hover:rounded hover:px-4 hover:-mx-4`}
      style={{ cursor: 'none' }}
    >
      <div className="font-display text-5xl text-white/[0.08] leading-none transition-colors duration-300 group-hover:text-lime/20">{step.num}</div>
      <div>
        <div className="font-display text-[32px] tracking-wide flex items-center gap-3">
          {step.name}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2" className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
          </svg>
        </div>
        <div className="text-sm text-muted leading-relaxed mt-1.5 max-w-[480px]">{step.desc}</div>
      </div>
      <div className="text-[13px] text-lime tracking-wide whitespace-nowrap col-span-2 md:col-span-1">{step.days}</div>
    </div>
  );
}

export default function Process() {
  const [titleRef, titleVisible] = useReveal();
  return (
    <section id="process" className="px-6 md:px-12 py-24 md:py-32 bg-[#050505]">
      <div className="text-[11px] tracking-[3px] text-muted uppercase flex items-center gap-3 mb-6">
        <span className="block w-10 h-px bg-borderc" />How It Works
      </div>
      <h2
        ref={titleRef}
        className={`reveal${titleVisible ? ' visible' : ''} font-display leading-[0.95] tracking-tight text-[clamp(40px,6vw,80px)]`}
      >
        From brief to<br /><span className="text-muted">delivered — fast.</span>
      </h2>
      <div className="mt-16">
        {steps.map(s => <ProcessItem key={s.num} step={s} />)}
      </div>
    </section>
  );
}
