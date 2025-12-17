import React, { useEffect, useState } from "react"
import api from "./api"
import Navbar from "./Navbar"

export default function Dashboard() {
  const [created, setCreated] = useState([])
  const [attending, setAttending] = useState([])

  useEffect(() => {
    api.get("/events/me/created").then(r => setCreated(r.data))
    api.get("/events/me/attending").then(r => setAttending(r.data))
  }, [])

  const ListHeader = ({ title }) => (
    <h3 style={{ borderBottom: "2px solid #e2e8f0", paddingBottom: 12, marginBottom: 20 }}>{title}</h3>
  )

  return (
    <>
      <Navbar />
      <div className="container">
        <h2 style={{ fontSize: 32, marginBottom: 40 }}>Your Dashboard</h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <section>
            <ListHeader title="Events You Organized" />
            {created.length === 0 && <p style={{ color: "#94a3b8" }}>No events created yet.</p>}
            {created.map(e => (
              <div className="card" key={e._id} style={{ marginBottom: 12, padding: 16 }}>
                <div style={{ fontWeight: 600 }}>{e.title}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>{e.attendeesCount} participants registered</div>
              </div>
            ))}
          </section>

          <section>
            <ListHeader title="Events You're Attending" />
            {attending.length === 0 && <p style={{ color: "#94a3b8" }}>You haven't joined any events.</p>}
            {attending.map(e => (
              <div className="card" key={e._id} style={{ marginBottom: 12, padding: 16, borderLeft: "4px solid #4f46e5" }}>
                <div style={{ fontWeight: 600 }}>{e.title}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>📍 {e.location}</div>
              </div>
            ))}
          </section>
        </div>
      </div>
    </>
  )
}