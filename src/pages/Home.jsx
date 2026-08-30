import React, { useEffect } from 'react'
import Carousel from '../components/Carousel'
import { getData } from '../context/DataContext'
import CategoryFilter from '../components/CategoryFilter'
import MidBanner from '../components/Midbanner'
import  Features  from '../components/Features'

const Home = () => {
 
  
  return (
    <div className='overflow-x-hidden mt-17.5 z-0 bg-gray-200'>
       <Carousel/>
       {<CategoryFilter/>}
       <MidBanner/>
       <Features/>
    </div>
  )
}

export default Home
