
# Event Platform — MERN Stack

A production-ready full-stack Event Platform built using the MERN stack (MongoDB, Express, React, Node.js).
The platform enables user authentication, event creation, image uploads, and a concurrency-safe RSVP system
with strict capacity enforcement.

---

## 🌐 Live Application

Frontend (Vercel):
https://event-platform-886d.vercel.app/login

Backend (Render):
https://event-platform-n07t.onrender.com

---

## 📂 Repository Structure

Event-Platform/
├── client/        # React (Vite) Frontend
├── server/        # Node.js + Express Backend
├── .gitignore
└── README.md

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- React Router
- Axios
- Custom CSS (Responsive UI)

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcrypt
- Multer + Cloudinary

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Image Storage: Cloudinary

---

## ✨ Features

### 🔐 Authentication
- Register & Login
- JWT-based authentication
- bcrypt password hashing
- Proper error handling

### 📅 Event Management
- Create events with title, description, date, location, capacity & image
- View all events
- Delete events (creator only)

### 🙋 RSVP System
- Join / Leave events
- No duplicate RSVPs
- Capacity strictly enforced
- Concurrency-safe logic

### 🖼 Image Uploads
- Cloudinary-based image storage
- Only image URLs stored in MongoDB

### 👤 Dashboard
- Events created by user
- Events user is attending

### 📱 UI / UX
- Responsive layout
- Protected routes
- Clean, professional design

---

## ⚙️ RSVP Capacity & Concurrency Handling

MongoDB atomic updates are used to avoid race conditions during simultaneous RSVPs.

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
);

✔ Prevents overbooking  
✔ Ensures one RSVP per user  
✔ No locks or transactions required  

---

## 🧪 API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Events
- POST /api/events
- GET /api/events
- POST /api/events/:id/rsvp
- DELETE /api/events/:id/rsvp
- DELETE /api/events/:id

### Dashboard
- GET /api/events/me/created
- GET /api/events/me/attending

---

## ▶️ How to Run the Project Locally

### 🔹 Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Cloudinary account
- Git

---

### 🔹 Step 1: Clone the Repository

git clone https://github.com/<your-username>/Event-Platform.git
cd Event-Platform

---

### 🔹 Step 2: Backend Setup

cd server
npm install

Create a `.env` file inside the `server` folder:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_URL=cloudinary://<api_key>:<api_secret>@<cloud_name>

Start backend server:
npm start

Backend will run at:
http://localhost:5000

---

### 🔹 Step 3: Frontend Setup

Open a new terminal:

cd client
npm install
npm run dev

Frontend will run at:
http://localhost:5173

---

### 🔹 Step 4: Configure API URL (Frontend)

In `client/.env`:

VITE_API_URL=http://localhost:5000/api

Restart frontend after updating env.

---

## 🔐 Security Practices
- JWT-based authentication
- Password hashing with bcrypt
- Environment variables for secrets
- `.env` ignored via `.gitignore`

---

## 🚀 Deployment Summary
- Frontend deployed on Vercel
- Backend deployed on Render
- MongoDB Atlas for database
- Cloudinary for image storage

---

## 🎯 Interview Highlights
- Concurrency-safe RSVP logic
- Scalable image upload using Cloudinary
- Clean REST API design
- Production-ready deployment

---

## 👨‍💻 Author

Deepak Ajay Vadde  
Full-Stack Developer (MERN)

---

## 📌 One-Line Summary
A production-ready MERN event platform with secure authentication, concurrency-safe RSVP handling, and cloud image uploads.

