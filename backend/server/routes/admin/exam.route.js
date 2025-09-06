const express = require("express");
const router = express.Router();
const examController = require("../../controllers/admin/exam.controller");

// Define routes for course management
router
  .route("/")
  .post(examController.createExam)
  .get(examController.getAllExams);

router
  .route("/:id")
  .get(examController.getExamById)
  .put(examController.updateExam)
  .delete(examController.deleteExam);

module.exports = router;
