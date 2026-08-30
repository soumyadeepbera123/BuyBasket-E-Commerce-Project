import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PulseLoader } from "react-spinners";
import Navigation from "../components/Navigation";
import { IoCartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";
import { AiOutlineHeart } from "react-icons/ai";


const SingleProduct = () => {
  const [singleProduct,setSingleProduct] = useState("");
 
  const params = useParams();
  //console.log(params);
  const getSingleProduct = async () => {
    try {
      const result = await axios.get(
        `https://dummyjson.com/products/${params.id}`,
      );
      {
        // console.log(result.data); 
         
      }
      setSingleProduct( result.data);
    
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, []);

   const [image, setImage] = useState('');

useEffect(() => {
  if (singleProduct?.images) {
    setImage(singleProduct.images[0]);
  }
}, [singleProduct]);

  
const OriginalPrice = Math.round(
  singleProduct.price + (singleProduct.price * singleProduct.discountPercentage / 100)
);


const { cart, addToCart, wishlist,toggleWishlist} = useCart();
//console.log(cart);
  
  return (
    <>
      {SingleProduct ? (
        <div className="px-4 pb-4 md:px-0 mt-20">
          <Navigation title={singleProduct.title}/>
          <div className="max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
             {/* product image */}
                        <div className='w-full'>
                            <img src={image} 
                            alt={singleProduct.title} 
                            className='rounded-2xl w-full object-cover'/>
                            <div className="flex gap-8 flex-wrap mt-2">
                              {
                                singleProduct?.images?.map((item,index)=>{
                                  return(
                                    <div key={index} className={`h-20 w-20 border  rounded-xl bg-gray-100 hover:bg-gray-200 ${item === image ? "border-2 border-orange-500" : "border-gray-200"}`} onClick={()=>setImage(item)}>
                                      <img src={item} alt="" />
                                    </div>
                                  )
                                })
                              }
                            </div>
                        </div>

            {/* product details */} 
                        <div className='flex flex-col gap-6'>
                            <h1 className='md:text-3xl text-xl font-bold text-gray-800'>{singleProduct.title}</h1>
                            <div className='text-gray-700'>{singleProduct.brand?.toUpperCase()} /{singleProduct.category?.toUpperCase()} /{SingleProduct?.model}</div>
                            <p className='text-xl text-orange-600 font-bold'>${singleProduct.price} <span className='line-through text-gray-700'>${OriginalPrice}</span> <span className='bg-orange-600 text-white px-4 py-2 rounded-full'>{singleProduct.discountPercentage}% discount</span></p>
                            <p className='text-gray-600'>{singleProduct.description}</p>
                            {/* qunatity selector */}
                            <div className='flex items-center gap-4'>
                                <label htmlFor="" className='text-sm font-medium text-gray-700'>Quantity:</label>
                                <input type="number" min={1} value={1} className='w-20 border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 foucs:ring-red-500'/>
                            </div>

                            <div className='flex gap-4 mt-4'>
                                <button onClick={()=> addToCart(singleProduct)}  className='px-6 flex gap-2 py-2 text-lg bg-orange-600 text-white rounded-md'><IoCartOutline className='w-6 h-6'/> Add to Cart</button>

                                <button onClick={()=> toggleWishlist(singleProduct)}  className='px-6 flex gap-2 py-2 text-lg bg-orange-600 text-white rounded-md'><AiOutlineHeart  className='w-6 h-6'/> Wishlist</button>
                            </div>            

                        </div>

             

          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center h-screen">
          <PulseLoader loading={true} color="#f04d13" />
        </div>
      )}
    </>
  );
};

export default SingleProduct;
