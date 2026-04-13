import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// 👉 import this
import CartProvider from './context/CartContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* ✅ wrap here */}
    <CartProvider>
      <App />
    </CartProvider>
  </StrictMode>,
)
