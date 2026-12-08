import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './shared/design/tokens.css' // <-- ADD THIS LINE
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
