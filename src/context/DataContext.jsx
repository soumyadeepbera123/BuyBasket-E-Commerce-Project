import React, { useState , useContext, useEffect } from 'react'
import { createContext } from 'react';
import axios from 'axios';

export const DataContext = createContext();

export const DataProvider = ({children}) => {
  const [data,setData] = useState();

   const fetchAllProducts = async () =>{
      try {
        const res = await axios.get('https://dummyjson.com/products?limit=200');
       // console.log(res);
        const product =res.data.products;
        setData(product);
        
      } catch (error) {
        console.log(error);
      }
  }
{/*
  useEffect(() => {
   fetchAllProducts();
  }, [])
  
  console.log(data)*/};
  const getUniqueCategory = (data,property)=>{
     let newVal = data?.map((currEle) =>{
        return currEle[property];
     })
    //console.log(data);
   // console.log(newVal);
      newVal = ["All",...new Set(newVal)]
      return newVal
}

const getUniqueCategoryWithImage = (data) => {
  const uniqueCategories = [];

  data?.forEach((product) => {
    const exists = uniqueCategories.find(
      (item) => item.category === product.category
    );

    if (!exists) {
      uniqueCategories.push({
        category: product.category,
        image: product.thumbnail,
      });
    }
  });

  return uniqueCategories;
};



   const UniqueCategory = getUniqueCategory(data,'category');
   const UniqueCategorywithImage = getUniqueCategoryWithImage(data);
   const BrandCategory = getUniqueCategory(data,'brand');
    console.log(UniqueCategorywithImage);
  
  return (
    <DataContext.Provider value={{data,setData,fetchAllProducts,UniqueCategory,BrandCategory,UniqueCategorywithImage}}>
      {children}
    </DataContext.Provider>
  )
}

export const getData = () => useContext(DataContext);

