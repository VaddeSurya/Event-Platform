import express from "express"
import Event from "../models/Event.js"
import auth from "../middleware/auth.js"
import upload from "../middleware/upload.js"

const router = express.Router()

router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Image not received" })
    }

    const event = await Event.create({
      title: req.body.title,
      description: req.body.description,
      dateTime: req.body.dateTime,
      location: req.body.location,
      capacity: Number(req.body.capacity),
      image: req.file.path,
      createdBy: req.user.id
    })

    res.json(event)
  } catch (err) {
    console.error("CREATE EVENT ERROR:", err)
    res.status(500).json({ message: err.message })
  }
})



router.get("/", async (req, res) => {
  res.json(await Event.find())
})

router.get("/me/created", auth, async (req, res) => {
  const events = await Event.find({ createdBy: req.user.id })
  res.json(events)
})

router.get("/me/attending", auth, async (req, res) => {
  const events = await Event.find({ attendees: req.user.id })
  res.json(events)
})

router.post("/:id/rsvp", auth, async (req, res) => {
  const event = await Event.findOneAndUpdate(
    {
      _id: req.params.id,
      attendees: { $ne: req.user.id },
      $expr: { $lt: ["$attendeesCount", "$capacity"] }
    },
    {
      $push: { attendees: req.user.id },
      $inc: { attendeesCount: 1 }
    },
    { new: true }
  )

  if (!event) {
    return res.status(400).json({ message: "Event full or already joined" })
  }

  res.json(event)
})

router.delete("/:id/rsvp", auth, async (req, res) => {
  const event = await Event.findOneAndUpdate(
    { _id: req.params.id, attendees: req.user.id },
    {
      $pull: { attendees: req.user.id },
      $inc: { attendeesCount: -1 }
    },
    { new: true }
  )

  res.json(event)
})

router.delete("/:id", auth, async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) return res.sendStatus(404)

  if (event.createdBy.toString() !== req.user.id) {
    return res.sendStatus(403)
  }

  await event.deleteOne()
  res.sendStatus(204)
})

export default router
