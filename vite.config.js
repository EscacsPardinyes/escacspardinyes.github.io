import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { compression } from 'vite-plugin-compression2'
import path from 'path'
import { pathToFileURL } from 'url'

// news.js holds every article in 4 languages. The client never imports it directly:
// - virtual:latest-news: the latest 3 items without content/gallery, for the home page;
// - virtual:news/<lang>: every item with only that language's texts, for the news pages
//   and the search (src/data/newsByLang.js), so a visitor downloads a quarter of the text.
const NEWS_LANGS = ['ca', 'es', 'en', 'fr']

// { ca, es, en, fr } -> { [lang]: ... }; other values unchanged
const pickLang = (item, lang) => Object.fromEntries(Object.entries(item).map(([k, v]) =>
  [k, v && typeof v === 'object' && !Array.isArray(v) && 'ca' in v ? { [lang]: v[lang] ?? v.ca } : v]))

function newsModules() {
  const latestId = 'virtual:latest-news'
  const langPrefix = 'virtual:news/'
  const newsFile = path.resolve('src/data/news.js')
  const newsDir = path.resolve('src/data/news') + path.sep
  const newsFrFile = path.resolve('src/data/news-fr.js')
  const ids = [latestId, ...NEWS_LANGS.map((l) => langPrefix + l)]
  return {
    name: 'news-modules',
    resolveId(id) {
      if (ids.includes(id)) return '\0' + id
    },
    async load(id) {
      if (!id.startsWith('\0') || !ids.includes(id.slice(1))) return
      const vid = id.slice(1)
      this.addWatchFile(newsFile)
      this.addWatchFile(newsFrFile)
      const { news } = await import(`${pathToFileURL(newsFile).href}?t=${Date.now()}`)
      if (vid === latestId) {
        const latest = [...news]
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 3)
          .map(({ id, title, date, category, image, summary }) => ({ id, title, date, category, image, summary }))
        return `export const latestNews = ${JSON.stringify(latest)};`
      }
      const lang = vid.slice(langPrefix.length)
      return `export const news = ${JSON.stringify(news.map((item) => pickLang(item, lang)))};`
    },
    handleHotUpdate({ file, server }) {
      const resolved = path.resolve(file)
      if (resolved !== newsFile && resolved !== newsFrFile && !resolved.startsWith(newsDir)) return
      for (const vid of ids) {
        const mod = server.moduleGraph.getModuleById('\0' + vid)
        if (mod) server.moduleGraph.invalidateModule(mod)
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3001,
  },
  plugins: [
    react(),
    newsModules(),
    compression(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['img/icons/apple-touch-icon.png'],
      manifest: {
        name: 'Club Escacs Pardinyes',
        short_name: 'CE Pardinyes',
        description: 'La gran família dels escacs a Lleida',
        lang: 'ca',
        start_url: '/',
        theme_color: '#ffc107', // same as --primary and the theme-color meta in index.html / SEO.jsx
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: '/img/icons/pwa-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/img/icons/pwa-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            // Logo with padding so Android's circular/rounded masks don't crop it
            src: '/img/icons/pwa-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        // Precache only code and fonts; gallery images (~48 MB) are cached on demand below.
        // No HTML: at this point of the build it is still the empty shell (prerender runs later)
        globPatterns: ['**/*.{js,css,ico,svg,woff2}'],
        // Every route has its own prerendered HTML (scripts/prerender.js): don't answer all
        // navigations with index.html (the home page). Pages come from the network, with the
        // last visited copy as offline fallback.
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages-cache',
              networkTimeoutSeconds: 5,
              // Ask the server again even within GitHub Pages' 10 min browser cache: an old page
              // after a deploy asks for styles that no longer exist
              plugins: [{ requestWillFetch: async ({ request }) => new Request(request, { cache: 'no-cache' }) }],
              expiration: {
                maxEntries: 50
              }
            }
          },
          {
            urlPattern: ({ request, sameOrigin }) => sameOrigin && request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 150,
                maxAgeSeconds: 60 * 60 * 24 * 30
              }
            }
          }
        ]
      }
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  }
})
