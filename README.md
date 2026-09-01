# Graphixflow — React + Tailwind CSS

Creative studio landing page rebuilt with **React (Vite) + Tailwind CSS**, with extra micro-animations layered in (floating gradient blobs, shimmering hero text, pulse-glow CTAs, hover-tilt cards, animated underlines, staggered scroll reveals, spinning intro iris, marquee, 3D rotating cube).

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Structure

- `src/components/` — one component per section (Hero, Services, Work, Industries, Process, Contact, Navbar, Footer, Marquee, Cursor, IrisIntro)
- `src/hooks/useReveal.js` — IntersectionObserver hook powering scroll-reveal animation
- `tailwind.config.js` — custom colors (lime/dark/card/border/muted) + custom keyframes/animations (blob, float, pulse-glow, shimmer, marquee, cube-spin, grid-drift, bounce-x, gradient-x, scale-in)
"# GraphiXFlow-" 
