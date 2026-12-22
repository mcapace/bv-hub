import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './styles/global.css'
import { ArticlePage } from './components/ArticlePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ArticlePage />
    <Analytics />
  </StrictMode>,
)
