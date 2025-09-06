const mongoose = require("mongoose");

const generalInquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    },
    phone: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "resolved", "rejected"],
      default: "pending",
    },
    fieldOfInterest: {
      type: String,
      enum: ["Data Science", "Software Development", "Marketing", "Finance"], // Add more fields
    },
    termsAccepted: {
      type: Boolean,
      required: true,
      default: false,
    },
  },
  { timestamps: true }
);

const generalInquiry = mongoose.model(
  "generalInquiry",
  generalInquirySchema
);

module.exports = generalInquiry;