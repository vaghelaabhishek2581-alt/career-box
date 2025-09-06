const mongoose = require("mongoose");

const OrganizationCourseSchema = new mongoose.Schema(
  {
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    specializations: {
      type: [String],
      default: [],
    },
    applicableStreams: {
      type: [String],
      default: [],
    },
    duration: {
      type: Number,
      required: true,
    },
    feesAmount: {
      type: Number,
      default: 0,
    },
    feesDuration: {
      type: String,
      trim: true,
    },
    highestPackageAmount: {
      type: String,
      default: 0,
    },

    totalSeats: {
      type: Number,
      default: 0,
    },
    managementQuota: {
      type: Number,
      default: 0,
    },
    studyMode: {
      type: String,
      required: true,
      enum: ["Online", "Offline", "Distance"],
    },
    examsAccepted: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Exam",
          required: true,
        },
      ],
      default: [],
    },
    eligibilityRequirements: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    bufferCommands: false,
  }
);

module.exports = mongoose.model("OrganizationCourse", OrganizationCourseSchema);
