import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import SingleProduct from './pages/SingleProduct'

const App = () => {
  return (
    <>
    <Routes>
      <Route path='/' element={<ProductPage/>}/>
      <Route path='/cart' element={<CartPage/>}/>
      <Route path='/singleProduct/:id' element={<SingleProduct/>}/>
    </Routes>
    </>
  )
}

export default App
