import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 md:px-12 py-5 backdrop-blur-md border-b border-white/5 transition-colors duration-300 ${
        scrolled ? 'bg-dark/95' : 'bg-dark/80'
      }`}
      style={{ cursor: 'none' }}
    >
      <a href="#" className="flex items-center gap-2 font-display text-[22px] tracking-wide text-white no-underline group">
        <span className="w-2 h-2 bg-lime rounded-full inline-block group-hover:animate-ping" />
        Graphixflow
      </a>

      <ul className="hidden md:flex gap-8 list-none">
        {['Services', 'Work', 'Industries', 'Contact'].map(item => (
          <li key={item} className="relative group">
            <a
              href={`#${item.toLowerCase()}`}
              className="text-muted no-underline text-sm tracking-wide transition-colors duration-200 group-hover:text-white"
              style={{ cursor: 'none' }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-lime transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        ))}
      </ul>

      <button
        onClick={() => window.open('https://wa.me/919034950134', '_blank')}
        className="group border border-borderc text-[#F0F0F0] px-5 py-2.5 rounded-full text-[13px] flex items-center gap-2 transition-all duration-300 hover:border-lime hover:text-lime hover:shadow-[0_0_25px_rgba(200,255,0,0.25)]"
        style={{ cursor: 'none' }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform duration-300 group-hover:rotate-12">
          <path d="M3 21l1.65-3.8a9 9 0 113.4 2.9L3 21" />
        </svg>
        WhatsApp Us
      </button>
    </nav>
  );
}
