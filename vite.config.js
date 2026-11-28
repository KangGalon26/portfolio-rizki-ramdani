import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative base so the built site works on GitHub Pages (project sub-path),
  // Netlify, Vercel, or any static host without config changes.
  base: './',
})
