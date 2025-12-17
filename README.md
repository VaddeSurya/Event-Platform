🎉 Mini Event Platform (MERN Stack)

A full-stack web application that allows users to create, view, and RSVP to events with strict capacity control, secure authentication, and image uploads, built using the MERN stack.

🛠 Tech Stack
Frontend

React (Vite)

React Router

Axios

CSS (Custom UI)

Backend

Node.js

Express.js

MongoDB (Atlas)

Mongoose

JWT Authentication

Multer + Cloudinary (Image Upload)

Deployment

Frontend: Vercel / Netlify

Backend: Render / Railway

Database: MongoDB Atlas

Image Storage: Cloudinary

✨ Features
🔐 Authentication

User Registration & Login

JWT-based stateless authentication

Secure password hashing using bcrypt

📅 Event Management

Create events with:

Title

Description

Date & Time

Location

Capacity

Image upload

View all upcoming events

Only creators can delete their own events

🙋 RSVP System (Core Logic)

Join & Leave events

Strict capacity enforcement

Concurrency-safe RSVP handling

No duplicate RSVPs per user

🖼 Image Upload

Event images uploaded to Cloudinary

Only image URLs stored in MongoDB

Images displayed on event cards

👤 User Dashboard

View events created by the user

View events the user is attending

📱 Responsive UI

Mobile-friendly design

Clean, professional card-based layout

Animated Login & Register screens

⚙️ RSVP Capacity & Concurrency Handling (Important)

To prevent overbooking, RSVP logic uses atomic MongoDB updates with $expr.

Event.findOneAndUpdate(
  {
    _id: eventId,
    attendees: { $ne: userId },
    $expr: { $lt: ["$attendeesCount", "$capacity"] }
  },
  {
    $push: { attendees: userId },
    $inc: { attendeesCount: 1 }
  },
  { new: true }
)

✅ This ensures:

No race conditions

No exceeding event capacity

No duplicate RSVPs

📂 Folder Structure
mini-event-platform/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api.js
│   │   └── App.jsx
│
├── server/
│   ├── src/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middleware/
│   │   └── config/
│   ├── server.js
│   └── .env

🧪 API Endpoints
Auth

POST /api/auth/register

POST /api/auth/login

Events

POST /api/events (create event with image)

GET /api/events (list events)

POST /api/events/:id/rsvp (join)

DELETE /api/events/:id/rsvp (leave)

DELETE /api/events/:id (creator only)

Dashboard

GET /api/events/me/created

GET /api/events/me/attending

🖥 Run Locally
Backend Setup
cd server
npm install


Create .env:

MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>


Run server:

npm start

Frontend Setup
cd client
npm install
npm run dev

🔐 Security Highlights

JWT authentication for protected routes

Passwords hashed using bcrypt

Environment variables for secrets

Cloudinary credentials never exposed to frontend

💼 Interview Highlights (Talking Points)

Implemented atomic MongoDB operations for concurrency safety

Used Cloudinary + Multer for scalable image handling

Clean REST API design

Proper error handling with HTTP status codes

Modular, maintainable project structure

🌱 Future Enhancements

Search & filter events

AI-generated event descriptions

Dark mode

Notifications

Event editing

✅ Submission Checklist

 Deployed frontend & backend

 GitHub repository with full source code

 README with setup & concurrency explanation

 All required features implemented

👨‍💻 Author

Surya
Full Stack Developer | MERN | AWS

🎯 Final Interview One-Liner

I built a full-stack event platform using MERN with secure authentication, concurrency-safe RSVP handling, and cloud-based image uploads, ensuring scalability and data consistency.