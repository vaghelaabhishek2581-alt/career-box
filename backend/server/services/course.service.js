const courseHelper = require("../helpers/course.helper");

const createOrUpdateOrganizationCourse = async (courseData) => {
  try {
    const course = await courseHelper.createOrUpdateOrganizationCourse(
      courseData
    );
    return course;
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
    console.log(courses.length);
    return courses;
  } catch (error) {
    return {
      success: false,
      message: "Failed to retrieve courses",
    };
  }
};
const getAllOrganizationCourse = async (
  organizationId,
  search,
  skip,
  limit,
  level,
  program
) => {
  try {
    return await courseHelper.getAllOrganizationCourse(
      organizationId,
      search,
      skip,
      limit,
      level,
      program
    );
  } catch (error) {
    return {
      success: false,
      message: "Failed to retrieve organization courses",
    };
  }
};

// const getAllOrganizationCourse = async (
//   organizationId,
//   search,
//   skip,
//   limit
// ) => {
//   try {
//     const courses = await courseHelper.getAllOrganizationCourse(
//       organizationId,
//       search,
//       skip,
//       limit
//     );

//     return courses;
//   } catch (error) {
//     return {
//       success: false,
//       message: "Failed to retrieve organization courses",
//     };
//   }
// };

const getOrganizationCourseById = async (
  organizationId,
  organizationCourseId
) => {
  try {
    const course = await courseHelper.getOrganizationCourseById(
      organizationId,
      organizationCourseId
    );
    if (!course) {
      return {
        success: false,
        message: "Organization course not found",
      };
    }
    return {
      success: true,
      data: course,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to retrieve organization course",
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
const deleteOrganizationCourse = async (id) => {
  try {
    const deleted = await courseHelper.deleteOrganizationCourse(id);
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
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  createOrUpdateOrganizationCourse,
  getAllOrganizationCourse,
  getOrganizationCourseById,
  deleteOrganizationCourse,
};
