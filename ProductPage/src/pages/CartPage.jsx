import React, { useContext } from 'react'
import CartItems from '../component/CartItems'
import { ProductContext } from '../Context/ProductContext'

const CartPage = () => {
  const {cart}=useContext(ProductContext)
  return (
<div className="min-h-screen bg-[#0F172A] py-6 px-4 sm:px-8">
  <h1 className="text-3xl sm:text-4xl font-bold text-[#E1B8FE] text-center mb-6">
    Your Cart
  </h1>

  <div className="max-w-5xl mx-auto flex flex-col gap-4">
    {cart.map(item => (
      <CartItems key={item.id} CartProp={item} />
    ))}
  </div>
</div>

    
  )
}

export default CartPage
