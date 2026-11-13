import { renderToString } from 'react-dom/server'
import App from './App'

export { buildJsonLd } from './lib/seo'

export function render(): string {
  return renderToString(<App />)
}
