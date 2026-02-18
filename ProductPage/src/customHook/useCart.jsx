import { useContext,useState,useEffect } from "react";
import { CartContext } from "../Context/CartContext";

export function useCart() {
  const { cart, dispatch } = useContext(CartContext);
  const cartArray = Object.values(cart.items);
  const [totalAmount,SetTotalAmount]=useState(0)
// console.log(cart)
  const addToCart = (product) =>
    dispatch({ type: "ADD_TO_CART", payload: product });

  const increaseQuantity = (id) =>
    dispatch({ type: "INCREASE_QTY", payload: id });

  const decreaseQuantity = (id) =>
    dispatch({ type: "DECREASE_QTY", payload: id });
  const removeItem = (id) => dispatch({ type: "REMOVE_ITEM", payload: id });

  const TotalCartPrice=()=>{
  const prices=cartArray.map((item)=>Math.ceil(item.quantity*item.price))
  SetTotalAmount(()=>prices.reduce((acc,init)=>acc+init,0))
  }
  useEffect(() => {
   TotalCartPrice()
  }, [cart])


  
  
  return {
    cart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    totalAmount
  };
}
