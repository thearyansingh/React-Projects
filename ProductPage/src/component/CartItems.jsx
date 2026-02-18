import React, { useContext, useState } from "react";
import { ProductContext } from "../Context/ProductContext";
import { useCart } from "../customHook/useCart";


const CartItems = ({ CartProp }) => {
const {increaseQuantity, decreaseQuantity, removeItem } = useCart();
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start">
      <div className="w-full sm:w-32 flex justify-center">
        <img
          src={CartProp?.images}
          alt={CartProp?.title}
          className="w-24 h-24 object-contain"
        />
      </div>
      <div className="flex-1 text-center sm:text-left">
        <h3 className="text-lg font-semibold text-gray-800">
          {CartProp?.title}
        </h3>
        <p className="text-sm text-gray-500">Size: M | Color: Black</p>
        <p className="text-md font-bold text-gray-700">₹{CartProp?.price}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => decreaseQuantity(CartProp.id)}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-lg"
        >
          −
        </button>
        <input
          type="number"
          value={CartProp.quantity}
          min="1"
          readOnly
          className="w-12 text-center border rounded-md"
        />

        <button
          onClick={() => increaseQuantity(CartProp.id)}
          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-lg"
        >
          +
        </button>
      </div>
      <div className="text-md font-semibold text-gray-800">
        ₹{Math.ceil(CartProp.price * CartProp.quantity)}
      </div>
      <button
        onClick={() => removeItem(CartProp.id)}
        className="text-red-500 hover:text-red-700 font-medium"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItems;
