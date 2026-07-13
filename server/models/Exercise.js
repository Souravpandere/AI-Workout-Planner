const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String }, // e.g. Strength, Cardio, Mobility
    equipment: { type: String }, // e.g. Barbell, Bodyweight, Dumbbell
    muscleGroup: { type: String }, // e.g. Quads, Lats
    description: { type: String },
    video: { type: String },
    difficulty: { type: String, enum: ["beginner", "intermediate", "advanced"], default: "beginner" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exercise", exerciseSchema);
