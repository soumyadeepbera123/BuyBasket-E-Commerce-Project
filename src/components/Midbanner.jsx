import React, { useEffect } from 'react'
import { getData } from '../context/DataContext'
import ProductCard from './ProductCard';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const MidBanner = () => {
  const{data,fetchAllProducts } =getData();

   useEffect(() => {
      fetchAllProducts();
    }, []);
     //console.log("data are",data);
   

  return (
    <div className="max-w-6xl mx-auto   mb-10 mt-6 bg-white py-15 px-10">
      <div className='flex justify-between'>
        <h1 className="text-2xl font-semibold text-orange-600">Top Products</h1>
        <Link to={'/product'}>
        <h3 className='flex items-center gap-2 text-gray-800'>See all <FaArrowRight/></h3>
        </Link>
      </div>
           
           <div className="flex flex-wrap flex-row justify-center items-center  gap-7 mt-10">
            
      {data?.slice(-20,-11).map((product, index) => {
                return <ProductCard key={index} product={product} />;
              })
      }      
    </div>
         
    </div>
    
  )
}

export default MidBanner