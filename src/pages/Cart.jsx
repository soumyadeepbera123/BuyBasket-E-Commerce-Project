import React from "react";
import { useCart } from "../context/CartContext";
import { FaRegTrashAlt } from "react-icons/fa";
import {  LuNotebookText } from "react-icons/lu";
import { MdDeliveryDining } from "react-icons/md";
import { GiShoppingBag } from "react-icons/gi";
import { FaCartShopping } from "react-icons/fa6";
import { Link } from "react-router-dom";


const Cart = () => {
  const { cart, updateQuantity, removeFromCart,total } = useCart();

  const handleform=(e)=>{
     e.preventDefault();
     alert("Submit Sccessfully....");

     e.target.reset();
  }

  const handlecheckout=(e)=>{
    e.preventDefault();
    alert('Checkout functionality is not implemented yet');
    e.target.reset();
  }

  return (
    <div className="max-w-6xl mx-auto   mb-10 mt-6 bg-white py-15 px-10">
      {cart.length > 0 ? (
        <div className="font-bold text-2xl">
          <h1>My Cart ({cart.length})</h1>

          <div>
            <div className="mt-10">
              {cart?.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="bg-gray-100 p-5 rounded-md flex flex-wrap items-center justify-between mt-3 w-full"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item?.images[0]}
                        alt=""
                        className="h-20 w-20 rounded-md"
                      />
                      <div>
                        <h1 className="md:w-[300px] text-xl line-clamp-2 ">
                          {item.title}
                        </h1>
                        <p className="text-orange-500 font-semibold text-lg">
                          ${item.price}
                        </p>
                      </div>
                    </div>
                    <div className="bg-orange-500 text-white flex items-center gap-4 p-2 rounded-md font-bold text-lg">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="cursor-pointer"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    <span
                      onClick={() => removeFromCart(item.id)}
                      className="hover:bg-white/60 transition-all rounded-full p-3 hover:shadow-2xl"
                    >
                      <FaRegTrashAlt className="text-orange-500 text-2xl cursor-pointer" />
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-20">

              <div className="bg-gray-100 rounded-md p-7 mt-4 space-y-2">
                <h1 className="text-gray-800 font-bold text-xl">
                  Delivery Info
                </h1>
                <form onSubmit={handleform}>
                <div className="flex flex-col space-y-1">
                  <label htmlFor="" className="text-lg">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="p-2 border border-gray-300 rounded-md text-sm"
                  
                  />
                </div>
                <div className='flex flex-col space-y-1'>
                  <label htmlFor="" className="text-lg">Address</label>
                  <input type="text" placeholder='Enter your address' className='p-2 rounded-md text-sm border border-gray-300' />
                </div>
                 <div className='flex w-full gap-5'>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label htmlFor="" className="text-lg">State</label>
                    <input type="text" placeholder='Enter your state' className='p-2 rounded-md w-full text-sm border border-gray-300' />
                  </div>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label htmlFor="" className="text-lg">PostCode</label>
                    <input type="text" placeholder='Enter your postcode' className='p-2 rounded-md w-full text-sm border border-gray-300' />
                  </div>
                </div>
                 <div className='flex w-full gap-5'>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label htmlFor="" className="text-lg">Country</label>
                    <input type="text" placeholder='Enter your country' className='p-2 rounded-md w-full text-sm border border-gray-300'/>
                  </div>
                  <div className='flex flex-col space-y-1 w-full'>
                    <label htmlFor="" className="text-lg">Phone No</label>
                    <input type="text" placeholder='Enter your Number' className='p-2 rounded-md w-full text-sm border border-gray-300' />
                  </div>
                </div>
                 
                <div className='flex flex-col items-center justify-center w-full text-gray-700'>
                   <button className='bg-orange-500 text-white px-3 py-1 rounded-md mt-3 cursor-pointer text-lg'>Submit</button>
                
                </div>
                </form>
                
              </div>

              <form onSubmit={handlecheckout}>
              <div className='bg-white border border-gray-100 shadow-xl rounded-md p-7 mt-4 space-y-2 h-max'>
                <h1 className='text-gray-800 font-bold text-lg'>Bill details</h1>
                <div className='flex justify-between items-center'>
                  <h1 className='flex gap-1 items-center text-gray-700 text-lg'><span><LuNotebookText /></span>Items total</h1>
                  <p className="text-lg">${total}</p>
                </div>
                <div className='flex justify-between items-center'>
                  <h1 className='flex gap-1 items-center text-gray-700 text-lg'><span><MdDeliveryDining /></span>Delivery Charge</h1>
                  <p className='text-red-500 font-semibold text-lg'><span className='text-gray-600 line-through'>$25</span> FREE</p>
                </div>
                <div className='flex justify-between items-center'>
                  <h1 className='flex gap-1 items-center text-gray-700 text-lg'><span><GiShoppingBag /></span>Handling Charge</h1>
                  <p className='text-red-500 font-semibold text-lg'>$5</p>
                </div>
                <hr  className='text-gray-200 mt-2'/>
                <div className='flex justify-between items-center'>
                  <h1 className='font-semibold text-lg'>Grand total</h1>
                  <p className='font-semibold text-lg'>${total + 5}</p>
                </div>
                <div>
                  <h1 className='font-semibold text-gray-700 mb-3 mt-7'>Apply Promo Code</h1>
                  <div className='flex gap-3'>
                    <input type="text" placeholder='Enter code' className='p-2 rounded-md w-full text-lg border border-gray-300'/>
                    <button className='bg-white text-black border border-gray-200 px-4 cursor-pointer py-1 rounded-md text-lg'>Apply</button>
                  </div>
                </div>
                <button className='bg-orange-500 text-white text-lg px-3 py-2 rounded-md w-full cursor-pointer mt-3'>Proceed to Checkout</button>
              </div>
              </form>

            </div>
          </div>
        </div>
      ) : (
       <div className='border border-gray-200 mt-20 max-w-6xl p-16 mx-auto flex justify-center flex-col items-center rounded-2xl'>
            
                   <FaCartShopping className='w-10 h-10 text-gray-700 font-extrabold ' />
                   <h3 className='mt-4 text-[16px] text-gray-500'>No favorite yet.</h3>
                   <Link to={'/product'} className='mt-8'>
                   <button className='px-4 py-2 bg-orange-500 text-[14px] font-bold text-white rounded-xl'>Browse Products</button>
                   </Link>
             </div>
      )}
    </div>
  );
};

export default Cart;
