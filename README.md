<p align="center">
<!-- Replace src with your actual logo path once you have one -->
<!-- <img src="assets/logo.png" alt="NoteHub Logo" width="160"> -->
</p>

<h1 align="center">NoteHub</h1>

<p align="center">
<strong>Full-stack note management application built with the MERN stack</strong>
</p>

<p align="center">
Authentication · CRUD Notes · Search · JWT · Responsive UI
</p>

<p align="center">
<a href="https://notehub-32bz.onrender.com">
  <img src="https://img.shields.io/badge/Live%20Demo-notehub--32bz.onrender.com-blue?style=for-the-badge" alt="Live Demo">
</a>
</p>

<p align="center">
<img src="https://img.shields.io/badge/Status-Deployed-success" alt="Status">
&nbsp;
<img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black" alt="React">
&nbsp;
<img src="https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white" alt="Node.js">
&nbsp;
<img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=white" alt="Express">
&nbsp;
<img src="https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white" alt="MongoDB">
&nbsp;
<img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
</p>

---

NoteHub is a clean and modern full-stack notes application that lets users register, log in, and manage their personal notes with complete CRUD functionality, search, and secure JWT-based authentication. Built with the MERN stack and a responsive Tailwind CSS interface.

---

## Why this project exists

Most beginner full-stack projects stop at basic CRUD without proper authentication or production considerations.

NoteHub focuses on the fundamentals that matter in real applications:

- **Secure authentication** — JWT-based auth with protected routes and persistent sessions
- **User isolation** — Every note belongs to a specific user; ownership is enforced on every request
- **Clean architecture** — Separate frontend and backend with clear API boundaries
- **Search functionality** — Quickly find notes by title or content
- **Responsive design** — Works well on both desktop and mobile
- **Production deployment** — Fully deployed on Render with environment-based configuration

The goal is to demonstrate solid full-stack engineering fundamentals through a focused, end-to-end application.

---

## Architecture

Monolithic MERN application. The Express backend serves both the API and the built React frontend in production.

```text
┌─────────────────────────────────────┐
│         React Frontend              │
│   (Vite + Tailwind + React Router)  │
└─────────────────┬───────────────────┘
                  │ HTTP (Axios)
┌─────────────────▼───────────────────┐
│         Express API Server          │
│                                     │
│   Auth Routes · Notes Routes        │
│   JWT Middleware · Mongoose Models  │
└─────────────────┬───────────────────┘
                  │
         ┌────────▼────────┐
         │    MongoDB      │
         │  (Users + Notes)│
         └─────────────────┘
```

**Key decisions**
- Single repository containing both frontend and backend
- JWT stored on the client for session persistence
- Passwords hashed with bcrypt before storage
- Frontend built with Vite and served as static files in production
- Environment variables for secrets and database connection

---

## Tech Stack

| Layer              | Technology                          |
| ------------------ | ----------------------------------- |
| Frontend           | React + Vite + Tailwind CSS         |
| Routing            | React Router DOM                    |
| HTTP Client        | Axios                               |
| Backend            | Node.js + Express.js                |
| Database & ODM     | MongoDB + Mongoose                  |
| Authentication     | JSON Web Tokens (JWT) + bcryptjs    |
| Styling            | Tailwind CSS                        |
| Deployment         | Render                              |

---

## Core Features

### Authentication
- User registration and login
- JWT-based authentication
- Protected routes on both frontend and backend
- Persistent login sessions

### Notes Management
- Create, read, update, and delete notes
- User-specific notes (ownership enforced)
- Search notes by title or content
- Clean and responsive interface

### Platform
- Fully responsive UI
- Production deployment with environment configuration
- Separate development and production builds

---

## Project Structure

```text
notehub/
├── backend/
│   ├── config/              # Database connection
│   ├── middleware/          # JWT authentication middleware
│   ├── models/              # User & Note Mongoose models
│   ├── routes/              # Auth & Notes routes
│   └── server.js            # Express entry point
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   └── vite.config.js
├── package.json             # Root scripts (dev, build, start)
└── README.md
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)

### 1. Clone & install

```bash
git clone https://github.com/adityasah15/notehub.git
cd notehub
npm install
cd frontend && npm install && cd ..
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

### 3. Run in development

**Backend:**
```bash
npm run dev
```

**Frontend (separate terminal):**
```bash
cd frontend
npm run dev
```

### 4. Production build

```bash
npm run build
npm start
```

Once running:

- Frontend (dev) → `http://localhost:5173`
- Backend API → `http://localhost:5000`
- Live Demo → [https://notehub-32bz.onrender.com](https://notehub-32bz.onrender.com)

---

## API Overview

| Method | Endpoint              | Description                | Auth Required |
| ------ | --------------------- | -------------------------- | ------------- |
| POST   | `/api/users/register` | Register a new user        | No            |
| POST   | `/api/users/login`    | Login and receive JWT      | No            |
| GET    | `/api/notes`          | Get all notes of the user  | Yes           |
| POST   | `/api/notes`          | Create a new note          | Yes           |
| PUT    | `/api/notes/:id`      | Update a note              | Yes           |
| DELETE | `/api/notes/:id`      | Delete a note              | Yes           |

---

## Engineering Focus

This project prioritizes:

- Clear separation between frontend and backend
- Secure authentication and route protection
- Consistent API design
- Clean and responsive user interface
- Simple but production-ready deployment

---

## License

This is a personal engineering / portfolio project.  
Feel free to read the code and learn from the patterns. Commercial use or redistribution is not intended without permission.

---

**Built as a deliberate exercise in full-stack MERN development.**
