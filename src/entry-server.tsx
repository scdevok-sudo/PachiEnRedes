import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { NotFoundPage } from './components/NotFoundPage'
import { PrivacyPage } from './components/PrivacyPage'

export { buildHeadTags, buildJsonLd, buildNotFoundDocument, buildPrivacyDocument } from './lib/seo'
export { fullName, privacy, site } from './data/site'

export function render(): string {
  return renderToString(<App />)
}

/** Sin hidratación: la política es HTML puro. */
export function renderPrivacy(): string {
  return renderToStaticMarkup(<PrivacyPage />)
}

export function renderNotFound(): string {
  return renderToStaticMarkup(<NotFoundPage />)
}
