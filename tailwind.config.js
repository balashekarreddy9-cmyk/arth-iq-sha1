/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#07090E',
        surface: '#0D111A',
        hairline: '#1C2333',
        lift: '#2E3A54',
        cloud: '#F8FAFC',
        silver: '#94A3B8',
        muted: '#64748B',
        accent: '#00E5FF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
