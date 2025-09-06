const mongoose = require("mongoose");

const ExamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  fullName: { type: String, required: true },
  conductingBody: { type: String, required: true },
  examFrequency: { type: String, required: true },
  examMode: {
    type: String,
    required: true,
  },
  officialWebsite: { type: String, required: true },
});

module.exports = mongoose.model("Exam", ExamSchema);
