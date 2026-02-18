import React from "react";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import { ProductContext } from "../Context/ProductContext";
import { useState } from "react";
import { useEffect } from "react";
import { CiShoppingCart } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useCart } from "../customHook/useCart";

const SingleProduct = () => {
  const { id } = useParams();
  const productId = Number(id);
  const { ProductData, addToCart } = useContext(ProductContext);
  const [singleProduct, setSingleProduct] = useState([]);
  const {cart}=useCart()
  const cartData=Object.values(cart.items)

  const navigate=useNavigate()
  const productDetails = () => {
    const product = ProductData.find((data) => data.id === productId);
    if (product) {
      setSingleProduct(product);
    } else {
      setSingleProduct(null);
    }
  };
  useEffect(() => {
    productDetails();
  }, [productId, ProductData]);
  console.log(singleProduct);
  console.log(ProductData.data);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-10 py-4 bg-[#0F172A] ">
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
      <div className="flex  flex-col sm:flex-row sm:w-4xl justify-center items-center  bg-[#7F22FE] gap-6 rounded-2xl py-6 px-10 ">
        <img
          className="max-w-sm rounded-lg shadow-2xl"
          src={singleProduct?.images}
          alt="image name"
        />
        <div className="flex flex-col gap-10 justify-center items-center">
          <h1 className="text-2xl sm:text-xl text-white font-bold">
            Product name : <span>{singleProduct?.title}</span>
          </h1>
          <h1 className="text-5xl text-white font-bold">
            Price : <span>$ {singleProduct?.price}</span>
          </h1>
          <div className="grid grid-cols-2 lg:grid-cols-3 justify-center items-center gap-4 max-w-xl ">
            <p className="w-full py-1 px-2 rounded-2xl text-center bg-blue-800 text-sm text-white cursor-pointer hover:bg-blue-700 transition">
              category:
              <span className="font-semibold">{singleProduct?.category}</span>
            </p>

            <p className="w-full px-6 py-1 rounded-2xl text-center bg-blue-800 text-sm text-white cursor-pointer hover:bg-blue-700 transition">
              brand:
              <span className="font-semibold">{singleProduct?.brand}</span>
            </p>

            <p className="w-full px-6 py-1 rounded-2xl text-center bg-blue-800 text-sm text-white cursor-pointer hover:bg-blue-700 transition">
              availability:
              <span className="font-semibold">
                {singleProduct?.availabilityStatus}
              </span>
            </p>

            <p className=" py-1  rounded-2xl text-center bg-blue-800 text-sm text-white cursor-pointer hover:bg-blue-700 transition">
              return Policy:
              <span className="font-semibold">
                {singleProduct?.returnPolicy}
              </span>
            </p>
          </div>
          <div className="flex justify-around w-full ">
            <button className="py-1 px-2 sm:py-2 sm:px-4 rounded-xl bg-[#DEA6F6] cursor-pointer">
              Buy now
            </button>
            <button
              onClick={() => addToCart(singleProduct)}
              className="py-1 px-2 sm:py-2 sm:px-4 rounded-xl bg-[#DEA6F6] cursor-pointer"
            >
              Add to cart
            </button>
          </div>
          <p className="py-6 text-white">{singleProduct?.description}</p>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
