import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ProductContext } from '../Context/ProductContext'
import { useCart } from '../customHook/useCart'

const Product = ({propList}) => {

   const navigate=useNavigate()
   const {ProductData}=useContext(ProductContext)
   const{addToCart}=useCart()

  return (
     <div  className='flex flex-col  gap-2 cursor-pointer p-6 sm:p-10 rounded-2xl bg-[#4B2272]'>
     <div onClick={()=>navigate(`singleProduct/${propList.id}`)} className='overflow-hidden'>
        <img  className="hover:scale-110 transition duration-300 rounded-2xl" src={propList.images[0]} alt="productImage" />
     </div>
     <div className='grid grid-cols-2 gap-4'>
     <p className='font-semibold text-[10px]  text-white p-1 rounded-2xl bg-[#215C70] text-center'>{propList.title}</p>
     <p className='font-semibold text-[10px]  text-white p-1 rounded-2xl bg-[#215C70] text-center'>price: {propList.price}</p>
     <p className='font-semibold text-[10px]  text-white p-1 rounded-2xl bg-[#215C70] text-center'>Brand: {propList.brand}</p>
     <p className='font-semibold text-[10px]  text-white p-1 rounded-2xl bg-[#215C70] text-center'>Category:{propList.category}</p>
     </div>
     <div className='flex flex-row justify-between'>
        <button className='py-1 px-2 sm:py-2 sm:px-4 rounded-xl bg-[#DEA6F6] cursor-pointer'>Buy now</button>
        <button onClick={()=>addToCart(propList)} className='py-1 px-2 sm:py-2 sm:px-4 rounded-xl bg-[#DEA6F6] cursor-pointer'>Add to cart</button>
     </div>
     </div>
  )
}

export default Product
