const examHelper = require("../../helpers/exam.helper");

const createExam = async (examData) => {
  try {
    const exam = await examHelper.createExam(examData);
    return exam;
  } catch (error) {
    console.error("Error creating exam:", error.message);
    throw new Error("Failed to create exam");
  }
};

const getAllExams = async () => {
  try {
    const exams = await examHelper.getAllExams();
    return exams;
  } catch (error) {
    console.error("Error fetching exams:", error.message);
    throw new Error("Failed to fetch exams");
  }
};

const getExamById = async (id) => {
  try {
    const exam = await examHelper.getExamById(id);
    if (!exam) {
      throw new Error("Exam not found");
    }
    return exam;
  } catch (error) {
    console.error("Error fetching exam by ID:", error.message);
    throw new Error("Failed to fetch exam by ID");
  }
};

const updateExam = async (id, examData) => {
  try {
    const updatedExam = await examHelper.updateExam(id, examData);
    if (!updatedExam) {
      throw new Error("Exam not found");
    }
    return updatedExam;
  } catch (error) {
    console.error("Error updating exam:", error.message);
    throw new Error("Failed to update exam");
  }
};

const deleteExam = async (id) => {
  try {
    const deletedExam = await examHelper.deleteExam(id);
    if (!deletedExam) {
      throw new Error("Exam not found");
    }
    return deletedExam;
  } catch (error) {
    console.error("Error deleting exam:", error.message);
    throw new Error("Failed to delete exam");
  }
};

module.exports = {
  createExam,
  getAllExams,
  getExamById,
  updateExam,
  deleteExam,
};
