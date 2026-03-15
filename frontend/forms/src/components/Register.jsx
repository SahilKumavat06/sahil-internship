import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [firstname,setFirstname] = useState("")
  const [lastname,setLastname] = useState("")
  const [password,setPassword] = useState("")
  const [confirmPassword,setConfirmPassword] = useState("")
  const [age,setAge] = useState("")
  const [contact,setContact] = useState("")
  const [gender,setGender] = useState("")

  async function handleSubmition(e){

    e.preventDefault()

    if(password !== confirmPassword){
      alert("Passwords are not matching")
      return
    }

    const data = {
      firstname,
      lastname,
      password,
      age,
      contact,
      gender
    }

    await axios.post("http://localhost:3000/users",data)

    console.log("User Registered")

    navigate("/signin")
  }

  return (

    <div>

      <form onSubmit={handleSubmition}>

        <input
        type="text"
        placeholder="Firstname"
        value={firstname}
        onChange={(e)=>setFirstname(e.target.value)}
        />

        <input
        type="text"
        placeholder="Lastname"
        value={lastname}
        onChange={(e)=>setLastname(e.target.value)}
        />

        <input
        type="text"
        placeholder="Password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        />

        <input
        type="text"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e)=>setConfirmPassword(e.target.value)}
        />

        <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e)=>setAge(e.target.value)}
        />

        <input
        type="tel"
        placeholder="Contact"
        value={contact}
        onChange={(e)=>setContact(e.target.value)}
        />

        <div>
          Male
          <input type="radio" value="Male" onChange={(e)=>setGender(e.target.value)} />

          Female
          <input type="radio" value="Female" onChange={(e)=>setGender(e.target.value)} />
        </div>

        <button type="submit">Register</button>

        <Link to="/signin">Already user?</Link>

      </form>

    </div>
  )
}

export default Register