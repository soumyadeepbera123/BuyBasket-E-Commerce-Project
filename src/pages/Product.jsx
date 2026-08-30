import React, { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import FilterSectioon from "../components/FilterSectioon ";
import ProductCard from "../components/ProductCard";
import  Pagination  from "../components/Pagination";
import { PulseLoader } from "react-spinners";
import { CgColorBucket } from "react-icons/cg";
import { useParams } from "react-router-dom";
import { IoFilter } from "react-icons/io5";

const Product = () => {
  const[filterOpen, setfilterOpen]=useState(false);
  const { data, fetchAllProducts } = getData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [page, setPage] = useState(1);
  const {category: urlCategory}=useParams();

  useEffect(() => {
    if(urlCategory)
    {
      setCategory(urlCategory)
    }
  }, [urlCategory])
  
  
   // console.log(value);

   
  useEffect(() => {
    fetchAllProducts();
  }, []);


   function handleCategory(e){
    setCategory(e.target.value);
   // console.log(category);  
  }

  function handleBrand(e){
    setBrand(e.target.value);
  
  }

  const pageHandler = (selectedPage) =>{
    setPage(selectedPage);
  }

  const filterData = data?.filter((item)=>( 
     (!search || item.title.toLowerCase().includes(search.toLowerCase())) &&
     (brand === "All" || item.brand === brand) &&
     ( category === "All" || item.category === category) &&
     item.price >= priceRange[0]&&item.price <= priceRange[1]
  ))
   console.log(filterData);

   const dynamicPage = Math.ceil(filterData?.length/8);
   console.log(dynamicPage);

  return (
    <div >
      <div className="max-w-6xl mx-auto px-4  mb-10 mt-20">
        <div className="flex justify-center mt-29 items-center ">
          <input
        type="text"
        placeholder="Search...."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white py-3 px-3.5 border-gray-400 border-2 rounded-full outline-0 w-[80%] md:w-[50%] "
      />

        </div>
         <button className="flex gap-2 items-center border border-gray-200 px-2 rounded lg:hidden mt-3.5" onClick={()=> setfilterOpen(true)}>
          <IoFilter /> <span>Filter Products</span>
          </button>   
          
      
        
        {data?.length > 0 ? (
          <div className="flex gap-8">
            <FilterSectioon
              search={search}
              setSearch={setSearch}
              brand={brand}
              setBrand={setBrand}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              category={category}
              setCategory={setCategory}
              handleCategory={handleCategory}
              handleBrand={handleBrand}
              filterOpen={filterOpen}
              setfilterOpen={setfilterOpen}
             
            />

            {
              filterData?.length > 0 ?(
                <div className="flex flex-col justify-center items-center">
                  <div className="flex flex-wrap flex-row justify-center items-center  gap-7 mt-10 md:mt-4">
              {filterData?.slice(page*8 - 8,page*8).map((product, index) => {
                return <ProductCard key={index} product={product} />;
              })}
              
            </div>
            <Pagination page={page} pageHandler={pageHandler} dynamicPage={dynamicPage}/>

                </div>
              ):(<div><h1>Data Not Found</h1></div>)
            }
            
            
          </div>
  
        ) : (
          <div className="flex justify-center items-center h-110">
            <PulseLoader loading={true} color="#f04d13"/>
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
