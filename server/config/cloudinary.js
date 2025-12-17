import { v2 as cloudinary } from "cloudinary"
import { CloudinaryStorage } from "multer-storage-cloudinary"

cloudinary.config(process.env.CLOUDINARY_URL)
console.log("CLOUDINARY_URL =", process.env.CLOUDINARY_URL)

export const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "events",
    resource_type: "image",
    allowed_formats: ["jpg", "png", "jpeg"]
  }
})
