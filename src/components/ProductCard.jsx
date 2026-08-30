import React from "react";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaHeart } from "react-icons/fa";

const ProductCard = ({ product }) => {
  {/*
    console.log(product);
  */}
  const navigate = useNavigate();
  const {cart , addToCart,wishlist,toggleWishlist} = useCart();
  //console.log(cart);

  return (
    <div
      className="border relative border-gray-200 rounded-2xl cursor-pointer hover:scale-105 hover:shadow-2xl transition-all p-2 h-max w-3xs"
      onClick={() => {
        navigate(`/product/${product.id}`);
      }}
    >
      <img src={product.images[0]} alt="" className="  aspect-square w-[200px] h-[200px] object-cover"  />

       <button
    onClick={(e) => {e.stopPropagation();
      toggleWishlist(product);
      }}
    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow"
  >
    <FaHeart
      className={`text-xl transition-all duration-300 ${
        wishlist?.some((item) => item.id === product.id)
          ? "text-orange-500"
          : "text-gray-400"
      }`}
    />
  </button>

      <h1 className="line-clamp-1 p-1 font-semibold ">{product.title}</h1>
      <p className="text-lg my-1 text-gray-800 font-bold">${product.price}</p>
      <button onClick={(e)=> {addToCart(product); e.stopPropagation();}} className="bg-orange-600 px-3 py-2 w-full text-lg text-white  rounded-md flex gap-2 items-center justify-center font-semibold cursor-pointer">
        <IoCartOutline className="h-6 w-6" /> Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
