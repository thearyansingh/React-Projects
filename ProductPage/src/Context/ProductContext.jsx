import { createContext } from "react";
import { useState, useEffect } from "react";
import axios from "axios";
export const ProductContext = createContext();

const ProductProvider = (props) => {
  const [ProductData, setProductData] = useState([]);
  const [cart, setCart] = useState([]);
  const fetchProduct = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/products?limit=20");
      if (res?.data?.products) {
        setProductData(res?.data?.products);
      } else {
        throw new Error("Invalid product data received");
      }
    } catch (err) {
      console.error(err);
    }
  };
  // console.log(ProductData)

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity:item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };


  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity:item.quantity + 1 } : item,
      ),
    );
  };
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item,quantity:item.quantity>0?item.quantity - 1:0} : item,
      ),
    );
  };
  const removeItem = (id) => {
    setCart((prev) => prev.filter((e) => e.id !== id));
  };

  console.log(cart) 
  useEffect(() => {
    fetchProduct();
  }, []);

  const value = {
    ProductData,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    cart
  };
  return (
    <ProductContext.Provider value={value}>
      {props.children}
    </ProductContext.Provider>
  );
};
export default ProductProvider;


