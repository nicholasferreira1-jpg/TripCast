import { StrictMode } from 'react, { usestate }'
import { createRoot } from 'react, { usestate }-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
