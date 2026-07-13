import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Flame, Target, TrendingUp, Zap, Sparkles, ArrowRight, Dumbbell } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { getWorkouts } from "../services/workoutService.js";
import { getProgress } from "../services/progressService.js";
import StatCard from "../components/ui/StatCard.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import Spinner from "../components/ui/Spinner.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getWorkouts(), getProgress()])
      .then(([w, p]) => {
        setWorkouts(w.workouts);
        setSummary(p.summary);
      })
      .finally(() => setLoading(false));
  }, []);

  const latestWorkout = workouts[0];
  const recentPlans = workouts.slice(0, 4);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Spinner size={28} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="card p-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 h-52 w-52 rounded-full bg-accent-cyan/10 blur-3xl" />
        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="badge mb-3">
              <Flame size={12} /> {summary?.currentStreak || 0} day streak
            </div>
            <h1 className="text-3xl font-extrabold text-text-primary mb-2">
              Welcome back, {user?.name?.split(" ")[0]} 👋
            </h1>
            <p className="text-text-secondary max-w-md">
              {latestWorkout
                ? `Your latest plan "${latestWorkout.title}" is ready to go.`
                : "Generate your first AI-powered workout plan to get started."}
            </p>
          </div>
          <Link to="/planner" className="btn-primary shrink-0">
            <Sparkles size={16} /> Generate Plan
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Target} label="Current Goal" value={formatGoal(user?.goal)} />
        <StatCard icon={Flame} label="Weekly Streak" value={summary?.currentStreak || 0} unit="days" />
        <StatCard icon={Zap} label="Calories Burned" value={summary?.totalCalories || 0} unit="kcal" />
        <StatCard icon={TrendingUp} label="BMI" value={summary?.bmi ?? "—"} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's workout / recent plans */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="section-title">
              <Dumbbell size={14} /> Recent AI Plans
            </h2>
            <Link to="/workouts" className="text-xs text-accent-cyan font-semibold hover:underline flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>

          {recentPlans.length === 0 ? (
            <EmptyState
              icon={Sparkles}
              title="No workout plans yet"
              description="Answer a few quick questions and let AI build your first personalized plan."
              action={
                <Link to="/planner" className="btn-primary !px-4 !py-2 text-sm">
                  Create a plan
                </Link>
              }
            />
          ) : (
            <div className="space-y-3">
              {recentPlans.map((w) => (
                <Link
                  key={w._id}
                  to={`/workouts/${w._id}`}
                  className="card card-hover p-5 flex items-center justify-between gap-4 block"
                >
                  <div>
                    <p className="font-bold text-text-primary">{w.title}</p>
                    <p className="text-xs text-text-secondary mt-1">
                      {w.duration} min · {w.intensity} intensity · {w.blocks?.length || 0} blocks
                    </p>
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      w.completed
                        ? "bg-accent-cyan/10 text-accent-cyan"
                        : "bg-bg-elevated text-text-secondary"
                    }`}
                  >
                    {w.completed ? "Completed" : "Pending"}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Workout summary sidebar */}
        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="section-title mb-4">
              <Target size={14} /> Goal Progress
            </h2>
            <p className="text-sm text-text-secondary mb-4">
              {summary?.workoutsCompleted || 0} workouts completed so far. Keep the streak alive!
            </p>
            <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full"
                style={{ width: `${Math.min((summary?.workoutsCompleted || 0) * 10, 100)}%` }}
              />
            </div>
          </div>

          <div className="card p-5">
            <h2 className="section-title mb-3">
              <Sparkles size={14} /> Quick Actions
            </h2>
            <div className="space-y-2">
              <Link to="/planner" className="btn-secondary w-full justify-start !py-2.5 text-sm">
                <Sparkles size={14} /> New AI Plan
              </Link>
              <Link to="/progress" className="btn-secondary w-full justify-start !py-2.5 text-sm">
                <TrendingUp size={14} /> Log Progress
              </Link>
              <Link to="/groups" className="btn-secondary w-full justify-start !py-2.5 text-sm">
                <Zap size={14} /> Compare with Friends
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatGoal(goal) {
  if (!goal) return "Not set";
  return goal
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}
