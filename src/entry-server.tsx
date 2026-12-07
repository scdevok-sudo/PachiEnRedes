import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { PrivacyPage } from './components/PrivacyPage'

export { buildHeadTags, buildJsonLd, buildPrivacyDocument } from './lib/seo'
export { fullName, privacy, site } from './data/site'

export function render(): string {
  return renderToString(<App />)
}

/** Sin hidratación: la política es HTML puro. */
export function renderPrivacy(): string {
  return renderToStaticMarkup(<PrivacyPage />)
}
