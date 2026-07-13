const Workout = require("../models/Workout");
const Progress = require("../models/Progress");
const User = require("../models/User");

// @route GET /api/workouts
const getWorkouts = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = { userId: req.user._id };
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }
    const workouts = await Workout.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: workouts.length, workouts });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/workouts/:id
const getWorkoutById = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, userId: req.user._id });
    if (!workout) return res.status(404).json({ success: false, message: "Workout not found" });
    res.json({ success: true, workout });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/workouts/:id
const deleteWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!workout) return res.status(404).json({ success: false, message: "Workout not found" });
    res.json({ success: true, message: "Workout deleted" });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/workouts/:id/duplicate
const duplicateWorkout = async (req, res, next) => {
  try {
    const original = await Workout.findOne({ _id: req.params.id, userId: req.user._id }).lean();
    if (!original) return res.status(404).json({ success: false, message: "Workout not found" });

    delete original._id;
    delete original.createdAt;
    delete original.updatedAt;
    original.title = `${original.title} (Copy)`;
    original.completed = false;
    original.completedAt = undefined;

    const copy = await Workout.create(original);
    res.status(201).json({ success: true, workout: copy });
  } catch (err) {
    next(err);
  }
};

// @route PATCH /api/workouts/:id/complete - mark workout done, updates streak + calories
const completeWorkout = async (req, res, next) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, userId: req.user._id });
    if (!workout) return res.status(404).json({ success: false, message: "Workout not found" });

    workout.completed = true;
    workout.completedAt = new Date();
    await workout.save();

    await Progress.create({
      userId: req.user._id,
      caloriesBurned: workout.estCaloriesBurned || 0,
      workoutCompleted: true,
      date: new Date(),
    });

    // Streak logic: increment if last workout was yesterday or today, else reset to 1
    const user = await User.findById(req.user._id);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const last = user.lastWorkoutDate ? new Date(user.lastWorkoutDate) : null;
    if (last) last.setHours(0, 0, 0, 0);

    const oneDay = 24 * 60 * 60 * 1000;
    if (last && today - last === oneDay) {
      user.streak += 1;
    } else if (last && today - last === 0) {
      // already logged today, keep streak
    } else {
      user.streak = 1;
    }
    user.lastWorkoutDate = today;
    await user.save();

    res.json({ success: true, workout, streak: user.streak });
  } catch (err) {
    next(err);
  }
};

module.exports = { getWorkouts, getWorkoutById, deleteWorkout, duplicateWorkout, completeWorkout };
