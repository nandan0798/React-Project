import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = (prop) => {

    let [name,setName]=useState("")
    let [password,setPassword]=useState("")
   let [error,setError]= useState("")
    console.log(prop);
    let {data}=prop
    console.log(data);
     let handleClick=()=>{
        if(!data){
         setError("Please register first")
         return;
        }

        if(data.name===name && data.password===password){
            navigate("/home")
        }
        else{
            setError("Invalid credentials")
        }
     }

     let navigate=useNavigate()
  return (
    <div>
        <h1>Login page</h1>

<input type="text" placeholder='Enter name' value={name} onChange={(e)=>{setName(e.target.value)}} />
 <br /> <br />
<input type="text" placeholder='Enter password'value={password}  onChange={(e)=>{setPassword(e.target.value)}}/>
<br /> <br />
<button  onClick={handleClick}>Login</button>
    

    {error && <p>{error}</p> }
    </div>
  )
}

export default Login