import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = (prop) => {
    // console.log(prop);
    let {setdata}=prop;
    let [name,setName]=useState("")
    let [email,setEmail]=useState("")
    let [password,setPassword]=useState("")
    let navigate=useNavigate()


    let handleButton=()=>{
       let details={
        name,
        email,
        password
       }
       setdata(details)
        alert("Registered successfully...")
        navigate("/login")
    }
  return (
    <div>
        <h1>Register page</h1>

        <input type="text" placeholder='Enter name'  value={name} onChange={(e)=>{setName(e.target.value)}}/>
        <br /> <br />
        <input type="text"placeholder='Enter email' value={email} onChange={(e)=>{setEmail(e.target.value)}} />
        <br /> <br />
        <input type="text" placeholder=' Enter password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
        <br /> <br />
        <button onClick={handleButton}>Register</button>
    </div>
  )
}

export default Register