import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app.tsx' // Importamos tu componente principal
import './index.css'      // Importamos los estilos globales

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)