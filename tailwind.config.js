import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        editorial: {
          canvas: 'rgb(var(--color-canvas) / <alpha-value>)',
          surface: 'rgb(var(--color-surface) / <alpha-value>)',
          accent: '#F5EE84',
          display: '#E5DC68',
          ink: 'rgb(var(--color-ink) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
          olive: 'rgb(var(--color-olive) / <alpha-value>)',
          emerald: '#047857',
        },
        brand: {
          bg: 'rgb(var(--color-canvas) / <alpha-value>)',
          surface: 'rgb(var(--color-surface) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)',
          emerald: '#047857',
          cyan: '#06b6d4',
          sky: '#0ea5e9',
          amber: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['"Poppins"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [typography],
};
