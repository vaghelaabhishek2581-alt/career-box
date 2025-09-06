// models/Course.ts
const mongoose = require("mongoose");
const CourseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    program: {
      type: String,
      required: true,
    },
    level: {
      type: String,
      enum: [
        "Undergraduate",
        "Postgraduate",
        "Diploma",
        "Certificate",
        "Doctorate",
      ],
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", CourseSchema);
