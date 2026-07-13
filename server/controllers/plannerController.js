const Workout = require("../models/Workout");
const { generateWorkoutPlan, chatWithCoach } = require("../services/aiService");

// @route POST /api/planner/generate
const generatePlan = async (req, res, next) => {
  try {
    const {
      age,
      gender,
      height,
      weight,
      goal,
      experience,
      workoutLocation,
      equipment,
      daysPerWeek,
      workoutDuration,
      injuries,
      targetMuscleGroups,
    } = req.body;

    const aiPlan = await generateWorkoutPlan({
      age,
      gender,
      height,
      weight,
      goal,
      experience,
      location: workoutLocation,
      equipment,
      daysPerWeek,
      duration: workoutDuration,
      injuries,
      targetMuscleGroups,
    });

    const workout = await Workout.create({
      userId: req.user._id,
      title: aiPlan.title,
      subtitle: aiPlan.subtitle,
      goal: aiPlan.goal || goal,
      duration: aiPlan.duration,
      intensity: aiPlan.intensity || "Medium",
      estCaloriesBurned: aiPlan.estCaloriesBurned || 0,
      days: aiPlan.days || daysPerWeek,
      blocks: aiPlan.blocks || [],
      cardio: aiPlan.cardio || "",
      stretching: aiPlan.stretching || "",
      nutritionTips: aiPlan.nutritionTips || [],
      recoveryAdvice: aiPlan.recoveryAdvice || [],
      aiResponse: aiPlan,
      inputParams: req.body,
    });

    res.status(201).json({ success: true, workout });
  } catch (err) {
    console.error("AI generation error:", err.message);
    res.status(502).json({
      success: false,
      message: "Failed to generate workout plan from AI service. Please try again.",
    });
  }
};

// @route POST /api/planner/regenerate/:id
const regeneratePlan = async (req, res, next) => {
  try {
    const existing = await Workout.findOne({ _id: req.params.id, userId: req.user._id });
    if (!existing) {
      return res.status(404).json({ success: false, message: "Workout not found" });
    }

    const aiPlan = await generateWorkoutPlan(existing.inputParams || {});

    existing.title = aiPlan.title;
    existing.subtitle = aiPlan.subtitle;
    existing.duration = aiPlan.duration;
    existing.intensity = aiPlan.intensity || "Medium";
    existing.estCaloriesBurned = aiPlan.estCaloriesBurned || 0;
    existing.blocks = aiPlan.blocks || [];
    existing.cardio = aiPlan.cardio || "";
    existing.stretching = aiPlan.stretching || "";
    existing.nutritionTips = aiPlan.nutritionTips || [];
    existing.recoveryAdvice = aiPlan.recoveryAdvice || [];
    existing.aiResponse = aiPlan;

    await existing.save();
    res.json({ success: true, workout: existing });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/planner/chat
const chatCoach = async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, message: "Message is required" });
    }

    const reply = await chatWithCoach(message, {
      goal: req.user.goal,
      experience: req.user.experience,
      weight: req.user.weight,
    });

    res.json({ success: true, reply });
  } catch (err) {
    console.error("AI chat error:", err.message);
    res.status(502).json({ success: false, message: "AI coach is unavailable right now." });
  }
};

module.exports = { generatePlan, regeneratePlan, chatCoach };
