import { MapPin } from "lucide-react";
import React, { useState } from "react";
import { FaCaretDown, FaHeart, FaMoon, FaSun, FaUser } from "react-icons/fa";
import { FaCartShopping, FaCircleXmark } from "react-icons/fa6";
import { IoCarOutline } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";
import { useCart } from "../context/CartContext";
import logo from "../assets/logo.png";
import { LuAlignJustify } from "react-icons/lu";


const Navbar = () => {
  const { cart, wishlist } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div
        className={` py-3 px-4   shadow-2xl overflow-x-hidden overflow-y-hidden bg-white  fixed top-0 w-full z-1000`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <LuAlignJustify
            className="text-3xl md:hidden"
            onClick={() => setMenuOpen(true)}
          />
          <div className="flex gap-7 items-center">
            <Link to={"/"} className="flex justify-center items-center">
              <img src={logo} className="w-40 " alt="" />
            </Link>
          </div>
          <nav className="hidden md:block">
            <ul className="  flex gap-7 items-center text-xl font-semibold ">
              <NavLink
                to={"/"}
                className={({ isActive }) =>
                  `${isActive ? "border-b-3 transtion-all  border-orange-600" : "text-black"}`
                }
              >
                <li>Home</li>
              </NavLink>
              <NavLink
                to={"/product"}
                className={({ isActive }) =>
                  `${isActive ? "border-b-3 transtion-all border-orange-600" : "text-black"}`
                }
              >
                <li>Products</li>
              </NavLink>
              <NavLink
                to={"/about"}
                className={({ isActive }) =>
                  `${isActive ? "border-b-3 transtion-all border-orange-600" : "text-black"}`
                }
              >
                <li>About</li>
              </NavLink>
              <NavLink
                to={"/contact"}
                className={({ isActive }) =>
                  `${isActive ? "border-b-3 transtion-all border-orange-600" : "text-black"}`
                }
              >
                <li>Contact</li>
              </NavLink>
            </ul>
          </nav>

          <div className=" hidden sm:flex gap-3 md:gap-7  items-center">
            <Link to={"/Cart"} className="relative p-2 rounded-full shadow-md shadow-gray-400">
              <FaCartShopping className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute -top-3 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </Link>





            <Link to={'/Auth'} className="p-2 rounded-full shadow-md shadow-gray-400">
            <FaUser className="h-6 w-6 " />
            </Link>
              


            <Link to={"/wishlist"} className="relative  rounded-full shadow-md shadow-gray-400">
              <button className="p-2 rounded-full text-black cursor-pointer ">
                <FaHeart className="h-6 w-6 " />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-0.5 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
            </Link>
          </div>
        </div>

        {menuOpen && (
              <div className={`fixed inset-0 bg-black/50  bg-opacity-50  z-50  md:hidden  `}>

                   <div
            className={`   h-screen w-[70%] bg-white shadow-2xl z-50 transform  transition-transform  duration-500 ease-in-out ${menuOpen ? "translate-x-0" : "-tanslate-x-full"} `}
          >

          

  {/* Header */}
  <div className="flex justify-between items-center p-5 border-b">
    <h2 className="text-2xl font-bold">Menu</h2>

    <button
      onClick={() => setMenuOpen(false)}
      className="text-3xl"
    >
      <FaCircleXmark />
    </button>
  </div>

  {/* Links */}
  <div className="flex flex-col text-lg font-semibold">

    <Link
      to="/"
      onClick={() => setMenuOpen(false)}
      className="px-6 py-4 hover:bg-orange-100"
    >
      Home
    </Link>

    <Link
      to="/product"
      onClick={() => setMenuOpen(false)}
      className="px-6 py-4 hover:bg-orange-100"
    >
      Products
    </Link>

    <Link
      to="/about"
      onClick={() => setMenuOpen(false)}
      className="px-6 py-4 hover:bg-orange-100"
    >
      About
    </Link>

    <Link
      to="/contact"
      onClick={() => setMenuOpen(false)}
      className="px-6 py-4 hover:bg-orange-100"
    >
      Contact
    </Link>

    <Link
      to="/wishlist"
      onClick={() => setMenuOpen(false)}
      className="px-6 py-4 hover:bg-orange-100"
    >
      Wishlist
    </Link>

    <Link
      to="/cart"
      onClick={() => setMenuOpen(false)}
      className="px-6 py-4 hover:bg-orange-100"
    >
      Cart
    </Link>

    <Link
      to="/Auth"
      onClick={() => setMenuOpen(false)}
      className="px-6 py-4 hover:bg-orange-100 "
    > 
     <FaUser className="h-6 w-6 rounded-full shadow-md shadow-gray-400" />         
    </Link>

  </div>
          </div>



              </div>
          
        )}
      </div>
    </>
  );
};

export default Navbar;
