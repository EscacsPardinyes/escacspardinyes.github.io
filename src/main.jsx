import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App, { preloadRoute } from './App.jsx'
import './index.css'
import './assets/style.min.css'
import './assets/icons.css'
import './modern.css'
import { getConsent, loadAnalytics } from './utils/consent.js'
import { loadTranslations } from './data/translations'
import { applyInitialLanguageRedirect } from './utils/i18nRouting.js'

if (getConsent() === 'accepted') {
  loadAnalytics()
}

// Load the visitor's language (es/en are separate chunks) before the first render to avoid
// a flash of Catalan. If it fails (e.g. offline), render anyway: texts fall back to Catalan.
const root = document.getElementById('root')
const language = applyInitialLanguageRedirect()
// With prerendered HTML on screen, wait for the page's code too, so React replaces it with the
// same page instead of the loader. An empty shell renders at once to show the loader.
const page = root.childElementCount ? preloadRoute(window.location.pathname) : null

// If a download fails (e.g. offline), render anyway: texts fall back to Catalan.
Promise.allSettled([loadTranslations(language), page]).then(() => {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})

import { registerSW } from 'virtual:pwa-register'

if ('serviceWorker' in navigator) {
  registerSW({ immediate: true })
}
