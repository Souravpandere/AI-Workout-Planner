import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Plus, Scale, Flame, Activity, Target } from "lucide-react";
import { getProgress, addProgress } from "../services/progressService.js";
import StatCard from "../components/ui/StatCard.jsx";
import Spinner from "../components/ui/Spinner.jsx";

const COLORS = ["#22D3EE", "#7C9CFF", "#B8C2FF"];

export default function Progress() {
  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ weight: "", bodyFat: "", caloriesBurned: "" });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getProgress()
      .then((res) => {
        setEntries(res.entries);
        setSummary(res.summary);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await addProgress({
        weight: form.weight ? Number(form.weight) : undefined,
        bodyFat: form.bodyFat ? Number(form.bodyFat) : undefined,
        caloriesBurned: form.caloriesBurned ? Number(form.caloriesBurned) : 0,
      });
      toast.success("Progress logged");
      setForm({ weight: "", bodyFat: "", caloriesBurned: "" });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to log progress");
    } finally {
      setSaving(false);
    }
  };

  const chartData = entries.map((e) => ({
    date: new Date(e.date).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    weight: e.weight,
    calories: e.caloriesBurned,
  }));

  const goalCompletionData = summary
    ? [
        { name: "Completed", value: summary.workoutsCompleted || 0 },
        { name: "Remaining", value: Math.max(20 - (summary.workoutsCompleted || 0), 1) },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-text-primary">Progress Tracker</h1>
        <p className="text-text-secondary text-sm mt-1">Log your stats and visualize your journey.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Scale} label="Current BMI" value={summary?.bmi ?? "—"} />
        <StatCard icon={Flame} label="Total Calories" value={summary?.totalCalories || 0} unit="kcal" />
        <StatCard icon={Activity} label="Workouts Done" value={summary?.workoutsCompleted || 0} />
        <StatCard icon={Target} label="Streak" value={summary?.currentStreak || 0} unit="days" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <form onSubmit={onSubmit} className="card p-6 space-y-4 h-fit">
          <h2 className="section-title">
            <Plus size={14} /> Log New Entry
          </h2>
          <div>
            <label className="label">Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              value={form.weight}
              onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))}
              className="input"
              placeholder="e.g. 72.5"
            />
          </div>
          <div>
            <label className="label">Body Fat % (optional)</label>
            <input
              type="number"
              step="0.1"
              value={form.bodyFat}
              onChange={(e) => setForm((f) => ({ ...f, bodyFat: e.target.value }))}
              className="input"
              placeholder="e.g. 18"
            />
          </div>
          <div>
            <label className="label">Calories Burned</label>
            <input
              type="number"
              value={form.caloriesBurned}
              onChange={(e) => setForm((f) => ({ ...f, caloriesBurned: e.target.value }))}
              className="input"
              placeholder="e.g. 420"
            />
          </div>
          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? <Spinner size={18} /> : "Save Entry"}
          </button>
        </form>

        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="section-title mb-4">Weight Trend</h2>
            {loading ? (
              <div className="h-56 flex items-center justify-center"><Spinner /></div>
            ) : chartData.length === 0 ? (
              <p className="text-sm text-text-secondary py-10 text-center">Log an entry to see your trend.</p>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData}>
                  <CartesianGrid stroke="#1E2536" strokeDasharray="3 3" />
                  <XAxis dataKey="date" stroke="#6B7590" fontSize={12} />
                  <YAxis stroke="#6B7590" fontSize={12} domain={["auto", "auto"]} />
                  <Tooltip contentStyle={{ background: "#111623", border: "1px solid #1E2536", borderRadius: 12 }} />
                  <Line type="monotone" dataKey="weight" stroke="#22D3EE" strokeWidth={2.5} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="card p-6">
              <h2 className="section-title mb-4">Calories Burned</h2>
              {chartData.length === 0 ? (
                <p className="text-sm text-text-secondary py-10 text-center">No data yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={chartData}>
                    <CartesianGrid stroke="#1E2536" strokeDasharray="3 3" />
                    <XAxis dataKey="date" stroke="#6B7590" fontSize={11} />
                    <YAxis stroke="#6B7590" fontSize={11} />
                    <Tooltip contentStyle={{ background: "#111623", border: "1px solid #1E2536", borderRadius: 12 }} />
                    <Bar dataKey="calories" fill="#7C9CFF" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="card p-6">
              <h2 className="section-title mb-4">Goal Completion</h2>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={goalCompletionData} dataKey="value" innerRadius={45} outerRadius={70} paddingAngle={3}>
                    {goalCompletionData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "#111623", border: "1px solid #1E2536", borderRadius: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
