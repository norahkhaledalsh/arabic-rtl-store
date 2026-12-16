import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { normalizeArabic } from './lib/arabic'
console.log(normalizeArabic('إِبْرِيق'))
console.log(normalizeArabic('٥٥'))
console.log(normalizeArabic('ذكية'))
console.log(normalizeArabic('عصى'))
console.log(normalizeArabic('الــطالـبـة'))
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
