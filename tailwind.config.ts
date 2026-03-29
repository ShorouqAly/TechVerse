import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00ff88',
        secondary: '#00d4ff',
        accent: '#ff006e',
        dark: '#0a0e27',
        'dark-alt': '#151932',
        'dark-light': '#1e2642',
        text: '#e0e6ff',
        muted: '#8892b3',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        exo: ['"Exo 2"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #00ff88, #00d4ff)',
      },
      boxShadow: {
        glow: '0 10px 30px rgba(0,255,136,0.3)',
        'glow-lg': '0 25px 50px rgba(0,255,136,0.35)',
        'glow-hover': '0 15px 40px rgba(0,255,136,0.5)',
      },
      keyframes: {
        bgMove: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '50%': { transform: 'translate(-50px,-50px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        popupSlide: {
          from: { transform: 'scale(0.8)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
      },
      animation: {
        bgMove: 'bgMove 20s ease-in-out infinite',
        fadeUp: 'fadeUp 0.6s ease both',
        popupSlide: 'popupSlide 0.5s ease',
      },
    },
  },
  plugins: [],
};

export default config;
