import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Isi VITE_SITE_URL (mis. https://orocha.com) agar gambar preview WhatsApp/Instagram
  // memakai alamat lengkap. Kosong = tetap jalan, hanya preview gambar yang kurang.
  const env = loadEnv(mode, process.cwd(), '')
  const site = (env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')

  return {
    plugins: [
      react(),
      {
        name: 'site-url',
        transformIndexHtml: (html: string) => html.split('__SITE_URL__').join(site),
      },
    ],
  }
})
