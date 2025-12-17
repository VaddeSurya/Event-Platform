import "dotenv/config"   // 🔴 THIS IS THE KEY FIX

import express from "express"
import mongoose from "mongoose"
import cors from "cors"

import authRoutes from "./src/routes/auth.js"
import eventRoutes from "./src/routes/event.js"


const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/events", eventRoutes)

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("MongoDB connected")
  app.listen(5000, () => console.log("Server running on port 5000"))
})
