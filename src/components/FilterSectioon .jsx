import React from "react";
import { getData } from "../context/DataContext";
import { FaCircleXmark } from "react-icons/fa6";

const FilterSectioon = ({
  search,
  setSearch,
  brand,
  setBrand,
  priceRange,
  setPriceRange,
  category,
  setCategory,
  handleCategory,
  handleBrand,
  filterOpen,
  setfilterOpen
}) => {
  const { UniqueCategory, BrandCategory } = getData();
  return (
    <>
    
    <div className="bg-gray-100 mt-10 h-full  p-4 rounded-md hidden lg:block min-w-3xs">
      
      {/* category only data */}

      <h1 className="mt-5 font-semibold text-xl">Category</h1>
      <div className="flex flex-col mt-3 gap-2 ">
        {UniqueCategory.map((item, index) => {
          return (
            <div key={index} className="flex gap-1  items-center">
              <input
                type="checkbox"
                checked={category == item}
                name={item}
                value={item}
                onChange={handleCategory}
              />
              <button className="cursor-pointer uppercase">{item}</button>
            </div>
          );
        })}
      </div>

      {/* brand only data */}

      <h1 className="mt-5 font-semibold text-xl">Brand</h1>
      <select
        name=""
        id=""
        value={brand}
        onChange={handleBrand}
        className="bg-white w-full p-2 border-gray-200 border-2 rounded-md mt-3"
      >
        {BrandCategory.map((item, index) => {
          return (
            <option key={index} value={item}>
              {item}
            </option>
          );
        })}
      </select>

      {/* price range  */}
      <h1 className="mt-5 font-semibold text-xl mb-3">Price Range</h1>
      <div className="flex flex-col gap-2">
        <label htmlFor="">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <input
          type="range"
          min="0"
          max="50000"
          name=""
          id=""
          value={priceRange[1]}
          onChange={(e) => {
            setPriceRange([priceRange[0], Number(e.target.value)]);
          }}
          className="transition-all"
        />
      </div>

      <button
        className="bg-orange-600 text-white rounded-md px-3 py-1 mt-5"
        onClick={() => {
          setSearch("");
          setCategory("All");
          setBrand("All");
          setPriceRange([0, 50000]);
        }}
      >
        Reset Filter
      </button>
    </div>






     {
      filterOpen &&  
      
      <div className="bg-gray-100  p-4 rounded-md z-50 max-w-[80%] fixed inset-0  bg-opacity-50 pt-10  lg:hidden overflow-y-auto">
      
      {/* category only data */}
      <button
            onClick={() => setfilterOpen(false)}
             className=" bg-orange-500 w-full mt-10 font-semibold text-white text-2xl"
          >
          Close
          </button>

      <h1 className="mt-5 font-semibold text-xl">Category</h1>
      <div className="flex flex-col mt-3 gap-2 ">
        {UniqueCategory.map((item, index) => {
          return (
            <div key={index} className="flex gap-1  items-center">
              <input
                type="checkbox"
                checked={category == item}
                name={item}
                value={item}
                onChange={handleCategory}
              />
              <button className="cursor-pointer uppercase">{item}</button>
            </div>
          );
        })}
      </div>

      {/* brand only data */}

      <h1 className="mt-5 font-semibold text-xl">Brand</h1>
      <select
        name=""
        id=""
        value={brand}
        onChange={handleBrand}
        className="bg-white w-full p-2 border-gray-200 border-2 rounded-md mt-3"
      >
        {BrandCategory.map((item, index) => {
          return (
            <option key={index} value={item}>
              {item}
            </option>
          );
        })}
      </select>

      {/* price range  */}
      <h1 className="mt-5 font-semibold text-xl mb-3">Price Range</h1>
      <div className="flex flex-col gap-2">
        <label htmlFor="">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </label>
        <input
          type="range"
          min="0"
          max="50000"
          name=""
          id=""
          value={priceRange[1]}
          onChange={(e) => {
            setPriceRange([priceRange[0], Number(e.target.value)]);
          }}
          className="transition-all"
        />
      </div>

      <button
        className="bg-orange-600 text-white rounded-md px-3 py-1 mt-5"
        onClick={() => {
          setSearch("");
          setCategory("All");
          setBrand("All");
          setPriceRange([0, 50000]);
        }}
      >
        Reset Filter
      </button>
       <br/>
      <button
        className="bg-orange-600 text-white rounded-md px-3 py-1 mt-5"
        onClick={() => {
          setfilterOpen(false);
        }}
      >
       Apply
      </button>
    </div>
  
     }

    </>
  );
};

export default FilterSectioon;
