import { useEffect, useRef } from 'react';

export default function IrisIntro() {
  const holeRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const target = 320;
    const start = performance.now();
    const animate = (now) => {
      const t = Math.min((now - start) / 1000, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      if (holeRef.current) holeRef.current.setAttribute('r', ease * target);
      if (t < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);

    const timer = setTimeout(() => {
      if (overlayRef.current) overlayRef.current.style.display = 'none';
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  const bladeAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-dark animate-overlay-fade"
    >
      <svg className="w-[min(80vw,80vh)] h-[min(80vw,80vh)]" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <mask id="iris-mask">
            <rect width="400" height="400" fill="white" />
            <circle ref={holeRef} cx="200" cy="200" r="0" fill="black" />
          </mask>
        </defs>
        <rect width="400" height="400" fill="#080808" mask="url(#iris-mask)" />
        <g transform="translate(200,200)" className="animate-spin-slow origin-center">
          {bladeAngles.map((deg) => (
            <line key={deg} x1="0" y1="-80" x2="0" y2="-180"
              stroke="#C8FF00" strokeWidth="1" opacity="0.6"
              transform={`rotate(${deg})`} />
          ))}
        </g>
        <circle cx="200" cy="200" r="76" fill="none" stroke="#C8FF00" strokeWidth="1" opacity="0.4" />
        <circle cx="200" cy="200" r="60" fill="none" stroke="#C8FF00" strokeWidth="0.5" opacity="0.25" />
        <text x="200" y="207" textAnchor="middle"
          fontFamily="'Bebas Neue',sans-serif" fontSize="18"
          fill="#C8FF00" opacity="0.9" letterSpacing="3">
          GRAPHIXFLOW
        </text>
      </svg>
    </div>
  );
}
