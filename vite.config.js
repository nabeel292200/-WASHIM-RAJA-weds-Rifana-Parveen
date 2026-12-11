import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' lets the build work in a sub-folder (GitHub Pages) as well as on a root domain.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5180 },
})
