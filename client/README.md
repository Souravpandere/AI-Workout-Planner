# AI Workout Planner — Client

React + Vite + Tailwind frontend for the AI Workout Planner app.

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

App runs at `http://localhost:5173` by default.

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API, e.g. `http://localhost:5000/api` |

## Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel)

- Root directory: `client`
- Framework preset: Vite
- Environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
