/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#27628B',
          50: '#EEF5FA',
          100: '#D9EAF4',
          200: '#B6D4E7',
          300: '#88B6D2',
          400: '#5A94B8',
          500: '#3B789D',
          600: '#27628B',
          700: '#205274',
          800: '#1B4662',
          900: '#16384F',
          950: '#102A3B',
        },
        blue: {
          50: '#EEF5FA',
          100: '#D9EAF4',
          200: '#B6D4E7',
          300: '#88B6D2',
          400: '#5A94B8',
          500: '#3B789D',
          600: '#27628B',
          700: '#205274',
          800: '#1B4662',
          900: '#16384F',
          950: '#102A3B',
        },
        // Orange is MedLabConvo's only supplementary accent (#DE6129).
        teal: {
          DEFAULT: '#DE6129',
          50: '#FDF3ED',
          100: '#FBE3D5',
          200: '#F7C5AA',
          300: '#F09E76',
          400: '#E77E4D',
          500: '#DE6129',
          600: '#C24F1E',
          700: '#A03F18',
          800: '#7E3214',
          900: '#602711',
        },
        // Kept as compatibility tokens, mapped to brand blue shades.
        navy: {
          DEFAULT: '#27628B',
          50: '#EEF5FA',
          100: '#D9EAF4',
          200: '#B6D4E7',
          300: '#88B6D2',
          400: '#5A94B8',
          500: '#3B789D',
          600: '#27628B',
          700: '#205274',
          800: '#1B4662',
          900: '#16384F',
          950: '#27628B',
        },
        sand: {
          50: '#FFFFFF',
          100: '#F7FAFC',
          200: '#EEF4F8',
          300: '#DCE8F0',
        },
        ink: '#000000',
      },
      boxShadow: {
        soft: '0 18px 50px -24px rgba(39, 98, 139, 0.26)',
        card: '0 12px 34px -20px rgba(39, 98, 139, 0.20)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
    }
  }
};
