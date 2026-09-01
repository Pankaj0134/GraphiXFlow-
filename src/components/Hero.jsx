import { useEffect, useState } from 'react';

const BG_IMAGE = 'https://images.pexels.com/photos/25526512/pexels-photo-25526512.jpeg?auto=compress&cs=tinysrgb&w=1920';
const SHOWREEL_SRC = 'coca final.mp4'; // Replace with your actual showreel video source

// Small reusable butterfly component — randomly re-targets its position every few seconds
function Butterfly({ color, size, initialDelay, speed }) {
  const [pos, setPos] = useState({ x: Math.random() * 80 + 5, y: Math.random() * 70 + 5 });
  const [flip, setFlip] = useState(false);

  useEffect(() => {
    const moveToRandomSpot = () => {
      const newX = Math.random() * 85 + 5; // 5% - 90% of viewport width
      const newY = Math.random() * 75 + 5; // 5% - 80% of viewport height
      setFlip(newX < pos.x); // face direction of travel
      setPos({ x: newX, y: newY });
    };

    const timer = setInterval(moveToRandomSpot, speed);
    return () => clearInterval(timer);
  }, [pos.x, speed]);

  return (
    <div
      className="absolute pointer-events-none z-[6] hidden md:block"
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        transition: `left ${speed - 300}ms ease-in-out, top ${speed - 300}ms ease-in-out`,
        transitionDelay: `${initialDelay}ms`,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        style={{
          transform: flip ? 'scaleX(-1)' : 'none',
          filter: `drop-shadow(0 0 8px ${color}) drop-shadow(0 0 16px ${color})`,
          animation: 'butterflyFlap 0.35s ease-in-out infinite alternate',
        }}
      >
        <path d="M20 20 C10 5, 0 8, 2 18 C3 24, 12 24, 20 20 Z" fill={color} opacity="0.85" />
        <path d="M20 20 C30 5, 40 8, 38 18 C37 24, 28 24, 20 20 Z" fill={color} opacity="0.85" />
        <path d="M20 20 C12 30, 4 30, 5 24 C6 21, 14 21, 20 20 Z" fill={color} opacity="0.6" />
        <path d="M20 20 C28 30, 36 30, 35 24 C34 21, 26 21, 20 20 Z" fill={color} opacity="0.6" />
        <line x1="20" y1="14" x2="20" y2="26" stroke="#111" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

// Reusable 3D camera — same visual, positioned via className passed from parent
function Camera3D({ side, tilt }) {
  return (
    <div
      className={`absolute top-1/2 ${side} hidden lg:block pointer-events-none z-[5]`}
      style={{
        transform: `translateY(-50%) perspective(900px) rotateY(${tilt.x * 25}deg) rotateX(${-tilt.y * 25}deg)`,
        transformStyle: 'preserve-3d',
        transition: 'transform 0.15s ease-out',
        width: '140px',
        height: '100px',
      }}
    >
      {/* Camera body */}
      <div
        style={{
          position: 'absolute',
          width: '140px',
          height: '90px',
          top: '10px',
          border: '1.5px solid rgba(200,255,0,0.6)',
          background: 'rgba(200,255,0,0.05)',
          backdropFilter: 'blur(2px)',
          borderRadius: '10px',
          boxShadow: '0 0 30px rgba(200,255,0,0.25), inset 0 0 20px rgba(200,255,0,0.08)',
        }}
      />
      {/* Lens */}
      <div
        style={{
          position: 'absolute',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          top: '30px',
          left: '40px',
          border: '2px solid rgba(200,255,0,0.9)',
          background: 'radial-gradient(circle, rgba(200,255,0,0.15) 0%, transparent 70%)',
          transform: 'translateZ(40px)',
          boxShadow: '0 0 25px rgba(200,255,0,0.5), inset 0 0 15px rgba(200,255,0,0.3)',
        }}
      />
      {/* Inner lens glow dot */}
      <div
        style={{
          position: 'absolute',
          width: '18px',
          height: '18px',
          borderRadius: '50%',
          top: '51px',
          left: '61px',
          background: 'rgba(200,255,0,0.9)',
          transform: 'translateZ(55px)',
          boxShadow: '0 0 20px 6px rgba(200,255,0,0.7)',
        }}
      />
      {/* Top viewfinder bump */}
      <div
        style={{
          position: 'absolute',
          width: '35px',
          height: '18px',
          top: '-6px',
          left: '15px',
          border: '1.5px solid rgba(200,255,0,0.6)',
          background: 'rgba(200,255,0,0.06)',
          borderRadius: '4px',
          transform: 'translateZ(10px)',
        }}
      />
      {/* Side light flash */}
      <div
        style={{
          position: 'absolute',
          width: '16px',
          height: '16px',
          top: '18px',
          right: '6px',
          borderRadius: '3px',
          background: 'rgba(255,235,150,0.9)',
          transform: 'translateZ(20px)',
          boxShadow: '0 0 18px 8px rgba(255,235,150,0.6)',
          animation: 'flashBlink 2.5s ease-in-out infinite',
        }}
      />
    </div>
  );
}

export default function Hero() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Mouse-follow 3D cameras — tracks cursor, converts to rotation degrees
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { num: '50+', label: 'Projects Shipped' },
    { num: '4', label: 'Verticals Served' },
    { num: '100%', label: 'In-House Craft' },
    { num: '3x', label: 'Avg. Engagement Lift' },
  ];

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 md:px-12 pt-32 pb-16 relative overflow-hidden"
    >
      {/* Studio photo background — unchanged, original image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BG_IMAGE})`, filter: 'saturate(1.1)' }}
      />
      <div className="absolute inset-0 bg-[#080808]/80" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_35%,rgba(200,255,0,0.16)_0%,transparent_65%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/85" />
      <div className="absolute inset-0 noise-bg" />

      {/* Floating creative blobs */}
      <span className="absolute top-10 left-[10%] w-72 h-72 bg-lime/10 rounded-full blur-3xl animate-blob pointer-events-none" />
      <span className="absolute bottom-0 right-[10%] w-96 h-96 bg-lime/5 rounded-full blur-3xl animate-blob-delay pointer-events-none" />

      {/* Mouse-reactive 3D cameras — right (original) + left (duplicate) */}
      <Camera3D side="right-[8%]" tilt={tilt} />
      <Camera3D side="left-[8%]" tilt={tilt} />

      {/* Random-flying butterflies */}
      <Butterfly color="#C8FF00" size={30} initialDelay={0} speed={3500} />
      <Butterfly color="#FFE066" size={24} initialDelay={400} speed={4200} />
      <Butterfly color="#C8FF00" size={20} initialDelay={800} speed={3800} />
            <Butterfly color="#C8FF00" size={30} initialDelay={0} speed={3500} />
      <Butterfly color="#FFE066" size={29} initialDelay={500} speed={3000} />

      {/* Content */}
      <div className="max-w-3xl relative z-10 flex flex-col items-center">
        <div className="text-[11px] tracking-[3px] text-muted uppercase mb-6 flex items-center gap-3 animate-scale-in">
          <span className="block w-10 h-px bg-muted" />
          A Creative Studio — Est. 2025
          <span className="block w-10 h-px bg-muted" />
        </div>

        <h1 className="font-display leading-[0.95] tracking-tight text-[clamp(38px,7vw,84px)]">
          <span className="block animate-scale-in [animation-delay:.05s] opacity-0 [animation-fill-mode:forwards]">We turn brands into</span>
          <span className="block text-shimmer italic animate-gradient-x animate-scale-in [animation-delay:.15s] opacity-0 [animation-fill-mode:forwards]">
            cinema.
          </span>
          <span className="block text-white animate-scale-in [animation-delay:.25s] opacity-0 [animation-fill-mode:forwards]">
            Shoot. Edit. CGI. Web.
          </span>
        </h1>

        <p className="text-base text-muted max-w-[520px] leading-relaxed mt-6">
          Graphixflow is a video-first studio building scroll-stopping ads, CGI hero spots and conversion-ready websites for clinics, cafes, real estate and product brands.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
          <button
            onClick={() => setShowreelOpen(true)}
            className="group bg-lime text-dark px-8 py-3.5 rounded-full text-sm font-semibold border-none flex items-center gap-2.5 font-body transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(200,255,0,0.4)] animate-pulse-glow"
            style={{ cursor: 'none' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-300 group-hover:scale-110">
              <polygon points="5,3 19,12 5,21" />
            </svg>
            Play Showreel
          </button>
          <button
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            className="group bg-transparent border border-borderc px-6 py-3.5 rounded-full text-muted text-sm flex items-center gap-2 transition-all duration-200 hover:text-[#F0F0F0] hover:border-white/30 font-body"
            style={{ cursor: 'none' }}
          >
            See our work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="animate-bounce-x">
              <line x1="12" y1="5" x2="12" y2="19" />
              <polyline points="19,12 12,19 5,12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-14 border-t border-borderc pt-8">
          {stats.map((s, i) => (
            <div key={s.label} className="animate-scale-in opacity-0 [animation-fill-mode:forwards]" style={{ animationDelay: `${0.3 + i * 0.1}s` }}>
              <div className="font-display text-5xl text-white leading-none">{s.num}</div>
              <div className="text-[11px] tracking-wider text-muted uppercase mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Showreel modal */}
      {showreelOpen && (
        <div
          className="fixed inset-0 z-[300] bg-black/90 flex items-center justify-center p-6 animate-scale-in"
          onClick={() => setShowreelOpen(false)}
          style={{ cursor: 'none' }}
        >
          <div className="relative w-full max-w-4xl aspect-video" onClick={(e) => e.stopPropagation()}>
            <video
              src={SHOWREEL_SRC}
              autoPlay
              controls
              className="w-full h-full rounded-lg shadow-[0_0_60px_rgba(200,255,0,0.15)]"
            />
            <button
              onClick={() => setShowreelOpen(false)}
              className="absolute -top-12 right-0 text-white/80 hover:text-lime text-sm flex items-center gap-2 transition-colors"
              style={{ cursor: 'none' }}
            >
              Close
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}