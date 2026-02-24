import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Welcome from './Welcome'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Login from './Login'
import Register from './Register'
import { useState } from 'react'

const App = () => {
  let [data,setData]=useState("")
  return (
    <div>
   <Routes>
     <Route path='/' element={<Welcome/>}></Route>
     <Route path='/login' element={<Login data={data}/>}></Route>
     <Route path='/register' element={<Register setdata={setData}/>}></Route>
     <Route path='/home' element={<Home/>}></Route>
     <Route path='/contact' element={<Contact/>}> </Route>
     <Route path='/about' element={<About/>}></Route>
   </Routes>
    </div>
  )
}

export default App