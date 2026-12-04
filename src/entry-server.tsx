import { renderToString } from 'react-dom/server'
import App from './App'
import { ConsultaForm } from './components/ConsultaForm'
import { ssrSlot } from './lib/ssrSlot'

export { buildHeadTags, buildJsonLd } from './lib/seo'
export { fullName, site } from './data/site'

ssrSlot.form = ConsultaForm

export function render(): string {
  return renderToString(<App />)
}
