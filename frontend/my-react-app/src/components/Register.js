import React, { useState } from "react";
import API from "../services/api";
import { Link,useNavigate } from "react-router-dom";
import "./Login.css";
function Register() {
  const [form, setForm] = useState({ username: "", password: "", role: "user" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      alert(res.data.msg || "Registered successfully!");
      navigate("/login");
    } catch (error) {
      // If backend returns an error, show its message
      const msg =
        error.response?.data?.msg || "Registration failed. Please try again.";
      alert(msg);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form" style={{ padding: "20px" }}>
      <h2>Register</h2>

      <input
        type="text"
        name="username"
        autoComplete="new-username"
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
        required
      />

      <input
        type="password"
        name="password"
        autoComplete="new-password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        required
      />

      
      <label style={{ display: "block", marginTop: "10px" }}>Select Role:</label>
      <select
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      >
        <option value="user">User</option>
        {/* <option value="admin">Admin</option> */}
      </select>

      <br />
      <button type="submit" style={{ marginTop: "15px" }}>
        Register
      </button>
      <Link to="/login"><button type="button">login</button></Link>
    </form>
  );
}

export default Register;
