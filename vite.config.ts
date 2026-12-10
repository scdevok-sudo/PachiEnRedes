import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { existsSync } from 'node:fs'
import { heroImage } from './src/data/hero-image'
import { site } from './src/data/site'

// Título y descripción salen de src/data/site.ts (única fuente): index.html solo trae los marcadores.
function siteMeta(): Plugin {
  const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'site-meta',
    transformIndexHtml: (html) => html.replaceAll('%SITE_TITLE%', esc(site.title)).replaceAll('%SITE_DESCRIPTION%', esc(site.description)),
  }
}

// En dev no hay prerender: /privacidad y /404.html se arman al vuelo con los mismos documentos que genera el build.
function devStaticPages(): Plugin {
  return {
    name: 'dev-static-pages',
    apply: 'serve',
    // preview: /privacidad redirige a /privacidad/ como en el servidor (sin esto muestra la portada)
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url !== '/privacidad') return next()
        res.writeHead(301, { Location: '/privacidad/' }).end()
      })
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = (req.url ?? '').split('?')[0]
        const notFound = path === '/404.html'
        if (!notFound && path !== '/privacidad' && path !== '/privacidad/') return next()
        try {
          const m = await server.ssrLoadModule('/src/entry-server.tsx')
          const assetLinks = ['<link rel="stylesheet" href="/src/styles/index.css" />']
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(notFound ? m.buildNotFoundDocument({ body: m.renderNotFound(), assetLinks }) : m.buildPrivacyDocument({ body: m.renderPrivacy(), assetLinks }))
        } catch (e) {
          next(e)
        }
      })
    },
  }
}

// Precarga las fuentes que pintan el primer viewport (título y texto).
// Vite hashea los archivos, así que se buscan en el bundle por nombre.
function preloadFonts(): Plugin {
  const wanted = [
    /raleway-latin-wght-normal.*\.woff2$/,
    /eb-garamond-latin-400-normal.*\.woff2$/,
    /eb-garamond-latin-400-italic.*\.woff2$/,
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

// Precarga el retrato del hero (es el LCP): AVIF con srcset y sizes idénticos a los del <picture>.
// Los navegadores sin AVIF ignoran el preload por el `type` y piden el WebP desde el <picture>.
function preloadHeroImage(): Plugin {
  return {
    name: 'preload-hero-image',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      const files = Object.keys(ctx.bundle ?? {})
      const set = heroImage.widths.flatMap((w) => {
        const f = files.find((n) => new RegExp(`paz-hero-${w}-.*\\.avif$`).test(n))
        return f ? [`/${f} ${w}w`] : []
      })
      if (set.length === 0) return []
      return [
        {
          tag: 'link',
          injectTo: 'head-prepend' as const,
          attrs: { rel: 'preload', as: 'image', type: 'image/avif', imagesrcset: set.join(', '), imagesizes: heroImage.sizes, fetchpriority: 'high' },
        },
      ]
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteMeta(), devStaticPages(), preloadFonts(), preloadHeroImage()],
  // El botón del currículum aparece solo si existe public/cv-paz-frisenberg.pdf
  define: {
    __HAS_CV__: JSON.stringify(existsSync('public/cv-paz-frisenberg.pdf')),
    // Con este año se calculan los años de experiencia (src/data/experiencia.ts)
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  build: { target: 'es2022' },
})
