import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
const Navbar = () => {
  let navigate=useNavigate()
  return (
    <div>
        <nav style={{border:"2px solid", padding:"20px",display:"flex",gap:"40px"}}>
       <Link to="/home">Home</Link>
       <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <button onClick={()=>{
          navigate("/")
        }}>Signout</button>
        </nav>
    </div>
  )
}

export default Navbar