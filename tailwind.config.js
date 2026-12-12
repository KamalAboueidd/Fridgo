/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light mode colors (default)
        lightBg: '#F8FAFC',
        lightSurface: '#FFFFFF',
        lightBorder: '#E2E8F0',
        lightText: '#0F172A',
        lightMuted: '#64748B',

        // Dark mode colors (True deep neutral darkness)
        darkBg: '#09090B',
        darkSurface: '#121214',
        darkElevated: '#18181B',
        darkBorder: 'rgba(255, 255, 255, 0.06)',
        darkText: '#FAFAFA',
        darkMuted: '#A1A1AA',

        // Core accents (dual theme adaptive)
        accent: {
          DEFAULT: '#10B981', // Mint Green for fresh food
          coral: '#FF6B35',   // Coral Orange for cooking/actions
          glow: 'rgba(16, 185, 129, 0.15)',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'premium-light': '0 10px 30px -10px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.02)',
        'premium-dark': '0 10px 30px -10px rgba(0, 0, 0, 0.6)',
        'accent-glow': '0 0 20px rgba(16, 185, 129, 0.35)',
        'coral-glow': '0 0 20px rgba(255, 107, 53, 0.35)',
      },
      backdropBlur: {
        xl: '24px',
      }
    },
  },
  plugins: [],
}
