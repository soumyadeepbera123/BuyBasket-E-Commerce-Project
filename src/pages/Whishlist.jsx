import React from 'react'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard';
import { IoHeartOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';

const Whishlist = () => {
  const {wishlist}=useCart();
  //console.log(wishlist)
  return (
    <div className="max-w-6xl mx-auto   mb-10 mt-6 bg-white py-15 px-10">
      <h1 className='mt-8 text-3xl text-black font-semibold'>Wishlist</h1>
      <div className="flex flex-wrap flex-row justify-center items-center gap-5 mt-8">
     {
     wishlist.length>0 ?( wishlist.map((product)=>(
          <ProductCard 
             key={product.id}
             product={product}
          />
       ))
      ) :(<div className='border border-gray-200 mt-8 w-6xl p-16 mx-auto flex justify-center flex-col items-center rounded-2xl'>
     
            <IoHeartOutline className='w-10 h-10 text-gray-700 font-extrabold ' />
            <h3 className='mt-4 text-[16px] text-gray-500'>No favorite yet.</h3>
            <Link to={'/product'} className='mt-8'>
            <button className='px-4 py-2 bg-orange-500 text-[14px] font-bold text-white rounded-xl'>Browse Products</button>
            </Link>
      </div>)
     }
   </div>
    </div>
  )
}

export default Whishlist
