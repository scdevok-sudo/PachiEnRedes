import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// El build trae el HTML prerenderizado: se hidrata. En dev (sin prerender) se monta de cero.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
