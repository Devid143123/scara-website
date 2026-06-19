/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary:   { 50:'#e6f7f8', 100:'#b8eaec', 500:'#00979D', 600:'#007a7f', 700:'#006065' },
        accent:    { 500:'#FF6B35', 600:'#e85a2a' },
        dark:      { 900:'#0f1419', 800:'#1a2128', 700:'#2a3138' },
      },
      fontFamily: {
        sans: ['Inter','system-ui','sans-serif'],
        mono: ['JetBrains Mono','Monaco','monospace'],
      },
    },
  },
  plugins: [],
}
