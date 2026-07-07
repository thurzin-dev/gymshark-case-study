/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0A0A0C',
          800: '#111114',
          700: '#16161A',
          600: '#1C1C22',
        },
        volt: '#2E7BFF',
        blue: '#2E7BFF',
        'blue-bright': '#4D9BFF',
        'blue-deep': '#0A3D9E',
        danger: '#FF4D4D',
        steel: '#5B6472',
        muted: '#8A8A94',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        volt: '0 0 0 1px rgba(46,123,255,0.6), 0 0 24px rgba(46,123,255,0.25)',
        'volt-lg': '0 0 0 1px rgba(46,123,255,0.8), 0 0 48px rgba(46,123,255,0.35)',
      },
      keyframes: {
        'marquee-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-right': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        heartbeat: {
          '0%, 100%': { opacity: '0.22' },
          '45%': { opacity: '0.22' },
          '50%': { opacity: '0.5' },
          '55%': { opacity: '0.28' },
          '60%': { opacity: '0.44' },
        },
        'bounce-cue': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(10px)' },
        },
        'pr-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(46,123,255,0.45)' },
          '50%': { boxShadow: '0 0 0 10px rgba(46,123,255,0)' },
        },
        rep: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
      },
      animation: {
        'marquee-left': 'marquee-left 26s linear infinite',
        'marquee-right': 'marquee-right 26s linear infinite',
        heartbeat: 'heartbeat 3.4s ease-in-out infinite',
        'bounce-cue': 'bounce-cue 1.6s ease-in-out infinite',
        'pr-pulse': 'pr-pulse 2.2s ease-out infinite',
      },
    },
  },
  plugins: [],
}
