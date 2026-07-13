const express = require("express");
const { protect } = require("../middleware/auth");
const { addProgress, getProgress } = require("../controllers/progressController");

const router = express.Router();

router.use(protect);

router.post("/", addProgress);
router.get("/", getProgress);

module.exports = router;
