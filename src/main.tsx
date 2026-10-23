import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.tsx'

const adminPath = window.location.pathname.toLowerCase()
const goesToWordPressOrg =
  adminPath === '/wp-admin' ||
  adminPath.startsWith('/wp-admin/') ||
  adminPath === '/wp-login.php' ||
  adminPath.startsWith('/wp-login')

if (goesToWordPressOrg) {
  window.location.replace('https://wordpress.org/')
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
