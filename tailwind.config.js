/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: '#0F2747',
            50: '#E8EDF3',
            100: '#D1DBE7',
            200: '#A3B7CF',
            300: '#7593B7',
            400: '#476F9F',
            500: '#0F2747',
            600: '#0C1F39',
            700: '#09172B',
            800: '#060F1D',
            900: '#03070E',
          },
          accent: {
            gold: '#C89B3C',
            copper: '#B87333',
            silver: '#C0C0C0',
          },
          dark: '#081423',
          light: '#F5F7FA',
        },
        fontFamily: {
          poppins: ['Poppins', 'sans-serif'],
          inter: ['Inter', 'sans-serif'],
        },
        animation: {
          'fade-in': 'fadeIn 0.6s ease-out forwards',
          'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
          'fade-in-down': 'fadeInDown 0.8s ease-out forwards',
          'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
          'slide-in-right': 'slideInRight 0.8s ease-out forwards',
          'float': 'float 6s ease-in-out infinite',
          'float-delay': 'float 6s ease-in-out 2s infinite',
          'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
          'gradient-x': 'gradientX 15s ease infinite',
          'counter': 'counter 2s ease-out forwards',
          'bounce-gentle': 'bounceGentle 2s infinite',
          'shimmer': 'shimmer 2s linear infinite',
        },
        keyframes: {
          fadeIn: {
            '0%': { opacity: '0' },
            '100%': { opacity: '1' },
          },
          fadeInUp: {
            '0%': { opacity: '0', transform: 'translateY(40px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          fadeInDown: {
            '0%': { opacity: '0', transform: 'translateY(-40px)' },
            '100%': { opacity: '1', transform: 'translateY(0)' },
          },
          slideInLeft: {
            '0%': { opacity: '0', transform: 'translateX(-50px)' },
            '100%': { opacity: '1', transform: 'translateX(0)' },
          },
          slideInRight: {
            '0%': { opacity: '0', transform: 'translateX(50px)' },
            '100%': { opacity: '1', transform: 'translateX(0)' },
          },
          float: {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-20px)' },
          },
          gradientX: {
            '0%, 100%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
          },
          bounceGentle: {
            '0%, 100%': { transform: 'translateY(-5%)' },
            '50%': { transform: 'translateY(0)' },
          },
          shimmer: {
            '0%': { backgroundPosition: '-200% 0' },
            '100%': { backgroundPosition: '200% 0' },
          },
        },
        backgroundSize: {
          '300%': '300%',
        },
      },
    },
    plugins: [],
  };
  