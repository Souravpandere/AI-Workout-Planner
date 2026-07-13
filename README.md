# AI Workout Planner

A full-stack MERN application that generates personalized weekly workout plans using the
**Google Gemini API**, tracks your progress, and lets you compare your workouts and streaks
with friends through shareable group invite codes.

---

## ✨ Features

### Authentication
- Signup / Login with JWT
- Forgot password / reset password flow
- Change password, delete account

### AI Workout Planner
- Enter age, gender, height, weight, goal, experience, equipment, injuries, etc.
- Google Gemini generates a structured JSON plan: weekly schedule, warm-up, exercises
  (sets/reps/rest), cardio, stretching, nutrition tips, and recovery advice
- Regenerate, duplicate, search, and delete saved plans
- Mark a workout as complete to log calories burned and build your streak

### Dashboard
- Welcome card, today's workout, current goal, weekly streak, calories burned
- Recent AI plans list, quick actions

### Progress Tracker
- Log weight, body fat %, calories burned
- Line chart (weight trend), bar chart (calories), pie chart (goal completion)
- BMI auto-calculated from height/weight

### 👥 Compare With Friends (Groups)
- Create a group — get a unique shareable **invite code**
- Friends enter the code to join your group
- Live leaderboard per group: streak, workouts completed, total calories burned,
  ranked highest to lowest
- Leave a group at any time

### Profile & Settings
- Edit profile (weight, goal, experience, etc.)
- Theme, units, notifications, language preferences
- Personal "friend code" for identification

---

## 🧱 Tech Stack

**Frontend:** React 19, Vite, React Router, Tailwind CSS, Framer Motion, React Hook Form,
Zod, Axios, Recharts, Lucide Icons, React Hot Toast

**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcrypt, dotenv, CORS,
Helmet, Morgan, Express Validator

**AI:** Google Gemini API (`gemini-1.5-flash`)

---

## 📁 Project Structure

```
AI-Workout-Planner/
├── client/     → React + Vite frontend
├── server/     → Express + MongoDB backend
└── README.md
```

See `client/README.md` and `server/README.md` for setup details specific to each half.

---

## 🚀 Quick Start

### 1. Backend

```bash
cd server
cp .env.example .env     # fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY
npm install
npm run dev               # http://localhost:5000
```

### 2. Frontend

```bash
cd client
cp .env.example .env      # set VITE_API_URL if different from default
npm install
npm run dev                # http://localhost:5173
```

Open `http://localhost:5173` in your browser.

---

## 🔑 Getting a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in and click **Create API Key**
3. Copy the key into `server/.env` as `GEMINI_API_KEY`

Gemini's free tier is generous enough for development and personal use.

---

## ☁️ Deployment

| Layer     | Recommended host |
|-----------|-------------------|
| Frontend  | Vercel |
| Backend   | Render |
| Database  | MongoDB Atlas |

### Backend on Render
1. New Web Service → connect your repo, root directory `server`
2. Build command: `npm install`
3. Start command: `npm start`
4. Add environment variables from `.env.example` (use your real Mongo URI, JWT secret,
   Gemini key, and set `CLIENT_URL` to your deployed Vercel URL)

### Frontend on Vercel
1. New Project → root directory `client`
2. Framework preset: Vite
3. Environment variable: `VITE_API_URL=https://your-render-service.onrender.com/api`
4. Deploy

### MongoDB Atlas
1. Create a free cluster
2. Add a database user + password
3. Network Access → allow access from anywhere (`0.0.0.0/0`) for Render, or Render's
   specific IPs if you want it tighter
4. Copy the connection string into `MONGO_URI`

---

## 🔌 API Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
POST   /api/auth/forgot-password
POST   /api/auth/reset-password

GET    /api/profile
PUT    /api/profile
PUT    /api/profile/password
PUT    /api/profile/settings
DELETE /api/profile

POST   /api/planner/generate
POST   /api/planner/regenerate/:id
POST   /api/planner/chat

GET    /api/workouts
GET    /api/workouts/:id
DELETE /api/workouts/:id
POST   /api/workouts/:id/duplicate
PATCH  /api/workouts/:id/complete

POST   /api/progress
GET    /api/progress

POST   /api/groups
POST   /api/groups/join
GET    /api/groups
GET    /api/groups/:id/leaderboard
DELETE /api/groups/:id/leave
```

---

## 🗃️ Database Collections

- **users** — profile, credentials, streak, friendCode, settings
- **workouts** — AI-generated plans (blocks, exercises, nutrition, recovery)
- **progress** — weight/BMI/calorie log entries over time
- **groups** — name, inviteCode, owner, members (for friend comparison)
- **exercises** — reference exercise library (seedable via `npm run seed:exercises`)

---

## 📝 Notes

- The color palette (deep navy background, cyan/lilac accents) mirrors the provided design mockup.
- `forgot-password` currently returns the reset token directly in the API response
  since no email provider is configured — wire up SendGrid/Resend/etc. before production use.
- Google OAuth login is stubbed out in the UI copy but not wired up; add
  `passport-google-oauth20` or Firebase Auth if you want real Google sign-in.
