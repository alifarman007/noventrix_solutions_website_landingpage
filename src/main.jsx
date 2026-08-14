import React from 'react'
import { createRoot } from 'react-dom/client'
// Base styles first: component stylesheets are imported further down the tree,
// so this ordering lets a component rule win a specificity tie against global.
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
