import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Precarga las fuentes que pintan el primer viewport (título y texto).
// Vite hashea los archivos, así que se buscan en el bundle por nombre.
function preloadFonts(): Plugin {
  const wanted = [
    /bricolage-grotesque-latin-opsz-normal.*\.woff2$/,
    /dm-sans-latin-opsz-normal.*\.woff2$/,
  ]
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      const files = Object.keys(ctx.bundle ?? {})
      const tags = wanted.flatMap((re) => {
        const f = files.find((n) => re.test(n))
        return f
          ? [{ tag: 'link', injectTo: 'head' as const, attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' } }]
          : []
      })
      return tags
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadFonts()],
  build: { target: 'es2022' },
})
