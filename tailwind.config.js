/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Logo-based exact brand palette
        brand: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3a82f6', // Exact dominant logo blue (R=58, G=130, B=246)
          600: '#2563eb', // Royal blue shade
          700: '#1d4ed8', // Deep brand blue
          800: '#1e40af',
          900: '#1e3a8a',
        },
        navy: {
          900: '#070b14', // Deepest architectural black/navy
          800: '#0b1120',
          700: '#0f172a',
          600: '#1e293b',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-manrope)', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.07)',
        'luxury-hover': '0 30px 60px -12px rgba(58, 130, 246, 0.15)',
        'glow': '0 0 25px rgba(58, 130, 246, 0.35)',
      }
    },
  },
  plugins: [],
};
