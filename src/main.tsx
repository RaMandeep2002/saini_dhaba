import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/yatra-one/400.css'
import '@fontsource-variable/manrope'
import '@fontsource/baloo-paaji-2/gurmukhi-500.css'
import '@fontsource/baloo-paaji-2/latin-800.css'
import './index.css'
import App from './App'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.scrollTo(0, 0)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
