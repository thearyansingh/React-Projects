import { createContext, useReducer, useEffect, useState } from "react";

export const CartContext = createContext();

const initializer = () => {
  const savedCart = localStorage.getItem("cart");
  return savedCart ? JSON.parse(savedCart) : initialCartState;
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const product = action.payload;
      const items = { ...state.items };
      // console.log(items)

      if (items[product.id]) {
        items[product.id].quantity += 1;
      } else {
        items[product.id] = { ...product, quantity: 1 };
      }

      return {
        items,
        totalQty: state.totalQty + 1,
      };
    }

    case "INCREASE_QTY": {
      const id = action.payload;
      const items = { ...state.items };
      items[id].quantity += 1;

      return {
        items,
        totalQty: state.totalQty + 1,
      };
    }

    case "DECREASE_QTY": {
      const id = action.payload;
      const items = { ...state.items };

      if (items[id].quantity === 1) {
        delete items[id];
        return {
          items,
          totalQty: state.totalQty - 1,
        };
      }

      items[id].quantity -= 1;

      return {
        items,
        totalQty: state.totalQty - 1,
      };
    }

    case "REMOVE_ITEM": {
      const id = action.payload;
      const items = { ...state.items };
      const removedQty = items[id].quantity;

      delete items[id];

      return {
        items,
        totalQty: state.totalQty - removedQty,
      };
    }

    default:
      return state;
  }
}
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(
    cartReducer,
    {
      items: {},
      totalQty: 0,
    },
    initializer,
  );

  console.log(initializer().items[1]);
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}
