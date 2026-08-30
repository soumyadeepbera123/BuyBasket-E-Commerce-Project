import React from "react";
import "swiper/css";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "../App.css"

import { SwiperSlide, Swiper } from "swiper/react";
const Carousel = () => {
  return (
    <div className="bg-white">
      <div className="max-w-6xl mx-auto">
        <div className=" grid grid-cols-1  md:grid-cols-12 pt-7">
          <div className="col-span-8  h-full">
            <Swiper
              navigation={true}
              loop={true}
              pagination={{
                clickable: true,
              }}
              autoplay={true}
              modules={[Navigation, Pagination, Autoplay]}
              className=" mb-2 md:h-full "
            >
              <SwiperSlide>
                <img
                  src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/2-1.png"
                  alt=""
                  className=" h-full  object-cover "
                />
              </SwiperSlide>
              <SwiperSlide>
                <img
                  src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/Untitled-design-1.png"
                  alt=""
                  className=" h-full object-cover "
                />
              </SwiperSlide>
              <SwiperSlide>
                {" "}
                <img
                  src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/3-1.png"
                  alt=""
                  className=" h-full object-cover  "
                />
              </SwiperSlide>
              <SwiperSlide>
                {" "}
                <img
                  src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/4-1.png"
                  alt=""
                  className=" h-full  object-cover  "
                />
              </SwiperSlide>
            </Swiper>
          </div>
          <div className=" col-span-4 md:ml-2.5 h-full overflow-hidden">
            <div className="mb-2.5 h-1/2 ">
              <img
                src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/99-1-1.jpg"
                alt=""
                className=" h-full object-cover"
              />
            </div>
            <div className="h-1/2">
              <img
                src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/99-1.png"
                alt=""
                className="h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 justify-evenly py-7">
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/1.png"
              alt=""
              className="w-[50px]"
            />
            <h3>Favorite Deals</h3>
          </div>
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/9.png"
              alt=""
              className="w-[50px]"
            />
             <h3>Brand Store</h3>
          </div>
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/2.png"
              alt=""
              className="w-[50px]"
            />
             <h3>Limited Offers</h3>
          </div>
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/3.png"
              alt=""
              className="w-[50px]"
            />
             <h3>Grocery Mart</h3>
          </div>
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/4.png"
              alt=""
              className="w-[50px]"
            />
             <h3>By Platform</h3>
          </div>
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/5.png"
              alt=""
              className="w-[50px]"
            />
             <h3>Style 25% Off</h3>
          </div>
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/6.png"
              alt=""
              className="w-[50px]"
            />
             <h3>Delivery & Coupons</h3>
          </div>
          <div className="flex flex-col  items-center">
            <img
              src="https://wpthemes.themehunk.com/shopii/wp-content/uploads/sites/379/2026/04/8.png"
              alt=""
              className="w-[50px]"
            />
             <h3>Special Offers</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;
