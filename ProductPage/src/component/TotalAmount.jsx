import React from 'react'

const TotalAmount = ({subtotal}) => {
    
  return (
  <div className="flex flex-col w-full sm:w-1/3  gap-2 p-6 bg-[#E1B8FE] rounded-2xl">
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center border-b-2">
          <p>Subtotal</p>
          <p>
           $
           {subtotal}
          </p>
        </div>
        <div className="flex justify-between items-center border-b-2">
          <p>Shipping Fee</p>
          <p>
           $ 10
          </p>
        </div>
        <div className="flex justify-between items-center border-b-2">
          <p>Total</p>
          <p>
          {subtotal+10}
          </p>
        </div>
      </div>
      
    </div>
  )
}

export default TotalAmount
