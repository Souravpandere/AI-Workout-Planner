# AI Workout Planner — Server

Express + MongoDB backend for the AI Workout Planner app.

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

Server runs at `http://localhost:5000` by default. Health check: `GET /api/health`.

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Port to run the server on (default 5000) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Long random string used to sign auth tokens |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |
|`GROQ_API_KEY` | Groq API key ([get one here](https://console.groq.com/keys)) |
| `CLIENT_URL` | Deployed frontend origin(s), comma-separated for multiple |

## Seed the exercise library (optional)

```bash
npm run seed:exercises
```

## Deployment (Render)

- Root directory: `server`
- Build command: `npm install`
- Start command: `npm start`
- Add all variables from `.env.example` in the Render dashboard
