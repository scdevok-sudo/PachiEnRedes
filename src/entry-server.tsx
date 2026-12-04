import { renderToString } from 'react-dom/server'
import App from './App'

export { buildHeadTags, buildJsonLd } from './lib/seo'
export { fullName, site } from './data/site'

export function render(): string {
  return renderToString(<App />)
}
