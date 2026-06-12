/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#050505',
          secondary: '#0F0F0F',
          card: '#141414',
          gold: '#D4AF37',
          'gold-dark': '#B8860B',
          champagne: '#E6C878',
          text: '#F5F5F5',
          muted: '#B3B3B3',
        },
        // Semantic aliases — mapped to new logo identity
        navy: '#050505',
        ivory: '#F5F5F5',
        platinum: '#B3B3B3',
        gold: '#D4AF37',
        'gold-dark': '#B8860B',
        champagne: '#E6C878',
        card: '#141414',
        'light-gray': '#B3B3B3',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 24px 64px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(212, 175, 55, 0.06)',
        'luxury-lg': '0 32px 80px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(212, 175, 55, 0.1)',
        'gold-glow': '0 8px 32px rgba(212, 175, 55, 0.18)',
        card: '0 10px 40px rgba(0, 0, 0, 0.52), 0 2px 8px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(245, 245, 245, 0.05)',
      },
      backgroundImage: {
        'gold-metallic': 'linear-gradient(135deg, #B8860B 0%, #D4AF37 38%, #E6C878 62%, #D4AF37 85%, #B8860B 100%)',
        'gold-metallic-h': 'linear-gradient(90deg, transparent 0%, #B8860B 20%, #D4AF37 50%, #E6C878 70%, #D4AF37 90%, transparent 100%)',
        'gold-shine': 'linear-gradient(135deg, rgba(184, 134, 11, 0.15) 0%, rgba(212, 175, 55, 0.08) 50%, rgba(230, 200, 120, 0.12) 100%)',
        'section-fade': 'linear-gradient(180deg, #050505 0%, #0F0F0F 50%, #050505 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        marquee: 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
