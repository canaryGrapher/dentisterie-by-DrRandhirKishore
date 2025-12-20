import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#733895',
          gold: '#FDB813',
          glow: '#FFE3A3',
          wood: '#B2967D',
          teal: '#2D5A5E',
          cream: '#F9F8F6',
          stone: '#E5E7EB',
          dark: '#111111',
          offwhite: '#FDFCFB',
          whatsapp: '#25D366',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        'serif-elegant': ['Cormorant Garamond', 'serif'],
      },
      backgroundImage: {
        'glow-gradient': 'linear-gradient(to right, #FFE3A3 0%, transparent 100%)',
        'checkered': 'linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(-45deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f0f0f0 75%), linear-gradient(-45deg, transparent 75%, #f0f0f0 75%)',
      },
    },
  },
  plugins: [],
};

export default config;

