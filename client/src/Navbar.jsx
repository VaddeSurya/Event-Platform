import React from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Navbar() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <nav style={{ 
      background: "#ffffff", 
      borderBottom: "1px solid #e2e8f0", 
      padding: "0 20px",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <div style={{ 
        maxWidth: 1000, 
        margin: "auto", 
        height: 64, 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "space-between" 
      }}>
        <div style={{ display: "flex", gap: "24px" }}>
          <Link to="/" style={{ color: "#1e293b", fontWeight: 600, textDecoration: "none" }}>Events</Link>
          <Link to="/create" style={{ color: "#64748b", fontWeight: 500, textDecoration: "none" }}>Create Event</Link>
          <Link to="/dashboard" style={{ color: "#64748b", fontWeight: 500, textDecoration: "none" }}>Dashboard</Link>
        </div>
        <button 
          onClick={logout} 
          style={{ 
            width: "auto", 
            marginTop: 0, 
            padding: "8px 16px", 
            background: "#fee2e2", 
            color: "#dc2626", 
            fontSize: "14px" 
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  )
}