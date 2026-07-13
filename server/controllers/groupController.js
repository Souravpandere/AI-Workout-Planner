const Group = require("../models/Group");
const User = require("../models/User");
const Workout = require("../models/Workout");
const Progress = require("../models/Progress");

// @route POST /api/groups  - create a new group, generates an invite code
const createGroup = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    const group = await Group.create({
      name,
      description,
      owner: req.user._id,
      members: [{ user: req.user._id }],
    });

    await User.findByIdAndUpdate(req.user._id, { $addToSet: { groups: group._id } });

    res.status(201).json({ success: true, group });
  } catch (err) {
    next(err);
  }
};

// @route POST /api/groups/join - join a group using an invite code
const joinGroup = async (req, res, next) => {
  try {
    const { inviteCode } = req.body;
    if (!inviteCode) {
      return res.status(400).json({ success: false, message: "Invite code is required" });
    }

    const group = await Group.findOne({ inviteCode: inviteCode.toUpperCase().trim() });
    if (!group) {
      return res.status(404).json({ success: false, message: "Invalid invite code" });
    }

    const alreadyMember = group.members.some((m) => m.user.toString() === req.user._id.toString());
    if (alreadyMember) {
      return res.status(400).json({ success: false, message: "You're already in this group" });
    }

    group.members.push({ user: req.user._id });
    await group.save();

    await User.findByIdAndUpdate(req.user._id, { $addToSet: { groups: group._id } });

    res.json({ success: true, group });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/groups - list groups the current user belongs to
const getMyGroups = async (req, res, next) => {
  try {
    const groups = await Group.find({ "members.user": req.user._id })
      .populate("members.user", "name avatar")
      .populate("owner", "name");

    res.json({ success: true, groups });
  } catch (err) {
    next(err);
  }
};

// @route GET /api/groups/:id/leaderboard - compare workouts & progress across group members
const getGroupLeaderboard = async (req, res, next) => {
  try {
    const group = await Group.findById(req.params.id).populate("members.user", "name avatar goal");
    if (!group) return res.status(404).json({ success: false, message: "Group not found" });

    const isMember = group.members.some((m) => m.user._id.toString() === req.user._id.toString());
    if (!isMember) {
      return res.status(403).json({ success: false, message: "You are not a member of this group" });
    }

    const memberIds = group.members.map((m) => m.user._id);

    // Aggregate stats per member: total workouts, total calories, current streak
    const leaderboard = await Promise.all(
      memberIds.map(async (userId) => {
        const user = await User.findById(userId).select("name avatar streak weight goal");
        const workoutCount = await Workout.countDocuments({ userId, completed: true });
        const progressEntries = await Progress.find({ userId });
        const totalCalories = progressEntries.reduce((sum, p) => sum + (p.caloriesBurned || 0), 0);

        return {
          userId,
          name: user?.name,
          avatar: user?.avatar,
          goal: user?.goal,
          streak: user?.streak || 0,
          workoutsCompleted: workoutCount,
          totalCaloriesBurned: totalCalories,
        };
      })
    );

    // Sort by total calories burned desc for the leaderboard ranking
    leaderboard.sort((a, b) => b.totalCaloriesBurned - a.totalCaloriesBurned);

    res.json({
      success: true,
      group: { _id: group._id, name: group.name, inviteCode: group.inviteCode },
      leaderboard,
    });
  } catch (err) {
    next(err);
  }
};

// @route DELETE /api/groups/:id/leave - leave a group
const leaveGroup = async (req, res, next) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ success: false, message: "Group not found" });

    group.members = group.members.filter((m) => m.user.toString() !== req.user._id.toString());
    await group.save();

    await User.findByIdAndUpdate(req.user._id, { $pull: { groups: group._id } });

    res.json({ success: true, message: "Left group" });
  } catch (err) {
    next(err);
  }
};

module.exports = { createGroup, joinGroup, getMyGroups, getGroupLeaderboard, leaveGroup };
