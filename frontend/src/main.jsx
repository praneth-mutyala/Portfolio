import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Links shared before the single-page redesign used HashRouter URLs like #/projects.
// Rewrite them to the matching section anchor before the first render.
const legacyRoutes = {
  '/': 'top',
  '/experience': 'work',
  '/projects': 'projects',
  '/skills': 'capabilities',
  '/contact': 'contact',
}

if (window.location.hash.startsWith('#/')) {
  const section = legacyRoutes[window.location.hash.slice(1)] ?? 'top'
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${section}`)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
