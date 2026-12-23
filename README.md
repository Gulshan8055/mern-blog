# InkWell — MERN Blog Website

A full-stack blog starter built with MongoDB, Express, React, and Node.js. Includes JWT authentication, role-based admin access, post CRUD, likes, comments, profile editing, dashboards, and seeded demo content.

## Requirements

- Node.js 18+
- MongoDB Community Server or a MongoDB Atlas connection

## 1. Start the backend

```bash
cd server
cp .env.example .env
# Edit .env and set MONGO_URI and a long random JWT_SECRET
npm install
npm run seed       # optional: inserts demo users and six sample posts
npm run dev
```

API runs at `http://localhost:5000`.

## 2. Start the frontend (new terminal)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

If your API is hosted somewhere else, create `client/.env` with:

```env
VITE_API_URL=https://your-api.example.com/api
```

## Demo accounts

All seeded accounts use password `Password123!`.

- Admin: `admin@inkwell.dev`
- User: `ava@example.com`
- User: `rohan@example.com`
- User: `meera@example.com`

## Main routes

- `/` Home
- `/posts` All published posts
- `/posts/:id` Post details, likes and comments
- `/login`, `/signup` Authentication
- `/create`, `/edit/:id` Create/edit own posts (login required)
- `/dashboard` My posts and personal stats (login required)
- `/profile` Edit profile (login required)
- `/admin` Admin users/comments/stats (admin only)
- `/about`, `/contact`

## API overview

- `POST /api/auth/signup`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/posts`, `GET /api/posts/:id`, `POST /api/posts`, `PUT /api/posts/:id`, `DELETE /api/posts/:id`
- `GET /api/posts/mine`, `POST /api/posts/:id/like`, `POST /api/posts/:id/comments`
- `PUT /api/users/profile`
- `GET /api/admin/stats`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/role`, `DELETE /api/admin/users/:id`, `GET /api/admin/comments`

## Important notes before production

- Seeded demo credentials are public examples. Remove demo accounts and change secrets before deployment.
- The contact form is currently a frontend demo and does not send email or persist messages.
- Cover images and avatars use URL fields. Add an upload provider (for example Cloudinary or S3) before accepting user-uploaded files.
- Add rate limiting, email verification/password reset, CSRF strategy if using cookies, stricter validation, pagination, audit logs, and production CORS/HTTPS settings before public deployment.
