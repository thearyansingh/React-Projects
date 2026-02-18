import React, { useContext, useState } from 'react'
import CartItems from '../component/CartItems'
import { ProductContext } from '../Context/ProductContext'
import { useCart } from '../customHook/useCart'
import TotalAmount from '../component/TotalAmount'

const CartPage = () => {
  const {cart,totalAmount}=useCart()
const cartArray = Object.values(cart.items);

  
  console.log(cart)
  return (
<div className="min-h-screen bg-[#0F172A] py-6 px-4 sm:px-8">
  <h1 className="text-3xl sm:text-4xl font-bold text-[#E1B8FE] text-center mb-6">
    Your Cart
  </h1>

  <div className="max-w-5xl mx-auto flex flex-col gap-4">
    {cartArray.map(item => (
      <CartItems key={item.id} CartProp={item} />
    ))}
  </div>
  <div className=' text-black text-sm max-w-5xl mx-auto'>
   <TotalAmount subtotal={totalAmount}  />
  </div>


</div>

    
  )
}

export default CartPage
