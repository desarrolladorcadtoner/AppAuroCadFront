import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Monta React en el elemento raíz de index.html.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
