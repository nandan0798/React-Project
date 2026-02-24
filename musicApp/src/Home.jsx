import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import Songs from './sONGS.JSX'

const Home = () => {
  return (
    <div style={{border:"2px solid red", height:"100%"}}>
      <Navbar/>
      <Songs/>
      <Footer/>
    </div>
  )
}

export default Home