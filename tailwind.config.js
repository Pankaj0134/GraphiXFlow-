/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        lime: '#C8FF00',
        dark: '#080808',
        card: '#111111',
        borderc: '#222222',
        muted: '#888888',
      },
      fontFamily: {
        display: ["'Bebas Neue'", 'sans-serif'],
        body: ["'Inter'", 'sans-serif'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        'grid-drift': { from: { transform: 'translateY(0)' }, to: { transform: 'translateY(60px)' } },
        'cube-spin': {
          from: { transform: 'translate(-50%,-50%) rotateX(15deg) rotateY(0deg)' },
          to: { transform: 'translate(-50%,-50%) rotateX(15deg) rotateY(360deg)' },
        },
        'overlay-fade': {
          '0%,70%': { opacity: 1, pointerEvents: 'all' },
          '100%': { opacity: 0, pointerEvents: 'none' },
        },
        'fade-up': { from: { opacity: 0, transform: 'translateY(40px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        blob: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px,-40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px,20px) scale(0.9)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        'pulse-glow': {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(200,255,0,0.35)' },
          '50%': { boxShadow: '0 0 40px 6px rgba(200,255,0,0.25)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': { from: { transform: 'rotate(0deg)' }, to: { transform: 'rotate(360deg)' } },
        wiggle: {
          '0%,100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        'bounce-x': {
          '0%,100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(6px)' },
        },
        'gradient-x': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        marquee2: { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        'scale-in': { from: { opacity: 0, transform: 'scale(0.85)' }, to: { opacity: 1, transform: 'scale(1)' } },
      },
      animation: {
        marquee: 'marquee 18s linear infinite',
        'grid-drift': 'grid-drift 20s linear infinite',
        'cube-spin': 'cube-spin 12s linear infinite',
        'overlay-fade': 'overlay-fade 2.2s ease forwards',
        blob: 'blob 9s ease-in-out infinite',
        'blob-delay': 'blob 11s ease-in-out infinite 2s',
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite 1s',
        'pulse-glow': 'pulse-glow 2.5s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'spin-slow': 'spin-slow 16s linear infinite',
        wiggle: 'wiggle 3s ease-in-out infinite',
        'bounce-x': 'bounce-x 1.4s ease-in-out infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        'scale-in': 'scale-in .5s cubic-bezier(.22,1,.36,1) forwards',
      },
    },
  },
  plugins: [],
}
