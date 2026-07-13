import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Sparkles, ArrowRight } from "lucide-react";
import { generateWorkoutPlan } from "../services/workoutService.js";
import { useAuth } from "../context/AuthContext.jsx";
import Spinner from "../components/ui/Spinner.jsx";

const initialForm = {
  age: "",
  gender: "male",
  height: "",
  weight: "",
  goal: "muscle_gain",
  experience: "beginner",
  workoutLocation: "gym",
  equipment: "full_gym",
  daysPerWeek: 4,
  workoutDuration: 45,
  injuries: "",
  targetMuscleGroups: "",
};

const goals = [
  { value: "muscle_gain", label: "Muscle Gain" },
  { value: "fat_loss", label: "Fat Loss" },
  { value: "endurance", label: "Endurance" },
  { value: "strength", label: "Strength" },
  { value: "general_fitness", label: "General Fitness" },
];

const experiences = ["beginner", "intermediate", "advanced"];
const locations = [
  { value: "gym", label: "Gym" },
  { value: "home", label: "Home" },
  { value: "outdoor", label: "Outdoor" },
];
const equipmentOptions = [
  { value: "full_gym", label: "Full Gym" },
  { value: "dumbbells_only", label: "Dumbbells Only" },
  { value: "bodyweight", label: "Bodyweight Only" },
  { value: "resistance_bands", label: "Resistance Bands" },
];

export default function Planner() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ...initialForm,
    age: user?.age || "",
    gender: user?.gender || "male",
    height: user?.height || "",
    weight: user?.weight || "",
    goal: user?.goal || "muscle_gain",
    experience: user?.experience || "beginner",
  });
  const [loading, setLoading] = useState(false);

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await generateWorkoutPlan(form);
      toast.success("Your AI workout plan is ready!");
      navigate(`/workouts/${res.workout._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to generate plan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <div className="badge mb-3">
          <Sparkles size={12} /> AI Workout Planner
        </div>
        <h1 className="text-2xl font-extrabold text-text-primary">Build your plan</h1>
        <p className="text-text-secondary text-sm mt-1">
          Tell Gemini a bit about yourself and it will generate a structured weekly plan.
        </p>
      </div>

      <form onSubmit={onSubmit} className="card p-6 sm:p-8 space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Age">
            <input
              type="number"
              required
              min={13}
              max={90}
              value={form.age}
              onChange={(e) => update("age", e.target.value)}
              className="input"
              placeholder="e.g. 24"
            />
          </Field>
          <Field label="Gender">
            <select value={form.gender} onChange={(e) => update("gender", e.target.value)} className="input">
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </Field>
          <Field label="Height (cm)">
            <input
              type="number"
              required
              value={form.height}
              onChange={(e) => update("height", e.target.value)}
              className="input"
              placeholder="e.g. 175"
            />
          </Field>
          <Field label="Weight (kg)">
            <input
              type="number"
              required
              value={form.weight}
              onChange={(e) => update("weight", e.target.value)}
              className="input"
              placeholder="e.g. 70"
            />
          </Field>
        </div>

        <Field label="Fitness Goal">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {goals.map((g) => (
              <button
                type="button"
                key={g.value}
                onClick={() => update("goal", g.value)}
                className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                  form.goal === g.value
                    ? "bg-accent-cyan/10 border-accent-cyan/50 text-accent-cyan"
                    : "bg-bg-surface border-border text-text-secondary hover:border-accent-cyan/30"
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Experience Level">
            <div className="flex gap-2">
              {experiences.map((exp) => (
                <button
                  type="button"
                  key={exp}
                  onClick={() => update("experience", exp)}
                  className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold border capitalize transition-colors ${
                    form.experience === exp
                      ? "bg-accent-cyan/10 border-accent-cyan/50 text-accent-cyan"
                      : "bg-bg-surface border-border text-text-secondary hover:border-accent-cyan/30"
                  }`}
                >
                  {exp}
                </button>
              ))}
            </div>
          </Field>
          <Field label="Workout Location">
            <select
              value={form.workoutLocation}
              onChange={(e) => update("workoutLocation", e.target.value)}
              className="input"
            >
              {locations.map((l) => (
                <option key={l.value} value={l.value}>{l.label}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Equipment Available">
            <select value={form.equipment} onChange={(e) => update("equipment", e.target.value)} className="input">
              {equipmentOptions.map((eq) => (
                <option key={eq.value} value={eq.value}>{eq.label}</option>
              ))}
            </select>
          </Field>
          <Field label={`Days Per Week: ${form.daysPerWeek}`}>
            <input
              type="range"
              min={2}
              max={6}
              value={form.daysPerWeek}
              onChange={(e) => update("daysPerWeek", Number(e.target.value))}
              className="w-full accent-accent-cyan mt-3"
            />
          </Field>
        </div>

        <Field label={`Session Duration: ${form.workoutDuration} min`}>
          <input
            type="range"
            min={20}
            max={90}
            step={5}
            value={form.workoutDuration}
            onChange={(e) => update("workoutDuration", Number(e.target.value))}
            className="w-full accent-accent-cyan"
          />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Injuries / Limitations (optional)">
            <input
              value={form.injuries}
              onChange={(e) => update("injuries", e.target.value)}
              className="input"
              placeholder="e.g. lower back pain"
            />
          </Field>
          <Field label="Target Muscle Groups (optional)">
            <input
              value={form.targetMuscleGroups}
              onChange={(e) => update("targetMuscleGroups", e.target.value)}
              className="input"
              placeholder="e.g. chest, back, legs"
            />
          </Field>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? (
            <>
              <Spinner size={18} /> Generating your plan...
            </>
          ) : (
            <>
              <Sparkles size={16} /> Generate Workout Plan <ArrowRight size={16} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
    </div>
  );
}
