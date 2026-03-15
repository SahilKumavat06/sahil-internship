import axios from "axios";
import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";

function SignIn() {

  const [contact,setContact] = useState("")
  const [password,setPassword] = useState("")
  const navigate = useNavigate()

  async function handleSubmition(e){

    e.preventDefault()

    const res = await axios.get("http://localhost:3000/users")

    const users = res.data

    const user = users.find(
      (u)=> u.contact === contact && u.password === password
    )

    if(user){
      navigate("/users")
    }
    else{
      alert("Invalid login")
    }

  }

  return (

    <div>

      <form onSubmit={handleSubmition}>

        <input
        type="tel"
        placeholder="Contact"
        value={contact}
        onChange={(e)=>setContact(e.target.value)}
        />

        <input
        type="text"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <button type="submit">Login</button>

        <Link to="/">Create Account</Link>

      </form>

    </div>

  )
}

export default SignIn