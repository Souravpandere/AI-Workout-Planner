const mongoose = require("mongoose");

const exerciseEntrySchema = new mongoose.Schema(
  {
    name: String,
    target: String,
    sets: Number,
    reps: String,
    restSeconds: Number,
    notes: String,
  },
  { _id: false }
);

const blockSchema = new mongoose.Schema(
  {
    title: String,
    durationMinutes: Number,
    exercises: [exerciseEntrySchema],
  },
  { _id: false }
);

const workoutSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: "" },
    goal: { type: String },
    duration: { type: Number }, // total minutes
    intensity: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
    estCaloriesBurned: { type: Number, default: 0 },
    days: { type: Number },

    blocks: [blockSchema],
    cardio: { type: String, default: "" },
    stretching: { type: String, default: "" },
    nutritionTips: [String],
    recoveryAdvice: [String],

    aiResponse: { type: mongoose.Schema.Types.Mixed }, // raw AI JSON for reference
    inputParams: { type: mongoose.Schema.Types.Mixed },

    isFavorite: { type: Boolean, default: false },
    completed: { type: Boolean, default: false },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workout", workoutSchema);
