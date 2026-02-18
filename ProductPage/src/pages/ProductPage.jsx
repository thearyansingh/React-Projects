import React, { useEffect } from "react";
import Product from "../component/Product";
import { CiShoppingCart } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ProductContext } from "../Context/ProductContext";
import { useCart } from "../customHook/useCart";
import { useDispatch, useSelector } from "react-redux";
import { setItems } from "../features/cartSlice";

const ProductPage = () => {
  const { ProductData} = useContext(ProductContext);
  const dispatch=useDispatch()
  const {cart}=useCart()
  const cartData=Object.values(cart.items)
  const navigate = useNavigate();
   
 const productData = useSelector((state) => state.allcart);
  console.log(productData)
  

  return (
    <div className="flex flex-col font-semibold  items-center min-h-screen bg-[#0F172A] py-8 px-10 gap-4 ">
      {/* <h1 className='text-2xl text-white'>List of Products</h1>
       */}
      <div className="flex flex-row justify-between items-center w-full">
        <h1 className="text-2xl text-white font-bold py-2 px-4 rounded-2xl   bg-[#7F22FE]">
          Buy Fit
        </h1>
        <div className="relative">
          <span className=" absolute left-2 px-1 rounded-full h-5 text-sm text-white bg-violet-600">{cartData.length}</span>
          <CiShoppingCart
            onClick={() => navigate("/cart")}
            style={{ width: "50px", height: "50px", color: "white" }}
          />
        </div>
      </div>
      <h1 className="text-4xl text-[#E1B8FE] font-bold">
        List of the products
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 py-8 gap-4">
        {ProductData.map((element) => (
          <Product key={element.id} propList={element} />
        ))}
      </div>
    </div>
  );
};

export default ProductPage;
