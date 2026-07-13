const express = require("express");
const { protect } = require("../middleware/auth");
const { generatePlan, regeneratePlan, chatCoach } = require("../controllers/plannerController");

const router = express.Router();

router.use(protect);

router.post("/generate", generatePlan);
router.post("/regenerate/:id", regeneratePlan);
router.post("/chat", chatCoach);

module.exports = router;
