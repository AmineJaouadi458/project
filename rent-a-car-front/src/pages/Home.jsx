import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Services from '../components/Services'
import CarList from '../components/Carlist'

const Home = () => {
  return (
  <div>
   <Hero/>
   <CarList/>
   <Services/>

   </div>
  )
}

export default Home