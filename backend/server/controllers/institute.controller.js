const logger = require("../utils/logger");
const InstituteService = require("../services/Institute.service");
const model = require("../models");

const createInstituteProfile = async (req, res) => {
  try {
    const response = await InstituteService.postInquiry({
      ...req.body,
      userId: req.user.id,
    });
    res.status(200).json({
      success: true,
      message: response.message,
    });
  } catch (error) {
    logger.error(`Error creating institute profile: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to create institute profile",
      error: error.message,
    });
  }
};

const getUniversity = async (req, res) => {
  try {
    const universities = await model.Institute.find();
    res.status(200).json({ success: true, data: universities });
  } catch (error) {
    logger.error(`Error fetching universities: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to fetch universities",
      error: error.message,
    });
  }
};

const searchUniversityAndCourse = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    }

    const matchedCourses = await model.Course.find({
      name: { $regex: query, $options: "i" },
    }).populate("instituteId");

    const relatedUniversityIds = [
      ...new Set(
        matchedCourses.map((course) => course.instituteId._id.toString())
      ),
    ];

    const relatedUniversities = await model.Institute.find({
      _id: { $in: relatedUniversityIds },
    });

    res.status(200).json({
      success: true,
      data: {
        courses: matchedCourses,
        relatedColleges: relatedUniversities,
      },
    });
  } catch (error) {
    logger.error(`Error searching universities and courses: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Failed to search universities and courses",
      error: error.message,
    });
  }
};

module.exports = {
  getUniversity,
  searchUniversityAndCourse,
  createInstituteProfile,
};
