import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'
import axios from 'axios'
import Footer from './components/Footer'
import SingleProduct from './pages/SingleProduct'
import Whishlist from './pages/Whishlist'
import Auth from './pages/Auth'
const App = () => {

 

  return (
    <BrowserRouter>
      <Navbar/>
      
       <Routes>
        <Route path='/' element={<Home/>}/>
        {/*all products filter*/}
        <Route path='/product' element={<Product/>}/>
        {/*cateogory products filter*/}
         <Route path="/products/:category" element={<Product />} />
         <Route path='/product/:id' element={<SingleProduct/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/Auth' element={<Auth/>}/>
        <Route path='/wishlist' element={<Whishlist/>}/>
       </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
