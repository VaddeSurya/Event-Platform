import React from "react"
import api from "./api"
import { Link } from "react-router-dom"

export default function Register() {
  const submit = async e => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))

    try {
      await api.post("/auth/register", data)
      alert("Account created successfully")
      location.href = "/login"
    } catch (err) {
      if (err.response?.status === 409) {
        alert("User already exists. Please login.")
      } else {
        alert("Registration failed")
      }
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Register</h2>

        <form onSubmit={submit}>
          <input name="name" placeholder="Name" required />
          <input name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <button>Create Account</button>
        </form>

        <p style={{ marginTop: 10 }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}
