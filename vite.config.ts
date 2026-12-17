import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Deep links use query parameters. Unknown paths should return 404 even in preview.
export default defineConfig({ appType: 'mpa', base: process.env.VITE_BASE_PATH || './', plugins: [react()] })
