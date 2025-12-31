/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2E7D32',
        secondary: '#1976D2',
        accent: '#FF9800',
        success: '#4CAF50',
        warning: '#FFC107',
        danger: '#F44336',
        neutral: {
          light: '#F5F5F5',
          dark: '#212121',
        },
        background: '#FFFFFF',
        surface: '#FAFAFA',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
        'small': '8px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}

