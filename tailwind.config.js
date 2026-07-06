/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#FFF7FA',
        rose: {
          DEFAULT: '#FF6FA5',
          soft: '#FFB4CE',
          pale: '#F3D6E6'
        },
        plum: '#4A2545',
        sage: '#8FBFA0',
        coral: '#E4756B'
      },
      fontFamily: {
        display: ['Fredoka', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif']
      },
      borderRadius: {
        blob: '42% 58% 63% 37% / 41% 44% 56% 59%'
      },
      keyframes: {
        'pulse-slow': {
          '0%, 100%': { transform: 'scale(1)', borderRadius: '42% 58% 63% 37% / 41% 44% 56% 59%' },
          '50%': { transform: 'scale(1.04)', borderRadius: '58% 42% 37% 63% / 54% 41% 59% 46%' }
        }
      },
      animation: {
        'pulse-slow': 'pulse-slow 6s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
