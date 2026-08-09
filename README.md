# CourseHaven — Full-Stack Course Selling Platform

A full-stack MERN application for browsing, purchasing, and managing online courses, with separate user and role-based admin experiences.

**Live Demo:** https://course-selling-webapp.netlify.app
**Backend API:** https://course-selling-project-1.onrender.com

> Note: the backend is hosted on Render's free tier, which spins down after inactivity. The first request after idle time may take 30–60 seconds to respond.

---

## Features

### For Users
- Secure signup/login with JWT authentication and bcrypt password hashing
- Browse and search all available courses
- Purchase courses (duplicate-purchase protection built in)
- View purchase history / owned courses
- Edit profile (name, password)

### For Admins
- **Role-based access control** — Super Admin and Staff roles
- Invite-code-gated admin signup (prevents unauthorized admin account creation)
- Super Admin can create, view, and remove Staff accounts
- Create, update, and delete courses (with title, description, price, image, and YouTube video link)
- Staff can manage only the courses they personally created

### Platform
- Fully responsive UI, including a mobile-friendly collapsible sidebar
- Custom "historic parchment" themed design system (Tailwind CSS, custom color palette, Google Fonts)
- Deployed with a real production pipeline: GitHub → Render (backend) + Netlify (frontend), auto-deploy on push

---

## Tech Stack

**Frontend:** React (Vite), React Router, Tailwind CSS, Axios, React Hot Toast, React Icons
**Backend:** Node.js, Express.js
**Database:** MongoDB (Atlas), Mongoose
**Auth:** JSON Web Tokens (JWT), bcryptjs
**Deployment:** Render (backend), Netlify (frontend), MongoDB Atlas (database)

---

## Project Structure
course-selling-project/
├── index.js # Express app entry point
├── db.js # Mongoose schemas (User, Admin, Course, Purchase)
├── config.js # Environment variable exports
├── middleware/
│ ├── admin.js # Admin + super-admin auth middleware
│ └── user.js # User auth middleware
├── routes/
│ ├── admin.js # Admin auth, staff management, course CRUD
│ ├── course.js # Public course listing + purchase
│ └── user.js # User auth, purchases, profile
└── frontend/
└── src/
├── admin/ # Admin dashboard, course create/update, staff management
├── components/ # User-facing pages (Home, Courses, Buy, Login, etc.)
├── pages/ # Profile page
└── utils/ # Shared API config


---

## Getting Started Locally

### Prerequisites
- Node.js (v18+)
- A MongoDB Atlas account (free tier works)

### 1. Clone the repo
```bash
git clone https://github.com/SR9064/course-selling-project.git
cd course-selling-project
```

### 2. Backend setup
```bash
npm install
```

Create a `.env` file in the project root:
```env
MONGO_URL=your_mongodb_atlas_connection_string
JWT_USER_PASSWORD=your_random_secret
JWT_ADMIN_PASSWORD=your_other_random_secret
ADMIN_SIGNUP_SECRET=your_admin_invite_code
```

Run the backend:
```bash
npm run dev
```
Server runs at `http://localhost:3000`

### 3. Frontend setup
```bash
cd frontend
npm install
npm run dev
```
App runs at `http://localhost:5173`

---

## Security Notes

- Passwords are hashed with bcrypt before storage — never stored in plain text
- JWT tokens are used for stateless authentication, with separate secrets for user and admin tokens
- Admin signup requires a secret invite code, preventing unauthenticated users from self-granting admin privileges
- Staff accounts can only be created by an authenticated Super Admin — no public staff signup exists
- Environment variables (`.env`) are excluded from version control via `.gitignore`

---

## Roadmap

- [x] Core user & admin authentication
- [x] Course CRUD with role-based permissions
- [x] Production deployment (Render + Netlify + Atlas)
- [x] Mobile-responsive UI
- [ ] Real Stripe payment integration (subscriptions)
- [ ] Shopping cart for multi-course checkout
- [ ] Automated test suite

---

## Author

Saheli — built as a full-stack learning project covering authentication, role-based authorization, REST API design, and production deployment.

A few notes on using this well:
