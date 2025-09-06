const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      trim: true,
    },
    userName: {
      type: String,
      // unique: true,
      lowercase: true,
    },
    verifiedToken: {
      type: String,
      default: null,
    },
    email: {
      type: String,
      unique: true,
      lowercase: true,
      trim: true,
    },
    detailsId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "UserDetails",
      default: null,
    },
    tempPassword: {
      type: String,
      default: null,
    },
    password: {
      type: String,
      default: null,
    },
    phoneNumber: {
      type: String,
      required: [false, "Phone number is required"],
      unique: true,
      trim: true,
      sparse: true,
      match: [/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"],
    },
    otp: {
      type: Number,
      default: null,
    },
    active: {
      type: Boolean,
      default: true,
    },
    onboarded: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },
    role: {
      type: String,
      enum: ["admin", "student", "professional"],
      default: "student",
      required: [true, "Role is required"],
    },
    plan: {
      type: String,
      enum: ["free", "basic"],
      default: "free",
      required: [true, "plan is required"],
    }
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
