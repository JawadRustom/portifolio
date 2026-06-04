import type { Config } from 'tailwindcss'

const config = {
  content: ['./pages/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-manrope)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        background: '#e9eaee',
        foreground: '#002041',
        surface: '#dde0e7',
        border: '#c5cad5',
        input: '#c5cad5',
        ring: '#ea746c',
        primary: {
          DEFAULT: '#002041',
          foreground: '#e9eaee',
        },
        secondary: {
          DEFAULT: '#f08a84',
          foreground: '#002041',
        },
        muted: {
          DEFAULT: '#d5d9e2',
          foreground: '#516171',
        },
        accent: {
          DEFAULT: '#ea746c',
          foreground: '#ffffff',
        },
        card: {
          DEFAULT: '#002041',
          foreground: '#e9eaee',
          muted: '#aab5c3',
          border: '#29465f',
        },
      },
      borderRadius: {
        lg: '0.5rem',
        md: '0.375rem',
        sm: '0.25rem',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config

export default config
