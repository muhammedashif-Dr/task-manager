# Vortex Tasks - Ultimate Task Management Dashboard

Vortex Tasks is a modern, responsive, and secure full-stack task management web application built on the MERN stack (MongoDB, Express, React, Node.js) with JWT authentication and real-time dashboard analytics.

---

## Key Features

- **Robust JWT Authentication**: Registration and Login flows with encrypted passwords (bcrypt) and persistent secure sessions.
- **Glassmorphism Design**: Sleek dark space styling built with CSS variables, glowing borders, smooth card lifts, and custom animations.
- **Real-Time Analytics Widgets**: Radial SVG monthly progress meter alongside stats containers tracking total, completed, active, pending, and overdue tasks.
- **Advanced Task Operations**:
  - Live search filters matching task titles/descriptions.
  - Category filters sorting by status, priority weight (High, Medium, Low), or due date.
  - Deadlines warning systems (red indicator alerts for overdue tasks).
- **Responsive Navigation**: Adaptable viewport layout from mobile screens to desktop panels.

---

## Tech Stack & Architecture

### Backend (Node.js / Express.js)
- **Mongoose**: Database object modeling.
- **Bcrypt.js**: Cryptographic password hashing.
- **JSON Web Tokens (JWT)**: Security token signatures.
- **Morgan / CORS**: Request parsing, logging, and cross-origin resource support.

### Frontend (React.js / Vite)
- **React Router Dom (v7)**: Navigation routing and Protected Route shields.
- **Lucide React**: High-quality vector iconography.
- **Vanilla CSS Layouts**: Flexible glassmorphic system.

---

## Installation & Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) and [MongoDB](https://www.mongodb.com) installed and running locally.

### 1. Clone the repository
```bash
git clone https://github.com/muhammedashif-Dr/task-manager.git
cd task-manager
```

### 2. Configure Backend Server
Navigate to the `server` directory, install packages, and set up your environment:
```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_jwt_key
```

Start the development backend server:
```bash
npm run dev
```
The API server will listen on `http://localhost:5000`.

### 3. Configure Frontend Client
Navigate to the `client` directory, install packages, and start the development app:
```bash
cd ../client
npm install
```

Create a `.env` file in the `client/` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the development client:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to interact with the dashboard.

---

## API Documentation

### Authentication Routes (`/api/auth`)
- `POST /api/auth/register` - Create a new user profile.
- `POST /api/auth/login` - Authenticate credentials and return JWT.
- `GET /api/auth/me` - Retrieve profile info for the logged-in session (requires JWT).

### Task Management Routes (`/api/tasks`)
All task routes are secured with JWT and require the authorization token in headers: `Authorization: Bearer <token>`.
- `GET /api/tasks` - List tasks (supports query strings `search`, `status`, `priority`, `sortBy`).
- `POST /api/tasks` - Create a task.
- `GET /api/tasks/:id` - Fetch details for a specific task.
- `PUT /api/tasks/:id` - Update task details, status, or tags.
- `DELETE /api/tasks/:id` - Remove a task.
