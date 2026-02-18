import { createContext } from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { setItems } from "../features/cartSlice";
import { useDispatch } from "react-redux";
export const ProductContext = createContext();

const ProductProvider = (props) => {
  const [ProductData, setProductData] = useState([]);
  const dispatch=useDispatch()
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

  useEffect(() => {
    fetchProduct();
  }, []);
    
  useEffect(()=>{
dispatch(setItems(ProductData))
  },[ProductData])

  const value = {
    ProductData,
  };
  return (
    <ProductContext.Provider value={value}>
      {props.children}
    </ProductContext.Provider>
  );
};
export default ProductProvider;


