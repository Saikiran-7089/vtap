/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./apps/frontend/src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./apps/frontend/src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./apps/frontend/src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0b4da2',
          light: '#1e88e5',
          dark: '#073b80',
        },
        accent: {
          DEFAULT: '#e06e1b',
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};
