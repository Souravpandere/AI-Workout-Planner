const Progress = require("../models/Progress");
const User = require("../models/User");

// @route POST /api/progress
const addProgress = async (req, res, next) => {
  try {
    const { weight, bodyFat, caloriesBurned, date } = req.body;

    const entry = await Progress.create({
      userId: req.user._id,
      weight,
      bodyFat,
      caloriesBurned,
      date: date || new Date(),
    });

    if (weight) {
      await User.findByIdAndUpdate(req.user._id, { weight });
    }

    res.status(201).json({ success: true, progress: entry });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/progress
const getProgress = async (req, res, next) => {
  try {
    const entries = await Progress.find({ userId: req.user._id }).sort({ date: 1 });

    // Simple BMI calc based on latest user height/weight
    const user = req.user;
    let bmi = null;
    if (user.height && user.weight) {
      const heightM = user.height / 100;
      bmi = +(user.weight / (heightM * heightM)).toFixed(1);
    }

    const totalCalories = entries.reduce((sum, e) => sum + (e.caloriesBurned || 0), 0);
    const workoutsCompleted = entries.filter((e) => e.workoutCompleted).length;

    res.json({
      success: true,
      entries,
      summary: {
        bmi,
        totalCalories,
        workoutsCompleted,
        currentStreak: user.streak,
      },
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { addProgress, getProgress };
