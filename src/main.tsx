import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Default to dark mode if no saved theme is present
if (!localStorage.getItem('jm_theme')) {
  document.documentElement.classList.add('dark')
} else if (localStorage.getItem('jm_theme') === 'dark') {
  document.documentElement.classList.add('dark')
} else {
  document.documentElement.classList.add('light')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

