import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite-konfiguration.
// base är satt till './' så att bygget fungerar både på Netlify och
// i en underkatalog (t.ex. GitHub Pages) utan extra konfiguration.
export default defineConfig({
  plugins: [react()],
  base: './',
})
