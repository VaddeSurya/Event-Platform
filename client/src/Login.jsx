// Applies to both Login and Register
import React from "react"
import api from "./api"
import { Link } from "react-router-dom"

export default function Login() {
  const submit = async e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    try {
      const res = await api.post("/auth/login", data)
      localStorage.setItem("token", res.data.token)
      location.href = "/"
    } catch (err) {
      if (err.response?.status === 404) alert("User does not exist.")
      else if (err.response?.status === 401) alert("Wrong password.")
      else alert("Login failed")
    }
  }

  return (
    <div className="container" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh" }}>
      <div className="card" style={{ width: "100%", maxWidth: 400 }}>
        <h2 style={{ textAlign: "center", marginBottom: 8 }}>Welcome Back</h2>
        <p style={{ textAlign: "center", color: "#64748b", marginBottom: 24 }}>Please enter your details</p>
        <form onSubmit={submit}>
          <label style={{ fontSize: 14, fontWeight: 500 }}>Email Address</label>
          <input name="email" type="email" placeholder="name@company.com" required />
          <div style={{ marginTop: 16 }}>
            <label style={{ fontSize: 14, fontWeight: 500 }}>Password</label>
            <input type="password" name="password" placeholder="••••••••" required />
          </div>
          <button type="submit">Sign In</button>
        </form>
        <p style={{ marginTop: 24, textAlign: "center", fontSize: 14, color: "#64748b" }}>
          Don’t have an account? <Link to="/register" style={{ color: "#4f46e5", fontWeight: 600 }}>Register</Link>
        </p>
      </div>
    </div>
  )
}