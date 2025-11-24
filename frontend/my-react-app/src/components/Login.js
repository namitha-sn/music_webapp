import React, { useState,useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Login(){
    const [form,setForm]=useState({username:"",password:""});
    const navigate=useNavigate();
useEffect(() => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
}, []);
    const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await API.post("/auth/login", form);
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user_id", res.data.user_id);
    localStorage.setItem("role", res.data.role);

    if (res.data.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }
  } catch (error) {
    alert("Login failed...");
  }
};

    return(
        <form onSubmit={handleSubmit} className="form">
            <h2>login</h2>
            <input 
            type="text"
            placeholder="username"
            autoComplete="new-username"
            value={form.username}
            onChange={(e)=>setForm({...form,username:e.target.value})}/>
             
            <input
            type="password"
            placeholder="password"
            autoComplete="new-password"
            value={form.password}
            onChange={(e)=>setForm({...form,password:e.target.value})}/>

            <button type="submit">Login</button>
            <Link to="/register"><button type="button">Register</button></Link>
        </form>
    );
}

export default Login;