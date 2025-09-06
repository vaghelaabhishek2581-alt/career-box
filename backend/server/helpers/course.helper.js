const { Course, OrganizationCourse } = require("../models");
// const getAllOrganizationCourse = async (
//   organizationId,
//   search,
//   skip,
//   limit
// ) => {
//   try {
//     const query = { organizationId };
//     const courses = await OrganizationCourse.find(query)
//       .populate({
//         path: "courseId",
//         match: search ? { name: { $regex: search, $options: "i" } } : {},
//       })
//       .populate({
//         path: "eligibilityRequirements.courseId",
//       })
//       .populate("organizationId")
//       .populate("examsAccepted")
//       .skip(skip)
//       .limit(limit);
//     return courses.filter((course) => course.courseId !== null);
//   } catch (error) {
//     throw new Error("Failed to retrieve organization courses");
//   }
// };
// const getAllOrganizationCourse = async (
//   organizationId,
//   search,
//   skip,
//   limit,
//   level,
//   program
// ) => {
//   try {
//     const query = {
//       organizationId: new mongoose.Types.ObjectId(organizationId),
//     };

//     // Use $lookup to filter fields inside populated courseId (like level, program)
//     const matchCourse = {};
//     if (level) matchCourse.level = level;
//     if (program) matchCourse.program = program;
//     if (search) {
//       matchCourse.$or = [
//         { level: new RegExp(search, "i") },
//         { program: new RegExp(search, "i") },
//         { name: new RegExp(search, "i") },
//       ];
//     }
//     const courses = await OrganizationCourse.aggregate([
//       { $match: query },
//       {
//         $lookup: {
//           from: "courses",
//           localField: "courseId",
//           foreignField: "_id",
//           as: "courseData",
//         },
//       },
//       { $unwind: "$courseData" },

//       // Filter after $lookup (on course fields)
//       {
//         $match: {
//           ...(level && { "courseData.level": level }),
//           ...(program && { "courseData.program": program }),
//           ...(search && {
//             $or: [
//               { "courseData.level": new RegExp(search, "i") },
//               { "courseData.program": new RegExp(search, "i") },
//               {
//                 specializations: {
//                   $elemMatch: { $regex: search, $options: "i" },
//                 },
//               },
//             ],
//           }),
//         },
//       },

//       // Pagination
//       { $skip: skip },
//       { $limit: limit },

//       // Optional: bring courseData back into courseId for compatibility
//       {
//         $addFields: {
//           courseId: "$courseData",
//         },
//       },
//       { $project: { courseData: 0 } }, // remove temp field
//     ]);

//     return courses;
//   } catch (error) {
//     throw new Error("Failed to retrieve organization courses");
//   }
// };
const getAllOrganizationCourse = async (
  organizationId,
  search,
  skip,
  limit,
  level,
  program
) => {
  const mongoose = require("mongoose");

  try {
    const matchQuery = {
      organizationId: new mongoose.Types.ObjectId(organizationId),
    };

    const courseFilter = {
      ...(level && { "courseData.level": level }),
      ...(program && { "courseData.program": program }),
      ...(search && {
        $or: [
          { "courseData.level": { $regex: search, $options: "i" } },
          { "courseData.program": { $regex: search, $options: "i" } },
          {
            specializations: { $elemMatch: { $regex: search, $options: "i" } },
          },
        ],
      }),
    };

    const basePipeline = [
      { $match: matchQuery },
      {
        $lookup: {
          from: "courses",
          localField: "courseId",
          foreignField: "_id",
          as: "courseData",
        },
      },
      { $unwind: "$courseData" },
      ...(Object.keys(courseFilter).length > 0
        ? [{ $match: courseFilter }]
        : []),
    ];

    // Step 1: Get total count
    const countPipeline = [...basePipeline, { $count: "total" }];
    const countResult = await OrganizationCourse.aggregate(countPipeline);
    const total = countResult[0]?.total || 0;

    // Step 2: Get paginated data
    const dataPipeline = [
      ...basePipeline,
      { $skip: skip },
      { $limit: limit },
      {
        $lookup: {
          from: "exams", // Make sure this matches your actual MongoDB collection name
          localField: "examsAccepted",
          foreignField: "_id",
          as: "examsAccepted",
        },
      },
      {
        $addFields: {
          courseId: "$courseData",
        },
      },
      { $project: { courseData: 0 } },
    ];
    const courses = await OrganizationCourse.aggregate(dataPipeline);

    return {
      data: courses,
      total,
    };
  } catch (error) {
    console.error("Aggregation Error:", error);
    throw new Error("Failed to retrieve organization courses");
  }
};

const getOrganizationCourseById = async (
  organizationId,
  organizationCourseId
) => {
  try {
    const course = await OrganizationCourse.findOne({
      _id: organizationCourseId,
      organizationId,
    });
    return course;
  } catch (error) {
    throw new Error("Failed to retrieve organization course");
  }
};

const createCourse = async (courseData) => {
  try {
    const course = await Course.create(courseData);
    return course;
  } catch (error) {
    throw new Error("Course creation failed");
  }
};
const createOrUpdateOrganizationCourse = async (courseData) => {
  try {
    if (courseData._id) {
      const course = await OrganizationCourse.findByIdAndUpdate(
        courseData._id,
        courseData,
        { new: true }
      );
      return course;
    } else {
      const course = await OrganizationCourse.create(courseData);
      return course;
    }
  } catch (error) {
    console.log(error.message);
    throw new Error("Course creation failed");
  }
};

const getAllCourses = async (search, filter) => {
  try {
    const query = {};
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    if (filter) {
      Object.assign(query, filter);
    }
    const courses = await Course.find(query);
    return courses;
  } catch (error) {
    throw new Error("Failed to retrieve courses");
  }
};

const getCourseById = async (id) => {
  try {
    const course = await Course.findById(id);
    return course;
  } catch (error) {
    throw new Error("Failed to retrieve course");
  }
};

const updateCourse = async (id, updateData) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(id, updateData, {
      new: true,
    });
    return updatedCourse;
  } catch (error) {
    throw new Error("Course update failed");
  }
};

const deleteCourse = async (id) => {
  try {
    const deleted = await Course.findByIdAndDelete(id);
    return deleted;
  } catch (error) {
    throw new Error("Course deletion failed");
  }
};
const deleteOrganizationCourse = async (id) => {
  try {
    const deleted = await OrganizationCourse.findByIdAndDelete(id);
    return deleted;
  } catch (error) {
    throw new Error("Course deletion failed");
  }
};

module.exports = {
  createCourse,
  getAllCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  createOrUpdateOrganizationCourse,
  getAllOrganizationCourse,
  getOrganizationCourseById,
  deleteOrganizationCourse,
};
