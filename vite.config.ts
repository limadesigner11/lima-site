import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// "artifact" mode: relative paths + hash routing (for the Claude preview).
// Default mode: absolute paths + clean URLs (for Vercel / GitHub deploy).
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'artifact' ? './' : '/',
  define: { __HASH_ROUTER__: JSON.stringify(mode === 'artifact') },
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
}))
