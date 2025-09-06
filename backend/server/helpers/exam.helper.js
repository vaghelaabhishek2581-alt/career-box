const { Exam } = require("../models");

const createExam = async ({
  name,
  fullName,
  conductingBody,
  examFrequency,
  examMode,
  officialWebsite,
}) => {
  try {
    const exam = await Exam.create({
      name,
      fullName,
      conductingBody,
      examFrequency,
      examMode,
      officialWebsite,
    });
    return exam;
  } catch (error) {
    throw new Error("Exam creation failed");
  }
};

const getAllExams = async () => {
  try {
    const exams = await Exam.find({});
    return exams;
  } catch (error) {
    throw new Error("Failed to fetch exams");
  }
};

const getExamById = async (id) => {
  try {
    const exam = await Exam.findByPk(id);
    return exam;
  } catch (error) {
    throw new Error("Failed to fetch exam by ID");
  }
};

const updateExam = async (id, examData) => {
  try {
    const exam = await Exam.findByPk(id);
    if (!exam) {
      throw new Error("Exam not found");
    }
    await exam.update(examData);
    return exam;
  } catch (error) {
    throw new Error("Failed to update exam");
  }
};

const deleteExam = async (id) => {
  try {
    const exam = await Exam.findByPk(id);
    if (!exam) {
      throw new Error("Exam not found");
    }
    await exam.destroy();
    return exam;
  } catch (error) {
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
