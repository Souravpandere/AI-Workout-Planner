const express = require("express");
const { protect } = require("../middleware/auth");
const {
  createGroup,
  joinGroup,
  getMyGroups,
  getGroupLeaderboard,
  leaveGroup,
} = require("../controllers/groupController");

const router = express.Router();

router.use(protect);

router.post("/", createGroup);
router.post("/join", joinGroup);
router.get("/", getMyGroups);
router.get("/:id/leaderboard", getGroupLeaderboard);
router.delete("/:id/leave", leaveGroup);

module.exports = router;
