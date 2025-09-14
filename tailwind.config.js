/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230, 15%, 95%)',
        accent: 'hsl(170, 60%, 45%)',
        primary: 'hsl(240, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        'primary-50': 'hsl(240, 100%, 98%)',
        'primary-100': 'hsl(240, 95%, 95%)',
        'primary-600': 'hsl(240, 80%, 50%)',
        'primary-700': 'hsl(240, 75%, 45%)',
        'accent-50': 'hsl(170, 60%, 95%)',
        'accent-600': 'hsl(170, 60%, 45%)',
        'gray-50': 'hsl(0, 0%, 98%)',
        'gray-100': 'hsl(0, 0%, 95%)',
        'gray-200': 'hsl(0, 0%, 90%)',
        'gray-300': 'hsl(0, 0%, 80%)',
        'gray-400': 'hsl(0, 0%, 60%)',
        'gray-500': 'hsl(0, 0%, 50%)',
        'gray-600': 'hsl(0, 0%, 40%)',
        'gray-700': 'hsl(0, 0%, 30%)',
        'gray-800': 'hsl(0, 0%, 20%)',
        'gray-900': 'hsl(0, 0%, 10%)',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}