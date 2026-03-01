import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['Share Tech Mono', 'monospace'],
        display: ['Orbitron', 'sans-serif'],
        body: ['Exo 2', 'sans-serif'],
      },
      colors: {
        void: '#020408',
        deep: '#050d14',
        panel: '#0a1520',
        card: '#0d1e2e',
        hover: '#122538',
        border: '#0e2a40',
        emerald: { neon: '#00ffa3' },
        cyan: { neon: '#00d4ff' },
        purple: { neon: '#b44dff' },
        pink: { neon: '#ff3d9a' },
        gold: { neon: '#ffc847' },
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 1.5s step-end infinite',
        'kz-glow': 'kzGlow 1.5s ease-in-out infinite',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.3' } },
        kzGlow: { '0%,100%': { boxShadow: '0 0 10px rgba(0,255,163,0.3)' }, '50%': { boxShadow: '0 0 25px rgba(0,255,163,0.6)' } },
        slideUp: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
      },
    },
  },
  plugins: [],
}
export default config
