import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// CHANGE THIS if you rename the GitHub repo
// e.g. for a repo called "scara-website" -> base: '/scara-website/'
export default defineConfig({
  plugins: [react()],
  base: '/scara-website/',
})
