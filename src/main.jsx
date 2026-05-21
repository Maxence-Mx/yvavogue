// ============================================
// FICHIER : src/main.jsx
// ROLE : Point d'entrée de l'application React.
// Monte le composant App dans le div#root de
// index.html. Importe les styles globaux.
// ============================================

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)