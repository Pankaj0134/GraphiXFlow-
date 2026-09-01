const dot = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="1" />
  </svg>
);

const items = ['Clinic', 'Cafe', 'Real Estate', 'Product', 'Brand Film', 'CGI Hero Spots', 'Social Reels'];
const highlighted = ['Clinic', 'Cafe', 'Real Estate', 'Product'];

export default function Marquee() {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-borderc py-4 bg-white/[0.01] group">
      <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4">
            <span
              className={`inline-block px-8 font-display text-[32px] tracking-wide transition-colors duration-300 hover:text-lime ${
                highlighted.includes(item) ? 'text-[#F0F0F0]' : 'text-white/[0.15]'
              }`}
            >
              {item}
            </span>
            <span className="opacity-30 shrink-0 text-lime">{dot}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
