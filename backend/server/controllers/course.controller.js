const courseService = require("../services/course.service");

const createOrUpdateOrganizationCourse = async (req, res) => {
  try {
    const {
      _id,
      courseId,
      specializations,
      applicableStreams,
      duration,
      feesAmount,
      feesDuration,
      studyMode,
      highestPackageAmount,
      totalSeats,
      managementQuota,
      examsAccepted,
      eligibilityRequirements,
    } = req.body;
    const organizationId = req.organizationId;
    const course = await courseService.createOrUpdateOrganizationCourse({
      _id,
      organizationId,
      courseId,
      specializations,
      applicableStreams,
      duration,
      feesAmount,
      feesDuration,
      studyMode,
      highestPackageAmount,
      totalSeats,
      managementQuota,
      examsAccepted,
      eligibilityRequirements,
    });
    res.status(200).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// const getAllOrganizationCourse = async (req, res) => {
//   try {
//     const organizationId = req.organizationId || req.query.organizationId;
//     const { search, page = 1, limit = 10 } = req.query;

//     // Calculate the number of documents to skip
//     const skip = (page - 1) * limit;

//     // Fetch courses with search and pagination
//     const courses = await courseService.getAllOrganizationCourse(
//       organizationId,
//       search,
//       skip,
//       parseInt(limit)
//     );

//     res.status(200).json({
//       success: true,
//       data: courses,
//       currentPage: parseInt(req.query.page) || 1,
//       totalPages: Math.ceil(courses.length / parseInt(limit)),
//       limit: parseInt(req.query.limit) || 10,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };
const getAllOrganizationCourse = async (req, res) => {
  try {
    const organizationId = req.organizationId || req.query.organizationId;
    const { search, page = 1, limit = 10, level, program } = req.query;

    const skip = (page - 1) * limit;
    const data = await courseService.getAllOrganizationCourse(
      organizationId,
      search,
      skip,
      parseInt(limit),
      level,
      program
    );
    res.status(200).json({
      success: true,
      data: data.data,
      currentPage: parseInt(page),
      totalPages: Math.ceil(data.total / limit),
      total: data.total,
      limit: parseInt(limit),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getOrganizationCourseById = async (req, res) => {
  try {
    const { organizationCourseId } = req.params;
    const organizationId = req.organizationId;
    const course = await courseService.getOrganizationCourseById(
      organizationId,
      organizationCourseId
    );
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const deleteOrganizationCourse = async (req, res, next) => {
  const { organizationCourseId } = req.params;

  try {
    await courseService.deleteOrganizationCourse(organizationCourseId);
    res
      .status(200)
      .json({ message: "Organization Course deleted successfully" });
  } catch (error) {
    console.error("Error deleting course:", error);
    next(error); // Pass the error to the global error handler
  }
};

const getAllCourses = async (req, res) => {
  try {
    const { search, filter } = req.query;
    const courses = await courseService.getAllCourses(search, filter);
    res.status(200).json({
      success: true,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await courseService.getCourseById(id);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedCourse = await courseService.updateCourse(id, updateData);
    if (!updatedCourse) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updatedCourse,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await courseService.deleteCourse(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createOrUpdateOrganizationCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  getAllOrganizationCourse,
  getOrganizationCourseById,
  deleteOrganizationCourse,
};
