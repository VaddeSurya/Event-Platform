import React, { useEffect, useState } from "react"
import api from "./api"
import Navbar from "./Navbar"

export default function Events() {
  const [events, setEvents] = useState([])
  const userId = JSON.parse(atob(localStorage.getItem("token").split(".")[1])).id

  const load = async () => {
    const res = await api.get("/events")
    setEvents(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  const join = async id => {
    try {
      await api.post(`/events/${id}/rsvp`)
      load()
    } catch (e) {
      alert(e.response?.data?.message)
    }
  }

  const leave = async id => {
    await api.delete(`/events/${id}/rsvp`)
    load()
  }

  return (
    <>
      <Navbar />

      <div style={{ maxWidth: 1100, margin: "30px auto", padding: "0 15px" }}>
        <h2 style={{ marginBottom: 20 }}>Upcoming Events</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20
          }}
        >
          {events.map(e => {
            const joined = e.attendees.includes(userId)
            const full = e.attendeesCount >= e.capacity

            return (
              <div
                key={e._id}
                style={{
                  background: "#fff",
                  borderRadius: 10,
                  boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column"
                }}
              >
                {e.image && (
                  <img
                    src={e.image}
                    alt="event"
                    style={{
                      width: "100%",
                      height: 180,
                      objectFit: "cover"
                    }}
                  />
                )}

                <div style={{ padding: 16, flex: 1 }}>
                  <h3 style={{ marginBottom: 8 }}>{e.title}</h3>
                  <p style={{ fontSize: 14, color: "#555", marginBottom: 12 }}>
                    {e.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 14,
                      marginBottom: 12
                    }}
                  >
                    <span>
                      👥 {e.attendeesCount} / {e.capacity}
                    </span>

                    {full && (
                      <span
                        style={{
                          background: "#fee2e2",
                          color: "#b91c1c",
                          padding: "4px 8px",
                          borderRadius: 6,
                          fontSize: 12
                        }}
                      >
                        Full
                      </span>
                    )}
                  </div>
                </div>

                <div style={{ padding: 16, borderTop: "1px solid #eee" }}>
                  {!joined && !full && (
                    <button
                      onClick={() => join(e._id)}
                      style={{
                        width: "100%",
                        padding: 10,
                        borderRadius: 6,
                        border: "none",
                        background: "#2563eb",
                        color: "#fff",
                        cursor: "pointer"
                      }}
                    >
                      Join Event
                    </button>
                  )}

                  {joined && (
                    <button
                      onClick={() => leave(e._id)}
                      style={{
                        width: "100%",
                        padding: 10,
                        borderRadius: 6,
                        border: "none",
                        background: "#dc2626",
                        color: "#fff",
                        cursor: "pointer"
                      }}
                    >
                      Leave Event
                    </button>
                  )}

                  {!joined && full && (
                    <button
                      disabled
                      style={{
                        width: "100%",
                        padding: 10,
                        borderRadius: 6,
                        border: "none",
                        background: "#9ca3af",
                        color: "#fff"
                      }}
                    >
                      Event Full
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
