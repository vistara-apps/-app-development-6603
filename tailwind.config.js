/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220, 15%, 10%)',
        'accent': 'hsl(170, 70%, 50%)',
        'primary': 'hsl(220, 70%, 50%)',
        'surface': 'hsl(220, 15%, 15%)',
        'text-primary': 'hsl(0, 0%, 95%)',
        'text-secondary': 'hsl(0, 0%, 70%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 0px 16px hsla(0, 0%, 0%, 0.3)',
      },
    },
  },
  plugins: [],
}