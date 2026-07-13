const express = require("express");
const { protect } = require("../middleware/auth");
const {
  getWorkouts,
  getWorkoutById,
  deleteWorkout,
  duplicateWorkout,
  completeWorkout,
} = require("../controllers/workoutController");

const router = express.Router();

router.use(protect);

router.get("/", getWorkouts);
router.get("/:id", getWorkoutById);
router.delete("/:id", deleteWorkout);
router.post("/:id/duplicate", duplicateWorkout);
router.patch("/:id/complete", completeWorkout);

module.exports = router;
