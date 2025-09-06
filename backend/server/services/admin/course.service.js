const courseHelper = require("../../helpers/course.helper");

const createCourse = async (courseData) => {
  try {
    const course = await courseHelper.createCourse(courseData);
    return {
      success: true,
      message: "Course created successfully",
      data: course,
    };
  } catch (error) {
    return {
      success: false,
      message: "Course creation failed",
    };
  }
};

const getAllCourses = async (search, filter) => {
  try {
    const courses = await courseHelper.getAllCourses(search, filter);
    return {
      success: true,
      data: courses,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to retrieve courses",
    };
  }
};

const getCourseById = async (id) => {
  try {
    const course = await courseHelper.getCourseById(id);
    if (!course) {
      return {
        success: false,
        message: "Course not found",
      };
    }
    return {
      success: true,
      data: course,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to retrieve course",
    };
  }
};

const updateCourse = async (id, updateData) => {
  try {
    const updatedCourse = await courseHelper.updateCourse(id, updateData);
    if (!updatedCourse) {
      return {
        success: false,
        message: "Course not found",
      };
    }
    return {
      success: true,
      message: "Course updated successfully",
      data: updatedCourse,
    };
  } catch (error) {
    return {
      success: false,
      message: "Course update failed",
    };
  }
};

const deleteCourse = async (id) => {
  try {
    const deleted = await courseHelper.deleteCourse(id);
    if (!deleted) {
      return {
        success: false,
        message: "Course not found",
      };
    }
    return {
      success: true,
      message: "Course deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: "Course deletion failed",
    };
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
};
