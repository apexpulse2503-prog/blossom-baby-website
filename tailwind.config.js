/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#F47FB0',
        'primary-light': '#FFD6E8',
        'primary-dark': '#E05A8A',
        accent: '#A7E5D5',
        'accent-dark': '#7DCFBD',
        gold: '#F5C45D',
        'gold-dark': '#E0A830',
        leia: '#B98AF8',
        'leia-dark': '#9A6AE8',
        bg: '#FFF9F8',
        card: '#FFFFFF',
        'text-primary': '#2E2347',
        'text-secondary': '#6D6485',
        'text-muted': '#9E95B5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 2px 20px rgba(244, 127, 176, 0.08)',
        card: '0 4px 32px rgba(46, 35, 71, 0.06)',
        glow: '0 0 40px rgba(244, 127, 176, 0.2)',
        'glow-accent': '0 0 40px rgba(167, 229, 213, 0.3)',
        float: '0 8px 48px rgba(46, 35, 71, 0.12)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #F47FB0 0%, #FFD6E8 100%)',
        'gradient-warm': 'linear-gradient(135deg, #FFF9F8 0%, #FFD6E8 50%, #FFF9F8 100%)',
        'gradient-hero': 'linear-gradient(160deg, rgba(255,249,248,0.9) 0%, rgba(255,214,232,0.7) 100%)',
        'gradient-leia': 'linear-gradient(135deg, #B98AF8 0%, #F47FB0 100%)',
        'gradient-gold': 'linear-gradient(135deg, #F5C45D 0%, #F47FB0 100%)',
        'gradient-accent': 'linear-gradient(135deg, #A7E5D5 0%, #B98AF8 100%)',
      },
      fill: {
        'gold': '#F5C45D',
        'primary': '#F47FB0',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'blossom': 'blossom 15s linear infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'ping-slow': 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blossom: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100vh) rotate(360deg)', opacity: '0' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(244, 127, 176, 0.3)' },
          '50%': { boxShadow: '0 0 60px rgba(244, 127, 176, 0.6)' },
        },
      },
    },
  },
  plugins: [],
};
