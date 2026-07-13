import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Search, Sparkles, Copy, Trash2, ChevronRight } from "lucide-react";
import { getWorkouts, deleteWorkout, duplicateWorkout } from "../services/workoutService.js";
import EmptyState from "../components/ui/EmptyState.jsx";
import Spinner from "../components/ui/Spinner.jsx";

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const load = (q = "") => {
    setLoading(true);
    getWorkouts(q)
      .then((res) => setWorkouts(res.workouts))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => load(search), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const handleDelete = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Delete this workout plan?")) return;
    try {
      await deleteWorkout(id);
      setWorkouts((w) => w.filter((x) => x._id !== id));
      toast.success("Workout deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const handleDuplicate = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await duplicateWorkout(id);
      setWorkouts((w) => [res.workout, ...w]);
      toast.success("Workout duplicated");
    } catch {
      toast.error("Failed to duplicate");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-text-primary">Workout History</h1>
          <p className="text-text-secondary text-sm mt-1">All your AI-generated plans in one place.</p>
        </div>
        <Link to="/planner" className="btn-primary !px-4 !py-2.5 text-sm shrink-0">
          <Sparkles size={16} /> New Plan
        </Link>
      </div>

      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search workout plans..."
          className="input pl-10"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Spinner size={24} />
        </div>
      ) : workouts.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No workouts found"
          description="Generate a new AI plan to see it appear here."
          action={
            <Link to="/planner" className="btn-primary !px-4 !py-2 text-sm">
              Create a plan
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {workouts.map((w) => (
            <Link key={w._id} to={`/workouts/${w._id}`} className="card card-hover p-5 flex items-center gap-4 block">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-bold text-text-primary truncate">{w.title}</p>
                  {w.completed && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan shrink-0">
                      DONE
                    </span>
                  )}
                </div>
                <p className="text-xs text-text-secondary mt-1">
                  {w.duration} min · {w.intensity} · {w.estCaloriesBurned} kcal ·{" "}
                  {new Date(w.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={(e) => handleDuplicate(w._id, e)}
                  className="h-9 w-9 rounded-lg bg-bg-elevated border border-border flex items-center justify-center text-text-secondary hover:text-accent-cyan hover:border-accent-cyan/40 transition-colors"
                  title="Duplicate"
                >
                  <Copy size={14} />
                </button>
                <button
                  onClick={(e) => handleDelete(w._id, e)}
                  className="h-9 w-9 rounded-lg bg-bg-elevated border border-border flex items-center justify-center text-text-secondary hover:text-red-400 hover:border-red-400/40 transition-colors"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
                <ChevronRight size={16} className="text-text-muted ml-1" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
