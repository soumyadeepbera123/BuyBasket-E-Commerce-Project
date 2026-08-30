import React from 'react'
import { Link } from 'react-router-dom'
// import Logo from '../assets/Logo.png'
import { FaFacebook, FaInstagram, FaPinterest, FaTwitterSquare } from 'react-icons/fa'
import logo from '../assets/logo.png';
const Footer = () => {
  return (
    <footer className='bg-gray-50 border border-gray-200 text-gray-500 py-10'>
      <div className='max-w-7xl mx-auto px-4 md:flex md:justify-between'>
        {/*  info */}
        <div className='mb-6 md:mb-0'>
            <Link to='/'>
              {/* <img src={Logo} alt="" className='w-32'/> */}
             <img src={logo} className="w-40 " alt="" />
            </Link>
            <p className='mt-4 text-sm'>Your One-Stop Destination for Fashion,<br/> Electronics, Home Essentials, Beauty, and More.</p>
            <p className='mt-2 text-sm'>123 Shopping Street, Kolkata, West Bengal 700001</p>
            <p className='text-sm mt-2'>Email: support@buybasket.com</p>
            <p className='text-sm'>Phone: +91 98765 43210</p>
        </div>
        {/* customer service link */}
        <div className='mb-6 md:mb-0'>
            <h3 className='text-xl text-gray-600 font-semibold'>Customer Service</h3>
            <ul className='mt-2 text-sm space-y-2'>
                <li>Contact Us</li>
                <li>Shipping & Returns</li>
                <li>FAQs</li>
                <li>Order Tracking</li>
                <li>Size Guide</li>
            </ul>
        </div>
        {/* social media links */}
        <div className='mb-6 md:mb-0'>
            <h3 className='text-xl text-gray-600  font-semibold'>Follow Us</h3>
            <div className='flex space-x-4 mt-2'>
                <FaFacebook/>
                <FaInstagram/>
                <FaTwitterSquare/>
                <FaPinterest/>
            </div>
        </div>
        {/* newsletter subscription */}
        <div>
            <h3 className='text-xl text-gray-600  font-semibold'>Stay in the Loop</h3>
            <p className='mt-2 text-sm'>Subscribe to get special offers, free giveaways, and more</p>
            <form action="" className='mt-4 flex'>
                <input 
                type="email" 
                placeholder='Your email address'
                className='w-full p-2 rounded-l-md  text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500'
                />
                <button type='submit' className='bg-orange-600 text-white px-4 rounded-r-md hover:bg-orange-700'>Subscribe</button>
            </form>
        </div>
      </div>
      {/* bottom section */}
      <div className='mt-8 border-t border-gray-200 pt-6 text-center text-sm'>
        <p>&copy; {new Date().getFullYear()} <span className='text-orange-600'>BuyBasket</span>. All rights reserved</p>
      </div>
    </footer>
  )
}

export default Footer