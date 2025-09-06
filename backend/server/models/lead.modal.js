const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    message: {
      type: String,
      trim: true,
      default: "",
    },
    organizationCourseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "OrganizationCourse",
      required: true,
    },
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: false,
    },
    status: {
      type: String,
      enum: ["Pending", "Resolved", "Rejected"],
      default: "Pending",
    },
    source: {
      type: String,
      enum: ["website", "mobile_app", "campaign", "referral"],
      default: "website",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);
