const User = require("../models/User");

// @route GET /api/profile
const getProfile = async (req, res, next) => {
  try {
    res.json({ success: true, user: req.user.toSafeObject() });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/profile
const updateProfile = async (req, res, next) => {
  try {
    const allowedFields = [
      "name",
      "age",
      "gender",
      "height",
      "weight",
      "goal",
      "experience",
      "avatar",
    ];
    const updates = {};
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, user: user.toSafeObject() });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/profile/password
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");

    if (!(await user.comparePassword(currentPassword))) {
      return res.status(400).json({ success: false, message: "Current password is incorrect" });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: "Password updated successfully" });
  } catch (err) {
    next(err);
  }
};

// @route PUT /api/profile/settings
const updateSettings = async (req, res, next) => {
  try {
    const { theme, units, notifications, language } = req.body;
    const user = await User.findById(req.user._id);

    if (theme !== undefined) user.settings.theme = theme;
    if (units !== undefined) user.settings.units = units;
    if (notifications !== undefined) user.settings.notifications = notifications;
    if (language !== undefined) user.settings.language = language;

    await user.save();
    res.json({ success: true, settings: user.settings });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/profile
const deleteAccount = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.user._id);
    res.json({ success: true, message: "Account deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, updateProfile, changePassword, updateSettings, deleteAccount };
