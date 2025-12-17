import React, { useState } from "react"
import api from "./api"
import Navbar from "./Navbar"
import { useNavigate } from "react-router-dom"

export default function CreateEvent() {
  const navigate = useNavigate()
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: "",
    description: "",
    dateTime: "",
    location: "",
    capacity: ""
  })

  const change = e =>
    setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    if (!image) {
      alert("Please select an image")
      return
    }

    setLoading(true)

    try {
      const data = new FormData()
      data.append("title", form.title)
      data.append("description", form.description)
      data.append("dateTime", form.dateTime)
      data.append("location", form.location)
      data.append("capacity", String(form.capacity))
      data.append("image", image)

      await api.post("/events", data, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      })

      navigate("/")
    } catch (err) {
      alert(err.response?.data?.message || "Event creation failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <form onSubmit={submit} style={{ maxWidth: 400, margin: "20px auto" }}>
        <h2>Create Event</h2>

        <input name="title" placeholder="Title" onChange={change} required />
        <input name="description" placeholder="Description" onChange={change} required />
        <input type="datetime-local" name="dateTime" onChange={change} required />
        <input name="location" placeholder="Location" onChange={change} required />
        <input type="number" name="capacity" placeholder="Capacity" onChange={change} required />
        <input
          type="file"
          accept="image/*"
          onChange={e => setImage(e.target.files[0])}
          required
        />

        <button disabled={loading}>
          {loading ? "Creating..." : "Create"}
        </button>
      </form>
    </>
  )
}
