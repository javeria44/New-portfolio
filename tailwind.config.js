/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        ink: '#08070F',
        panel: '#100E1C',
        panel2: '#171429',
        indigo: '#5B3DF5',
        indigoBright: '#7C5CFF',
        indigoDeep: '#3F27B8',
        lilac: '#E8DEFF',
        lilacSoft: '#C9BAFF',
        ivory: '#F5F3FF',
        muted: '#9791B5',
        hairline: '#241F3B',
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      backgroundImage: {
        'grad-primary': 'linear-gradient(135deg, #5B3DF5 0%, #8B6BFF 50%, #E8DEFF 100%)',
        'grad-text': 'linear-gradient(90deg, #E8DEFF 0%, #B69CFF 50%, #5B3DF5 100%)',
        'grad-radial-indigo': 'radial-gradient(circle, rgba(91,61,245,0.35) 0%, rgba(91,61,245,0) 70%)',
        'grad-radial-lilac': 'radial-gradient(circle, rgba(232,222,255,0.25) 0%, rgba(232,222,255,0) 70%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(91,61,245,0.45)',
        glowLg: '0 0 80px rgba(91,61,245,0.35)',
        card: '0 20px 60px -25px rgba(91,61,245,0.5)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-40px, 30px) scale(1.1)' },
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.9)', opacity: 0 },
          '60%': { transform: 'scale(1.03)', opacity: 1 },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        float: 'float 14s ease-in-out infinite',
        floatSlow: 'floatSlow 18s ease-in-out infinite',
        gradientShift: 'gradientShift 8s ease infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        bounceIn: 'bounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
