const logger = require("../utils/logger");
const universityService = require("../services/universityService");
const model = require("../models");

const postInquiry = async (req, res) => {
  const { password, confirmPassword } = req.body;

  try {
    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: "Passwords do not match" });
    }
    const response = await universityService.postInquiry({ ...req.body });
    res.status(200).json({
      success: true,
      message: response.message,
    });
  } catch (error) {
    logger.error(`Error in postInquiry: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "An error occurred while processing inquiry",
    });
  }
};

const getUniversity = async (req, res) => {
  try {
    const universities = await model.Institute.find();
    res.status(200).json({ success: true, data: universities });
    console.log(universities);
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server Error", error: error.message });
  }
};


//WORKING NNNNNN
// const searchUniversityAndCourse = async (req, res) => {
//   try {
//     const { query, category } = req.query;
//     if (!query) {
//       return res.status(400).json({ message: "query is required" });
//     }

//     const regex = new RegExp(query, "i");

//     const [matchedCourses, matchedBusinesses] = await Promise.all([
//       model.Course.find({
//         $or: [
//           { courseName: regex },
//           { specialization: regex },
//           { courseProgram: regex },
//         ],
//       }).limit(10),

//       model.Business.find({
//         $or: [
//           { "pageInfo.organizationName": regex },
//           { "organizationDetails.overview": regex },
//           { "organizationDetails.specialties": regex}
//         ],
//       }).limit(10),
//     ]);

//     res.status(200).json({
//       courses: matchedCourses,
//       colleges: matchedBusinesses,
//     });
//   } catch (error) {
//     console.error("Error in getSuggestion:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };

const sanitizeSearchResults = async ({ courses, colleges }) => {
  const sanitizedCourses = await Promise.all(
    courses.map(async (course) => {
      const college = await model.Business.findById(course.instituteId);

      return {
        id: course._id.toString(),
        type: "course",
        title: `${course.courseName}${course.specialization ? " - " + course.specialization : ""}`,
        image: "",
        rating: course.rating || 4.8,
        duration: course.duration || "N/A",
        fees: course.feesAmount ? `₹${(course.feesAmount / 100000).toFixed(1)}L${course.feesDuration ? ` ${course.feesDuration}` : ""}` : "N/A",
        college: college?.pageInfo?.organizationName || "N/A",
        collegeId: college?.uniquePageId || "",
        nextIntake: "July 2025",
        startDate: "July 2025",
        averagePackage: course.highestPackageAmount ? `₹${course.highestPackageAmount} LPA` : "N/A",
        eligibility: course.examsAccepted?.join(", ") || "N/A",
        featured: false,
        location: college?.locations?.[0]?.city || "N/A",
        saved: false,
        students: course.totalSeats || 0,
        tags: [course.courseName, course.specialization, course.courseProgram].filter(Boolean),
      };
    })
  );

  const sanitizedColleges = colleges.map((college) => ({
    id: college._id.toString(),
    type: "college",
    name: college.pageInfo.organizationName,
    title: college.pageInfo.organizationName,
    location: `${college.locations?.[0]?.city || ""}, ${college.locations?.[0]?.state || ""}`,
    image: college.pageInfo.profileImageUrl || "",
    coursesCount: college.courses?.length || 0,
    rating: 4.8,
    collegeType: college.organizationDetails.organizationType || "Private",
    nirf: "1",
    fees: "₹8L - 10L",
    examsAccepted: ["CUET", "JEE", "GATE"],
    averagePackage: "₹12.5 LPA",
    followersCount: 2500,
    featured: true,
    saved: false,
  }));

  return { courses: sanitizedCourses, colleges: sanitizedColleges };
};


// const searchUniversityAndCourse = async (req, res) => {
//   try {
//     const {
//       query,
//       category,
//       location,
//       stream,
//       department,
//       courseLevel,
//       specialization,
//       feesAmount,
//       highestPackageAmount,
//       // Add more filters as needed
//     } = req.query;

//     if (!query) {
//       return res.status(400).json({ message: "query is required" });
//     }

//     const regex = new RegExp(query, "i");

//     let courses = [];
//     let colleges = [];

//     if (!category || category === "course") {
//       const courseFilter = {
//         $or: [
//           { courseName: regex },
//           { specialization: regex },
//           { courseProgram: regex },
//         ],
//       };

//       // Apply dynamic course sub-filters
//       if (department) courseFilter.department = department;
//       if (courseLevel) courseFilter.courseLevel = courseLevel;
//       if (specialization) courseFilter.specialization = specialization;
//       if (stream) courseFilter.applicableStreams = stream;
//       if (feesAmount) courseFilter.feesAmount = { $lte: Number(feesAmount) };
//       if (highestPackageAmount)
//         courseFilter.highestPackageAmount = { $gte: Number(highestPackageAmount) };

//       courses = await model.Course.find(courseFilter).limit(10);
//     }

//     if (!category || category === "college") {
//       const collegeFilter = {
//         $or: [
//           { "pageInfo.organizationName": regex },
//           { "organizationDetails.overview": regex },
//           { "organizationDetails.specialties": regex },
//         ],
//       };

//       // Apply dynamic college sub-filters
//       if (location) collegeFilter["pageInfo.location"] = location;

//       // You can add more college-specific filters here as needed

//       colleges = await model.Business.find(collegeFilter).limit(10);
//     }

//     const { courses, colleges } = await sanitizeSearchResults({ courses, colleges });


//     res.status(200).json({
//       courses,
//       colleges,
//     });
//   } catch (error) {
//     console.error("Error in searchUniversityAndCourse:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };


// const searchUniversityAndCourse = async (req, res) => {
//   try {
//     const { query } = req.query;
//     if (!query) {
//       return res.status(400).json({ message: "query is required" });
//     }

//     const regex = new RegExp(query, "i");

//     const [
//       exactCourse,
//       exactCollege,
//       matchedCourses,
//       matchedBusinesses
//     ] = await Promise.all([
//       model.Course.findOne({ courseName: query }), // exact course match
//       model.Business.findOne({ "pageInfo.organizationName": query }), // exact college match

//       model.Course.find({
//         $or: [
//           { courseName: regex },
//           { specialization: regex },
//           { courseProgram: regex },
//         ],
//       }).limit(10),

//       model.Business.find({
//         $or: [
//           { "pageInfo.organizationName": regex },
//           { "organizationDetails.overview": regex },
//           { "organizationDetails.specialties": regex }
//         ],
//       }).limit(10)
//     ]);

//     // Filter out exact matches from related arrays if needed
//     const relatedCourses = matchedCourses.filter(c => c.courseName !== query);
//     const relatedColleges = matchedBusinesses.filter(b => b.pageInfo.organizationName !== query);

//     res.status(200).json({
//       exactMatch: {
//         course: exactCourse || null,
//         college: exactCollege || null,
//       },
//       relatedCourses,
//       relatedColleges,
//       courses: matchedCourses,
//       colleges: matchedBusinesses,
//     });

//   } catch (error) {
//     console.error("Error in searchUniversityAndCourse:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };


const searchUniversityAndCourse = async (req, res) => {
  try {
    const {
      query,
      category,
      location,
      stream,
      department,
      courseLevel,
      specialization,
      feesAmount,
      highestPackageAmount,
    } = req.query;

    if (!query) {
      return res.status(400).json({ message: "query is required" });
    }
    const regex = new RegExp(query, "i");

    let courses = [];
    let colleges = [];

    if (!category || category === "course") {
      const courseFilter = {
        $or: [
          { courseName: regex },
          { specialization: regex },
          { courseProgram: regex },
        ],
      };

      if (department) courseFilter.department = department;
      if (courseLevel) courseFilter.courseLevel = courseLevel;
      if (specialization) courseFilter.specialization = specialization;
      if (stream) courseFilter.applicableStreams = stream;
      if (feesAmount) courseFilter.feesAmount = { $lte: Number(feesAmount) };
      if (highestPackageAmount)
        courseFilter.highestPackageAmount = { $gte: Number(highestPackageAmount) };

      courses = await model.Course.find(courseFilter).limit(10);
    }

    if (!category || category === "college") {
      const collegeFilter = {
        $or: [
          { "pageInfo.organizationName": regex },
          { "organizationDetails.overview": regex },
          { "organizationDetails.specialties": regex },
        ],
      };

      if (location) collegeFilter["locations.city"] = location;

      colleges = await model.Business.find(collegeFilter).limit(10);
    }

    const { courses: sanitizedCourses, colleges: sanitizedColleges } = await sanitizeSearchResults({ courses, colleges });

    res.status(200).json({
      courses: sanitizedCourses,
      colleges: sanitizedColleges,
    });
  } catch (error) {
    console.error("Error in searchUniversityAndCourse:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getSuggestion = async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword) {
      return res.status(400).json({ message: "Keyword is required" });
    }

    const regex = new RegExp(keyword, "i");

    const [matchedCourses, matchedBusinesses] = await Promise.all([
      model.Course.find({
        $or: [
          { courseName: regex },
          { specialization: regex },
          { courseProgram: regex },
        ],
      })
        .limit(10)
        .select("courseName -_id"),

      model.Business.find({
        "pageInfo.organizationName": regex,
      })
        .limit(10)
        .select("pageInfo.organizationName -_id"),
    ]);

    const courses = matchedCourses.map(c => c.courseName);
    const colleges = matchedBusinesses.map(b => b.pageInfo.organizationName);

    res.status(200).json({ courses, colleges });
  } catch (error) {
    console.error("Error in getSuggestion:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  postInquiry,
  getUniversity,
  getSuggestion,
  searchUniversityAndCourse,
};
