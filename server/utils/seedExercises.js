/**
 * Simple seed script for the exercise library.
 * Run with: npm run seed:exercises
 */
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Exercise = require("../models/Exercise");

const exercises = [
  { name: "Barbell Back Squat", category: "Strength", equipment: "Barbell", muscleGroup: "Quads, Glutes", difficulty: "intermediate", description: "Compound lower body lift targeting quads and glutes." },
  { name: "Romanian Deadlift", category: "Strength", equipment: "Barbell", muscleGroup: "Hamstrings", difficulty: "intermediate", description: "Hip-hinge movement targeting hamstrings and glutes." },
  { name: "Weighted Pull-ups", category: "Strength", equipment: "Pull-up Bar", muscleGroup: "Lats, Biceps", difficulty: "advanced", description: "Upper body pulling exercise for back width." },
  { name: "Push-ups", category: "Strength", equipment: "Bodyweight", muscleGroup: "Chest, Triceps", difficulty: "beginner", description: "Classic bodyweight push exercise." },
  { name: "Dumbbell Shoulder Press", category: "Strength", equipment: "Dumbbell", muscleGroup: "Shoulders", difficulty: "beginner", description: "Overhead press for shoulder development." },
  { name: "Plank", category: "Core", equipment: "Bodyweight", muscleGroup: "Core", difficulty: "beginner", description: "Isometric core stability exercise." },
  { name: "Kettlebell Swing", category: "Cardio", equipment: "Kettlebell", muscleGroup: "Full Body", difficulty: "intermediate", description: "Explosive hip-hinge conditioning movement." },
  { name: "Jump Rope", category: "Cardio", equipment: "Jump Rope", muscleGroup: "Full Body", difficulty: "beginner", description: "High intensity cardio conditioning." },
];

(async () => {
  await connectDB();
  await Exercise.deleteMany({});
  await Exercise.insertMany(exercises);
  console.log(`Seeded ${exercises.length} exercises.`);
  await mongoose.disconnect();
  process.exit(0);
})();
