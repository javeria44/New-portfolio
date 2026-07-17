/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0F',
        panel: '#131318',
        panel2: '#1B1B22',
        gold: '#C9A24B',
        goldBright: '#E8C874',
        oxblood: '#6B1E2B',
        ivory: '#EDE8DD',
        muted: '#9C9788',
        hairline: '#2A2A32',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
}
