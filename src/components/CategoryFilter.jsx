import React, { useEffect } from 'react'
import { getData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
const CategoryFilter = () => {
     const {data,fetchAllProducts,UniqueCategory,UniqueCategorywithImage} = getData();
  useEffect(() => {
  
    fetchAllProducts();
   
  }, []);

  {console.log(UniqueCategorywithImage);}
  
  const navigate = useNavigate();

  
  
  return (
    <div className='bg-gray-200'>
      <div className='max-w-6xl mx-auto bg-white mt-7 p-8'>
        <h1 className='text-xl font-medium text-gray-500 mb-3.5 tracking-wide'>CATEGORIES</h1>
       <div className=' grid grid-cols-3 md:grid-cols-6   '>

        {
            UniqueCategorywithImage?.map((item, index)=>{
                return <div onClick={()=> navigate(`/products/${item.category}`)}   key={index} className='border border-gray-100  flex flex-col p-4 justify-center items-center gap-2'>
                  <img src={item.image} alt="" className='w-20 object-cover'/>
                    <h3  className=''>{item.category}</h3>
                  
                </div>
            })
       }
       </div>
      </div> 
    </div>
  )
}

export default CategoryFilter
