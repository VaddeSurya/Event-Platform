
import mongoose from "mongoose"

export default mongoose.model("Event", new mongoose.Schema({
  title: String,
  description: String,
  dateTime: String,
  location: String,
  capacity: Number,
  image: String,
  attendeesCount: { type: Number, default: 0 },
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}))
