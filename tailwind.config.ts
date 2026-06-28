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
          navy: '#1a3c6e',
          blue: '#2563eb',
          sky: '#0ea5e9',
          gold: '#f59e0b',
          amber: '#d97706',
          light: '#f0f7ff',
          dark: '#0f1f3d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #1a3c6e 0%, #0ea5e9 100%)',
        'cta-gradient': 'linear-gradient(135deg, #1a3c6e 0%, #2563eb 100%)',
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(26, 60, 110, 0.08), 0 2px 4px -2px rgba(26, 60, 110, 0.06)',
        'card-hover': '0 10px 25px -3px rgba(26, 60, 110, 0.15), 0 4px 6px -4px rgba(26, 60, 110, 0.1)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '1' },
          '100%': { transform: 'scale(2)', opacity: '0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'pulse-ring': 'pulse-ring 1.5s ease-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
