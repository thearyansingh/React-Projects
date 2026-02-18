import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ProductProvider from './Context/ProductContext.jsx'
import { CartProvider } from './Context/CartContext.jsx'
import { Provider } from "react-redux";
import { store } from './app/Store.js'


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={store}>
  <ProductProvider>
<CartProvider>
    <App />
  </CartProvider>
  </ProductProvider>
  </Provider>
  </BrowserRouter>,
)
