import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  RefreshCw,
  Bookmark,
  Activity,
  Droplet,
  Utensils,
  Play,
  Dumbbell,
  PersonStanding,
  Timer,
} from "lucide-react";
import { getWorkoutById, regenerateWorkoutPlan, completeWorkout } from "../services/workoutService.js";
import Spinner from "../components/ui/Spinner.jsx";

export default function WorkoutResult() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [completing, setCompleting] = useState(false);

  const load = () => {
    setLoading(true);
    getWorkoutById(id)
      .then((res) => setWorkout(res.workout))
      .catch(() => toast.error("Workout not found"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleRegenerate = async () => {
    setRegenerating(true);
    try {
      const res = await regenerateWorkoutPlan(id);
      setWorkout(res.workout);
      toast.success("Plan regenerated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Regeneration failed");
    } finally {
      setRegenerating(false);
    }
  };

  const handleComplete = async () => {
    setCompleting(true);
    try {
      const res = await completeWorkout(id);
      setWorkout(res.workout);
      toast.success(`Workout complete! 🔥 ${res.streak} day streak`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to mark complete");
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Spinner size={28} />
      </div>
    );
  }

  if (!workout) return null;

  const caloriesPct = Math.min(((workout.estCaloriesBurned || 0) / 600) * 100, 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
        <div>
          <div className="badge mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" /> Plan Generated
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary">{workout.title}</h1>
          <p className="text-text-secondary mt-2 max-w-xl">{workout.subtitle}</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button onClick={handleRegenerate} disabled={regenerating} className="btn-secondary">
            {regenerating ? <Spinner size={16} /> : <RefreshCw size={16} />} Regenerate
          </button>
          <button onClick={() => toast.success("Plan saved")} className="btn-secondary">
            <Bookmark size={16} /> Save Plan
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Blocks */}
        <div className="lg:col-span-2 space-y-5">
          {workout.blocks?.map((block, i) => (
            <div key={i} className="card overflow-hidden" style={{ borderLeft: "3px solid #22D3EE" }}>
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <h2 className="font-bold text-text-primary flex items-center gap-2.5">
                  {i % 2 === 0 ? <Dumbbell size={18} className="text-accent-lilac" /> : <PersonStanding size={18} className="text-accent-cyan" />}
                  {block.title}
                </h2>
                <span className="badge">{block.durationMinutes} mins</span>
              </div>

              <div className="divide-y divide-border-subtle">
                {block.exercises?.map((ex, j) => (
                  <div key={j} className="flex items-center gap-4 px-6 py-5">
                    <div className="h-14 w-14 rounded-xl bg-bg-elevated border border-border flex items-center justify-center text-text-muted shrink-0">
                      <Dumbbell size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-text-primary">{ex.name}</p>
                      <p className="text-xs text-text-secondary mt-0.5">Target: {ex.target}</p>
                      {ex.notes && <p className="text-xs text-text-muted mt-0.5">{ex.notes}</p>}
                    </div>
                    <div className="flex items-center gap-6 text-right shrink-0">
                      <MetricCol label="Sets" value={ex.sets} />
                      <MetricCol label="Reps" value={ex.reps} />
                      <MetricCol label="Rest" value={ex.restSeconds} unit="s" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {(workout.cardio || workout.stretching) && (
            <div className="card p-6 grid sm:grid-cols-2 gap-6">
              {workout.cardio && (
                <div>
                  <h3 className="section-title mb-2">
                    <Activity size={14} /> Cardio
                  </h3>
                  <p className="text-sm text-text-secondary">{workout.cardio}</p>
                </div>
              )}
              {workout.stretching && (
                <div>
                  <h3 className="section-title mb-2">
                    <Timer size={14} /> Stretching
                  </h3>
                  <p className="text-sm text-text-secondary">{workout.stretching}</p>
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleComplete}
            disabled={completing || workout.completed}
            className="btn-primary w-full !py-4 text-base"
          >
            {completing ? (
              <Spinner size={18} />
            ) : workout.completed ? (
              "Workout Completed ✓"
            ) : (
              <>
                <Play size={18} /> Start Workout
              </>
            )}
          </button>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="card p-5">
            <h2 className="section-title mb-4">
              <Activity size={14} /> Workout Summary
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-xl bg-bg-surface border border-border p-3.5">
                <p className="text-xs text-text-secondary mb-1">Est. Duration</p>
                <p className="text-xl font-extrabold text-text-primary">
                  {workout.duration} <span className="text-sm font-semibold text-text-muted">min</span>
                </p>
              </div>
              <div className="rounded-xl bg-bg-surface border border-border p-3.5">
                <p className="text-xs text-text-secondary mb-1">Intensity</p>
                <p className="text-xl font-extrabold text-accent-cyan">{workout.intensity}</p>
              </div>
            </div>
            <div className="rounded-xl bg-bg-surface border border-border p-3.5">
              <p className="text-xs text-text-secondary mb-1">Est. Calories Burned</p>
              <p className="text-xl font-extrabold text-text-primary mb-2.5">
                {workout.estCaloriesBurned} <span className="text-sm font-semibold text-text-muted">kcal</span>
              </p>
              <div className="h-1.5 rounded-full bg-bg-elevated overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full"
                  style={{ width: `${caloriesPct}%` }}
                />
              </div>
            </div>
          </div>

          {(workout.nutritionTips?.length > 0 || workout.recoveryAdvice?.length > 0) && (
            <div className="card p-5">
              <h2 className="section-title mb-4 !text-accent-cyan">
                <Droplet size={14} /> AI Recovery Insights
              </h2>
              <div className="space-y-4">
                {workout.nutritionTips?.map((tip, i) => (
                  <div key={`n-${i}`} className="flex gap-3">
                    <Utensils size={16} className="text-accent-lilac shrink-0 mt-0.5" />
                    <p className="text-sm text-text-secondary leading-relaxed">{tip}</p>
                  </div>
                ))}
                {workout.recoveryAdvice?.map((tip, i) => (
                  <div key={`r-${i}`} className="flex gap-3">
                    <Droplet size={16} className="text-accent-cyan shrink-0 mt-0.5" />
                    <p className="text-sm text-text-secondary leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button onClick={() => navigate("/workouts")} className="btn-ghost w-full justify-center">
            View all workouts
          </button>
        </div>
      </div>
    </div>
  );
}

function MetricCol({ label, value, unit = "" }) {
  return (
    <div className="text-center">
      <p className="text-xs text-text-secondary mb-0.5">{label}</p>
      <p className="text-lg font-extrabold text-text-primary">
        {value}
        {unit}
      </p>
    </div>
  );
}
