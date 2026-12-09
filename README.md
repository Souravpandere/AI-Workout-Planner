# AI Workout Planner

A full-stack MERN application that generates personalized weekly workout plans using the **Groq API**, tracks your progress, and lets you compare your workouts and streaks with friends through shareable group invite codes.

---

## ✨ Features

### Authentication
- Signup / Login with JWT
- Forgot password / reset password flow
- Change password, delete account

### AI Workout Planner
- Enter age, gender, height, weight, goal, experience, equipment, injuries, etc.
- Groq generates a structured JSON plan: weekly schedule, warm-up, exercises (sets/reps/rest), cardio, stretching, nutrition tips, and recovery advice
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
- Live leaderboard per group: streak, workouts completed, total calories burned, ranked highest to lowest
- Leave a group at any time

### Profile & Settings
- Edit profile (weight, goal, experience, etc.)
- Theme, units, notifications, language preferences
- Personal "friend code" for identification

---

## 🧱 Tech Stack

**Frontend:** React 19, Vite, React Router, Tailwind CSS, Framer Motion, React Hook Form, Zod, Axios, Recharts, Lucide Icons, React Hot Toast

**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcrypt, dotenv, CORS, Helmet, Morgan, Express Validator

**AI:** Groq API (`openai/gpt-oss-20b`)

---

## 📁 Project Structure

```text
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
cp .env.example .env     # fill in MONGO_URI, JWT_SECRET, GROQ_API_KEY
npm install
npm run dev              # http://localhost