const mongoose = require("mongoose");
const { nanoid } = require("nanoid");

const memberSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const groupSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    // Shareable invite code - friends enter this to join the group
    inviteCode: {
      type: String,
      unique: true,
      default: () => nanoid(6).toUpperCase(),
      index: true,
    },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [memberSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Group", groupSchema);
