import React from 'react'
import { useNavigate } from 'react-router-dom'

const Welcome = () => {
 let navigate=useNavigate()
    let handleLogin=()=>{
      navigate("/login")
    }
    let handleRegister=()=>{
     navigate("/register")
    }
  return (

    <div>
        <h1>Welcome</h1>
        <button onClick={handleLogin}>Login</button>
        <button onClick={handleRegister}>Register</button>
    </div>
  )
}

export default Welcome