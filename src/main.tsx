import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.tsx'
import { WP_THEME_EDITOR } from './wpAdmin.ts'

const adminPath = window.location.pathname.toLowerCase()
const goesToWordPressAdmin =
  adminPath === '/wp-admin' ||
  adminPath.startsWith('/wp-admin/') ||
  adminPath === '/wp-login.php' ||
  adminPath.startsWith('/wp-login')

if (goesToWordPressAdmin) {
  window.location.replace(WP_THEME_EDITOR)
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
