import type { Config } from 'tailwindcss';

/**
 * Kalaa design tokens.
 *
 * Warm neutrals with a single confident primary. The aim is a product that
 * reads as trustworthy and calm to someone who is not especially technical -
 * not a pastel "for women" theme, and not a generic SaaS blue.
 */
const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FDFBF7',
        ink: {
          DEFAULT: '#1F1A17',
          soft: '#4A423C',
          muted: '#7A6F67',
        },
        line: '#E9E2D9',
        primary: {
          DEFAULT: '#A8325A',
          hover: '#8E2749',
          soft: '#FBEDF2',
          ring: '#D98BA8',
        },
        clay: {
          DEFAULT: '#C4622D',
          soft: '#FCF1E8',
        },
        moss: {
          DEFAULT: '#2F7A55',
          soft: '#EAF5EF',
        },
        sky: {
          DEFAULT: '#2C6E9B',
          soft: '#EAF2F8',
        },
        warn: {
          DEFAULT: '#9A6206',
          soft: '#FDF3E2',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      borderRadius: {
        lg: '0.75rem',
        xl: '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(31, 26, 23, 0.04), 0 4px 16px rgba(31, 26, 23, 0.05)',
        lift: '0 2px 4px rgba(31, 26, 23, 0.05), 0 12px 32px rgba(31, 26, 23, 0.09)',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.25s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
