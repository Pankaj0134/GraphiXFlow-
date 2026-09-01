import { useEffect, useRef } from 'react';

export default function Cursor() {
  const curRef = useRef(null);
  const trailRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (curRef.current) {
        curRef.current.style.left = e.clientX + 'px';
        curRef.current.style.top = e.clientY + 'px';
      }
    };
    document.addEventListener('mousemove', move);
    const interval = setInterval(() => {
      if (trailRef.current) {
        trailRef.current.style.left = pos.current.x + 'px';
        trailRef.current.style.top = pos.current.y + 'px';
      }
    }, 80);
    return () => { document.removeEventListener('mousemove', move); clearInterval(interval); };
  }, []);

  return (
    <>
      <div
        ref={curRef}
        className="fixed w-3 h-3 bg-lime rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out shadow-[0_0_12px_rgba(200,255,0,0.8)]"
      />
      <div
        ref={trailRef}
        className="fixed w-10 h-10 rounded-full border border-lime/40 pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-150 ease-out animate-pulse-glow"
      />
    </>
  );
}
