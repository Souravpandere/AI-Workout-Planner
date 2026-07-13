const express = require("express");
const { protect } = require("../middleware/auth");
const {
  getProfile,
  updateProfile,
  changePassword,
  updateSettings,
  deleteAccount,
} = require("../controllers/profileController");

const router = express.Router();

router.use(protect);

router.get("/", getProfile);
router.put("/", updateProfile);
router.put("/password", changePassword);
router.put("/settings", updateSettings);
router.delete("/", deleteAccount);

module.exports = router;
