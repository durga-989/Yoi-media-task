import React, { useState } from 'react'
import './index.css'
const Login = () => {
  const [data,setData]=useState({
    email:"",
    password:""
  })

  


  const inputHandler=(e)=>{
    setData({
      ...data,
      [e.target.name]:e.target.value
    })
  }

  const submitHandler=e=>{
    
     e.preventDefault()
     if(!(data.email.includes("@"))){
      alert("email must includes @ sign")
     }
     else{
      alert("login successfull!")
     }
  }
  return (
    <React.Fragment>
      <div className="whole">
        <div className="content">
              <h1>Hello Students!</h1>
              <p>Please Login here to see the updates of the course</p>
        </div>
      <div className="container">
        <h1>Login</h1>
        <form onSubmit={submitHandler}>
            <label>Email</label><br />
            <input type="email"  name="email" value={data.email} onChange={inputHandler}/><br/>
            <label>Password</label>
            <input type="password" name="password" value={data.password} onChange={inputHandler}/><br />
            <input type="submit" value="login" style={{backgroundColor:"white",marginTop:"20px",width:"100px",borderRadius:"5px",cursor:"pointer",textAlign:"center"}}/>
        </form>
    </div>
      </div>

    </React.Fragment>
    
  )
}

export default Login