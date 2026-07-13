const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const { nanoid } = require("nanoid");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    avatar: { type: String, default: "" },

    age: { type: Number },
    gender: { type: String, enum: ["male", "female", "other", ""], default: "" },
    height: { type: Number }, // cm
    weight: { type: Number }, // kg
    goal: {
      type: String,
      enum: ["muscle_gain", "fat_loss", "endurance", "strength", "general_fitness", ""],
      default: "",
    },
    experience: { type: String, enum: ["beginner", "intermediate", "advanced", ""], default: "" },

    // Friend / Group comparison feature
    friendCode: { type: String, unique: true, default: () => nanoid(8).toUpperCase() },
    groups: [{ type: mongoose.Schema.Types.ObjectId, ref: "Group" }],

    streak: { type: Number, default: 0 },
    lastWorkoutDate: { type: Date },

    settings: {
      theme: { type: String, enum: ["dark", "light"], default: "dark" },
      units: { type: String, enum: ["metric", "imperial"], default: "metric" },
      notifications: { type: Boolean, default: true },
      language: { type: String, default: "en" },
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeObject = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model("User", userSchema);
