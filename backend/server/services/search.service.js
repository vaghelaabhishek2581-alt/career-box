// const { default: mongoose } = require("mongoose");
// const { Course, OrganizationCourse, Organization } = require("../models");
// const getSearch = async (filter) => {
//   try {
//     const { category } = filter;

//     let courses = null;
//     let colleges = null;

//     if (category === "all" || category === "courses") {
//       courses = await getCourseByQueryandFilter(filter);
//     }

//     if (category === "all" || category === "colleges") {
//       colleges = await getcollegesByQueryandFilter(filter);
//     }

//     // Initialize results
//     let exactCourseData = [];
//     let relatedCourseData = [];
//     let exactCollegeData = [];
//     let relatedCollegeData = [];

//     // Course-based processing
//     if (courses) {
//       const exactCourseRaw = deduplicateById(courses.data.exactMatch);
//       const relatedCourseRaw = deduplicateById(courses.data.relatedMatch);

//       const exactCourseIds = new Set(exactCourseRaw.map((c) => c.id));
//       const filteredRelatedCourses = relatedCourseRaw.filter(
//         (c) => !exactCourseIds.has(c.id)
//       );

//       exactCourseData = exactCourseRaw;
//       relatedCourseData = filteredRelatedCourses;

//       // ✅ Get colleges of related courses only
//       const relatedCollegeIds = [
//         ...new Set(filteredRelatedCourses.map((c) => c.collegeId)),
//       ];
//       console.log(
//         "Fetching colleges for related course collegeIds >>>",
//         relatedCollegeIds
//       );

//       const relatedColleges = await getCollegesByIds(relatedCollegeIds);
//       relatedCollegeData = deduplicateById([
//         ...relatedCollegeData,
//         ...relatedColleges,
//       ]);
//     }

//     // College-based processing
//     if (colleges) {
//       const collegeExact = deduplicateById(colleges.data.exactMatch);
//       const collegeRelated = deduplicateById(colleges.data.relatedMatch);

//       const exactCollegeIds = new Set(collegeExact.map((c) => c.id));
//       const filteredRelatedColleges = collegeRelated.filter(
//         (c) => !exactCollegeIds.has(c.id)
//       );

//       exactCollegeData = deduplicateById([
//         ...exactCollegeData,
//         ...collegeExact,
//       ]);
//       relatedCollegeData = deduplicateById([
//         ...relatedCollegeData,
//         ...filteredRelatedColleges,
//       ]);

//       // ✅ Get courses offered by these colleges
//       const exactCollegeCourses = await getCoursesByCollegeIds(
//         collegeExact.map((c) => c.id)
//       );
//       const relatedCollegeCourses = await getCoursesByCollegeIds(
//         filteredRelatedColleges.map((c) => c.id)
//       );

//       const existingExactCourseIds = new Set(exactCourseData.map((c) => c.id));
//       const newRelatedCourses = relatedCollegeCourses.filter(
//         (c) => !existingExactCourseIds.has(c.id)
//       );

//       exactCourseData = deduplicateById([
//         ...exactCourseData,
//         ...exactCollegeCourses,
//       ]);
//       relatedCourseData = deduplicateById([
//         ...relatedCourseData,
//         ...newRelatedCourses,
//       ]);
//     }

//     // Final structure
//     const exactMatch = [
//       { type: "course", data: exactCourseData },
//       { type: "college", data: exactCollegeData },
//     ];

//     const relatedMatch = [
//       { type: "course", data: relatedCourseData },
//       { type: "college", data: relatedCollegeData },
//     ];

//     return {
//       message: "Search Results Fetched Successfully",
//       data: {
//         exactMatch,
//         relatedMatch,
//       },
//     };
//   } catch (error) {
//     console.error("Error in getSearch:", error);
//     throw error;
//   }
// };

// const getCollegesByIds = async (collegeIds) => {
//   if (!collegeIds || collegeIds.length === 0) return [];

//   const orgCourses = await OrganizationCourse.find({
//     organizationId: { $in: collegeIds },
//   })
//     .populate("organizationId", "profileInfo organizationDetails locations")
//     .populate("courseId", "name")
//     .populate("examsAccepted", "name");

//   const sanitized = orgCourses.map(sanitizeCollegeData);
//   const deduped = deduplicateById(sanitized);

//   return deduped.filter((college) => college !== null);
// };

// const getCoursesByCollegeIds = async (collegeIds) => {
//   console.log("collegeIds", collegeIds);
//   const orgCourses = await OrganizationCourse.find({
//     organizationId: { $in: collegeIds },
//   })
//     .populate("organizationId", "profileInfo organizationDetails locations")
//     .populate("courseId", "name")
//     .populate("examsAccepted", "name");

//   return orgCourses.map(sanitizeCourseData).filter((course) => course !== null);
// };

// const getSearchSuggestion = async (filter) => {
//   try {
//     const regex = new RegExp(filter, "i");

//     const [courses, organizations] = await Promise.all([
//       Course.find({ name: regex }),
//       Organization.find({
//         "profileInfo.organizationName": regex,
//         isVerified: true,
//       }),
//     ]);

//     const suggestions = [
//       ...courses.map((course) => ({ type: "Course", name: course.name })),
//       ...organizations.map((org) => ({
//         type: "Organization",
//         name: org.profileInfo.organizationName,
//       })),
//     ];

//     return suggestions;
//   } catch (error) {
//     console.error("Error fetching search suggestions:", error);
//     throw error;
//   }
// };

// // Utility to remove duplicates based on a composite key of `id` + `collegeId`
// const deduplicateById = (arr = []) => {
//   const seen = new Set();
//   return arr.filter((item) => {
//     console.log(item);
//     const key = `${item.id}${item.collegeId}`;
//     if (seen.has(key)) {
//       return false;
//     }
//     seen.add(key);
//     return true;
//   });
// };

// const sanitizeCourseData = (organizationCourse) => {
//   const course = organizationCourse.courseId;
//   const _id = organizationCourse._id.toString(); // ✅ FIXED LINE
//   const org = organizationCourse.organizationId;
//   const profileInfo = org.profileInfo || {};

//   const organizationDetails = org.organizationDetails || {};
//   const locations = org.locations || [];

//   const primaryLocation = locations[0] || {};
//   const locationString = primaryLocation.city || "";
//   const averagePackage = organizationCourse.highestPackageAmount || "";
//   const eligibility = organizationCourse.examsAccepted
//     ? organizationCourse.examsAccepted.map((exam) => exam.name).join(", ")
//     : "";

//   const tags = [course.name.split(" ")[0], "Engineering", "Technology"].filter(
//     Boolean
//   );
//   return {
//     id: _id,
//     type: "course",
//     title: course.name,
//     image: profileInfo.logo || "",
//     rating: profileInfo.rating || 0,
//     duration: organizationCourse.duration || "4 Years",
//     fees: organizationCourse.feesAmount || "",
//     college: profileInfo.organizationName || "",
//     collegeId: org._id.toString(),
//     nextIntake: organizationCourse.nextIntake || "July 2025",
//     startDate: organizationCourse.startDate || "July 2025",
//     averagePackage: averagePackage || "",
//     eligibility: eligibility,
//     featured: profileInfo.featured || false,
//     location: locationString,
//     saved: false,
//     students: organizationCourse.enrolledStudents || 120,
//     tags: tags,
//   };
// };

// const getCourseByQueryandFilter = async (filter) => {
//   try {
//     const exactMatchCourses = await Course.find({
//       name: { $regex: `^${filter.search}$`, $options: "i" },
//     }).select("_id name");

//     const relatedMatchCourses = await Course.find({
//       name: { $regex: filter.search, $options: "i" },
//     }).select("_id name");

//     const exactMatchCourseIds = exactMatchCourses.map((course) => course._id);
//     const relatedMatchCourseIds = relatedMatchCourses.map(
//       (course) => course._id
//     );

//     const organizationExactCourses = await OrganizationCourse.find({
//       courseId: { $in: exactMatchCourseIds },
//     })
//       .populate("courseId", "name")
//       .populate("organizationId", "profileInfo organizationDetails locations")
//       .populate("examsAccepted", "name");

//     const organizationRelatedCourses = await OrganizationCourse.find({
//       courseId: { $in: relatedMatchCourseIds },
//     })
//       .populate("courseId", "name")
//       .populate("organizationId", "profileInfo organizationDetails locations")
//       .populate("examsAccepted", "name");

//     const sanitizedExactMatches =
//       organizationExactCourses.map(sanitizeCourseData);
//     const sanitizedRelatedMatches =
//       organizationRelatedCourses.map(sanitizeCourseData);

//     return {
//       type: "course",
//       data: {
//         exactMatch: sanitizedExactMatches,
//         relatedMatch: sanitizedRelatedMatches,
//       },
//     };
//   } catch (error) {
//     console.error("Error while getting courses by filter", error);
//     throw error;
//   }
// };

// const sanitizeCollegeData = (organizationCourse) => {
//   const org = organizationCourse.organizationId;
//   const profileInfo = org.profileInfo || {};
//   const organizationDetails = org.organizationDetails || {};
//   const locations = org.locations || [];

//   const primaryLocation = locations[0] || {};
//   const locationString =
//     primaryLocation.city && primaryLocation.state
//       ? `${primaryLocation.city}, ${primaryLocation.state}`
//       : "";

//   const examsAccepted = organizationCourse.examsAccepted
//     ? organizationCourse.examsAccepted.map((exam) => exam.name)
//     : [];

//   const coursesCount = organizationCourse.courseId ? 1 : 0;

//   // if (org.isVerified) {

//   return {
//     id: org._id.toString(),
//     type: "college",
//     name: profileInfo.organizationName || "",
//     title: profileInfo.organizationName || "",
//     location: locationString,
//     image: profileInfo.logo || "",
//     coursesCount: coursesCount,
//     rating: profileInfo.rating || 0,
//     collegeType: organizationDetails.collegeType || "private",
//     nirf: organizationDetails.nirfRank || "",
//     fees: organizationDetails.feeRange || "",
//     examsAccepted: examsAccepted,
//     averagePackage: organizationDetails.averagePackage || "",
//     followersCount: profileInfo.followersCount || 0,
//     featured: profileInfo.featured || false,
//     publicUrl: profileInfo.publicUrl || org._id.toString(),
//     saved: false,
//   };
//   // } else {
//   //   return null;
//   // }
// };

// const getcollegesByQueryandFilter = async (filter) => {
//   try {
//     const searchTerm = filter.search || "";

//     const exactMatchOrganizations = await Organization.find({
//       "profileInfo.organizationName": {
//         $regex: `^${searchTerm}$`,
//         $options: "i",
//       },
//     });
//     console.log(exactMatchOrganizations);
//     const relatedMatchOrganizations = await Organization.find({
//       "profileInfo.organizationName": { $regex: searchTerm, $options: "i" },
//     }).select("_id");

//     const exactMatchOrgIds = exactMatchOrganizations.map((org) => org._id);
//     const relatedMatchOrgIds = relatedMatchOrganizations.map((org) => org._id);

//     const organizationExactCourses = await OrganizationCourse.find({
//       organizationId: { $in: exactMatchOrgIds },
//     })
//       .populate("organizationId", "profileInfo organizationDetails locations")
//       .populate("courseId", "name")
//       .populate("examsAccepted", "name")
//       .populate({
//         path: "organizationId",
//         populate: {
//           path: "locations",
//           model: "Organization",
//         },
//       });

//     const organizationRelatedCourses = await OrganizationCourse.find({
//       organizationId: { $in: relatedMatchOrgIds },
//     })
//       .populate("organizationId", "profileInfo organizationDetails locations")
//       .populate("courseId", "name")
//       .populate("examsAccepted", "name")
//       .populate({
//         path: "organizationId",
//         populate: {
//           path: "locations",
//           model: "Organization",
//         },
//       });

//     const sanitizedExactMatches =
//       organizationExactCourses.map(sanitizeCollegeData);
//     const sanitizedRelatedMatches =
//       organizationRelatedCourses.map(sanitizeCollegeData);

//     return {
//       type: "college",
//       data: {
//         exactMatch: sanitizedExactMatches,
//         relatedMatch: sanitizedRelatedMatches,
//       },
//     };
//   } catch (error) {
//     console.error("Error while getting colleges by filter", error);
//     throw error;
//   }
// };

// module.exports = {
//   getSearch,
//   getSearchSuggestion,
// };
// const { default: mongoose } = require("mongoose");
// const { Course, OrganizationCourse, Organization, Exam } = require("../models");

// // --- UTILITIES & HELPERS ---

// /**
//  * Builds the core aggregation pipeline for searching across related collections.
//  * This is the engine for the search, allowing filtering on joined data.
//  */
// const buildAggregationPipeline = (
//   searchTerm,
//   filters = {},
//   searchType,
//   isExactMatch = false
// ) => {
//   const matchQuery = {};
//   // Use a stricter regex for exact matches
//   const regex = isExactMatch ? `^${searchTerm}$` : searchTerm;
//   const regexOptions = "i";

//   // 1. Build the primary search term query
//   if (searchType === "course") {
//     matchQuery["courseId.name"] = { $regex: regex, $options: regexOptions };
//   } else if (searchType === "college") {
//     matchQuery["organizationId.profileInfo.organizationName"] = {
//       $regex: regex,
//       $options: regexOptions,
//     };
//   }

//   // 2. Build the filter query from user selections
//   if (filters.location) {
//     matchQuery["organizationId.locations.city"] = filters.location;
//   }
//   if (filters.studyMode) {
//     matchQuery.studyMode = filters.studyMode;
//   }
//   if (filters.courseLevel) {
//     matchQuery["courseId.level"] = filters.courseLevel;
//   }
//   if (filters.examAccepted && mongoose.isValidObjectId(filters.examAccepted)) {
//     matchQuery.examsAccepted = new mongoose.Types.ObjectId(
//       filters.examAccepted
//     );
//   }
//   if (filters.totalFees) {
//     const [min, max] = filters.totalFees.split("-").map(Number);
//     matchQuery.feesAmount = {};
//     if (!isNaN(min) && min > 0) matchQuery.feesAmount.$gte = min;
//     if (!isNaN(max) && max > 0) matchQuery.feesAmount.$lte = max;
//     if (Object.keys(matchQuery.feesAmount).length === 0)
//       delete matchQuery.feesAmount;
//   }

//   // 3. Construct the full aggregation pipeline
//   return [
//     {
//       $lookup: {
//         from: "organizations",
//         localField: "organizationId",
//         foreignField: "_id",
//         as: "organizationId",
//       },
//     },
//     { $unwind: "$organizationId" },
//     {
//       $lookup: {
//         from: "courses",
//         localField: "courseId",
//         foreignField: "_id",
//         as: "courseId",
//       },
//     },
//     { $unwind: "$courseId" },
//     {
//       $lookup: {
//         from: "exams",
//         localField: "examsAccepted",
//         foreignField: "_id",
//         as: "examsAccepted",
//       },
//     },
//     { $match: matchQuery },
//   ];
// };

// const getCourseByQuery = async (searchTerm, filters) => {
//   const [exactMatch, relatedMatch] = await Promise.all([
//     OrganizationCourse.aggregate(
//       buildAggregationPipeline(searchTerm, filters, "course", true)
//     ),
//     OrganizationCourse.aggregate(
//       buildAggregationPipeline(searchTerm, filters, "course", false)
//     ),
//   ]);
//   return { exactMatch, relatedMatch };
// };

// const getCollegesByQuery = async (searchTerm, filters) => {
//   const [exactMatch, relatedMatch] = await Promise.all([
//     OrganizationCourse.aggregate(
//       buildAggregationPipeline(searchTerm, filters, "college", true)
//     ),
//     OrganizationCourse.aggregate(
//       buildAggregationPipeline(searchTerm, filters, "college", false)
//     ),
//   ]);
//   return { exactMatch, relatedMatch };
// };

// // --- DATA SANITIZATION (MAPS DB DATA TO FRONTEND SHAPE) ---

// /**
//  * Formats an OrganizationCourse document into the shape expected by the frontend CourseCard.
//  */
// const sanitizeCourseData = (orgCourse) => {
//   if (!orgCourse || !orgCourse.courseId || !orgCourse.organizationId)
//     return null;

//   const formatAmount = (amount) => {
//     if (!amount || isNaN(Number(amount))) return "N/A";
//     return `₹${Number(amount).toLocaleString("en-IN")}`;
//   };

//   return {
//     id: orgCourse._id.toString(),
//     type: "course",
//     title: orgCourse.courseId.name,
//     image: orgCourse.organizationId.profileInfo?.profileImage || null,
//     rating: orgCourse.organizationId.profileInfo?.rating || 0,
//     duration: orgCourse.duration ? `${orgCourse.duration} Years` : "N/A",
//     fees: formatAmount(orgCourse.feesAmount),
//     college: orgCourse.organizationId.profileInfo?.organizationName || "",
//     collegeId: orgCourse.organizationId._id.toString(),
//     averagePackage: `Up to ${formatAmount(orgCourse.highestPackageAmount)}`,
//     eligibility:
//       orgCourse.examsAccepted?.map((e) => e.name).join(", ") || "N/A",
//     location: orgCourse.organizationId.locations?.[0]?.city || "",
//     nextIntake: orgCourse.nextIntake || "July 2025",
//     students: orgCourse.totalSeats || 0,
//     featured: orgCourse.organizationId.profileInfo?.featured || false,
//     saved: false,
//   };
// };

// /**
//  * Formats an Organization document into the shape expected by the frontend CollegeCard.
//  */
// const sanitizeCollegeData = (
//   org,
//   courseCount = 0,
//   representativeOrgCourse = {}
// ) => {
//   if (!org) return null;

//   const formatAmount = (amount) => {
//     if (!amount || isNaN(Number(amount))) return "N/A";
//     return `₹${Number(amount).toLocaleString("en-IN")}`;
//   };

//   const primaryLocation = org.locations?.[0] || {};
//   return {
//     id: org._id.toString(),
//     type: "college",
//     name: org.profileInfo?.organizationName || "",
//     title: org.profileInfo?.organizationName || "",
//     location: primaryLocation.city
//       ? `${primaryLocation.city}, ${primaryLocation.state}`
//       : "N/A",
//     image: org.profileInfo?.profileImage || null,
//     rating: org.profileInfo?.rating || 0,
//     coursesCount: courseCount,
//     collegeType: org.organizationDetails?.collegeType || "N/A",
//     rank: org.organizationDetails?.nirfRank || null,
//     fees: org.organizationDetails?.feeRange || "N/A",
//     examsAccepted:
//       representativeOrgCourse.examsAccepted?.map((e) => e.name) || [],
//     averagePackage: `Up to ${formatAmount(
//       org.organizationDetails?.averagePackage
//     )}`,
//     followersCount: org.profileInfo?.followersCount || 0,
//     featured: org.profileInfo?.featured || false,
//     publicUrl: org.profileInfo?.publicUrl || org._id.toString(),
//     saved: false,
//   };
// };

// // --- MAIN SEARCH LOGIC ---

// const getSearch = async (req) => {
//   try {
//     const { category, search, filter = {} } = req;
//     let courses = null,
//       colleges = null;

//     if (["all", "courses", "course"].includes(category)) {
//       courses = await getCourseByQuery(search, filter);
//     }
//     if (["all", "colleges", "college"].includes(category)) {
//       colleges = await getCollegesByQuery(search, filter);
//     }

//     let exactCourseData = courses
//       ? courses.exactMatch.map(sanitizeCourseData)
//       : [];
//     let relatedCourseData = courses
//       ? courses.relatedMatch.map(sanitizeCourseData)
//       : [];

//     let exactCollegeResults = colleges ? colleges.exactMatch : [];
//     let relatedCollegeResults = colleges ? colleges.relatedMatch : [];

//     if (courses?.relatedMatch.length > 0) {
//       relatedCollegeResults.push(...courses.relatedMatch);
//     }
//     if (exactCollegeResults.length > 0) {
//       const exactCollegeIds = exactCollegeResults.map(
//         (c) => c.organizationId._id
//       );
//       const coursesInExactColleges = await getCoursesByCollegeIds(
//         exactCollegeIds
//       );
//       exactCourseData.push(...coursesInExactColleges);
//     }

//     const allCollegeResults = [
//       ...exactCollegeResults,
//       ...relatedCollegeResults,
//     ];
//     const [exactCollegeData, relatedCollegeData] = await processCollegeResults(
//       allCollegeResults,
//       exactCollegeResults
//     );

//     const deduplicate = (arr) =>
//       arr.filter((v, i, a) => v && a.findIndex((t) => t.id === v.id) === i);

//     exactCourseData = deduplicate(exactCourseData);
//     const exactCourseIds = new Set(exactCourseData.map((c) => c.id));
//     relatedCourseData = deduplicate(relatedCourseData).filter(
//       (c) => !exactCourseIds.has(c.id)
//     );

//     const allPotentialMatches = await getAllOrgCoursesBySearch(search);
//     const availableFilters = await generateFilters(allPotentialMatches);

//     return {
//       message: "Search Results Fetched Successfully",
//       data: {
//         exactMatch: [
//           { type: "course", data: exactCourseData },
//           { type: "college", data: exactCollegeData },
//         ],
//         relatedMatch: [
//           { type: "course", data: relatedCourseData },
//           { type: "college", data: relatedCollegeData },
//         ],
//         filters: availableFilters,
//       },
//     };
//   } catch (error) {
//     console.error("Error in getSearch:", error);
//     throw error;
//   }
// };

// const processCollegeResults = async (
//   allCollegeOrgCourses,
//   exactCollegeOrgCourses
// ) => {
//   if (allCollegeOrgCourses.length === 0) return [[], []];

//   const allCollegeIds = [
//     ...new Set(allCollegeOrgCourses.map((c) => c.organizationId._id)),
//   ];
//   const exactCollegeIdsSet = new Set(
//     exactCollegeOrgCourses.map((c) => c.organizationId._id.toString())
//   );

//   const courseCounts = await OrganizationCourse.aggregate([
//     { $match: { organizationId: { $in: allCollegeIds } } },
//     { $group: { _id: "$organizationId", count: { $sum: 1 } } },
//   ]);
//   const courseCountMap = new Map(
//     courseCounts.map((item) => [item._id.toString(), item.count])
//   );

//   const uniqueCollegesMap = new Map();
//   allCollegeOrgCourses.forEach((oc) => {
//     const orgId = oc.organizationId._id.toString();
//     if (!uniqueCollegesMap.has(orgId)) {
//       uniqueCollegesMap.set(orgId, oc);
//     }
//   });

//   const exactCollegeData = [],
//     relatedCollegeData = [];
//   for (const [orgId, representativeOrgCourse] of uniqueCollegesMap.entries()) {
//     const count = courseCountMap.get(orgId) || 0;
//     const collegeData = sanitizeCollegeData(
//       representativeOrgCourse.organizationId,
//       count,
//       representativeOrgCourse
//     );
//     if (exactCollegeIdsSet.has(orgId)) {
//       exactCollegeData.push(collegeData);
//     } else {
//       relatedCollegeData.push(collegeData);
//     }
//   }
//   return [exactCollegeData, relatedCollegeData];
// };

// const getCoursesByCollegeIds = async (collegeIds) => {
//   if (!collegeIds || collegeIds.length === 0) return [];
//   return OrganizationCourse.find({ organizationId: { $in: collegeIds } })
//     .populate("courseId", "name")
//     .populate("organizationId")
//     .populate("examsAccepted", "name")
//     .then((courses) => courses.map(sanitizeCourseData));
// };

// const getAllOrgCoursesBySearch = async (searchTerm) => {
//   const courseIds = await Course.find({
//     name: { $regex: searchTerm, $options: "i" },
//   }).select("_id");
//   const orgIds = await Organization.find({
//     "profileInfo.organizationName": { $regex: searchTerm, $options: "i" },
//   }).select("_id");
//   return OrganizationCourse.find({
//     $or: [
//       { courseId: { $in: courseIds.map((c) => c._id) } },
//       { organizationId: { $in: orgIds.map((o) => o._id) } },
//     ],
//   })
//     .populate("courseId", "name level")
//     .populate("organizationId")
//     .populate("examsAccepted", "name")
//     .lean();
// };

// const generateFilters = async (organizationCourses) => {
//   if (!organizationCourses || organizationCourses.length === 0) return {};
//   const locations = new Set(),
//     studyModes = new Set(),
//     courseLevels = new Set(),
//     examsSet = new Map();
//   organizationCourses.forEach((oc) => {
//     oc.organizationId?.locations?.forEach(
//       (loc) => loc.city && locations.add(loc.city)
//     );
//     oc.studyMode && studyModes.add(oc.studyMode);
//     oc.courseId?.level && courseLevels.add(oc.courseId.level);
//     oc.examsAccepted?.forEach(
//       (exam) =>
//         exam &&
//         !examsSet.has(exam._id.toString()) &&
//         examsSet.set(exam._id.toString(), exam.name)
//     );
//   });
//   return {
//     location: [...locations].map((loc) => ({ value: loc, label: loc })),
//     studyMode: [...studyModes].map((mode) => ({ value: mode, label: mode })),
//     courseLevel: [...courseLevels].map((level) => ({
//       value: level,
//       label: level,
//     })),
//     examAccepted: [...examsSet.entries()].map(([value, label]) => ({
//       value,
//       label,
//     })),
//     totalFees: [
//       { value: "0-50000", label: "Less than ₹50,000" },
//       { value: "50001-100000", label: "₹50,000 - ₹1,00,000" },
//       { value: "100001-200000", label: "₹1,00,000 - ₹2,00,000" },
//       { value: "200001-", label: "More than ₹2,00,000" },
//     ],
//   };
// };
// // Unchanged from your original code
// const getSearchSuggestion = async (filter) => {
//   try {
//     const regex = new RegExp(filter, "i");
//     const [courses, organizations] = await Promise.all([
//       Course.find({ name: regex }),
//       Organization.find({
//         "profileInfo.organizationName": regex,
//         isVerified: true,
//       }),
//     ]);
//     const suggestions = [
//       ...courses.map((course) => ({ type: "Course", name: course.name })),
//       ...organizations.map((org) => ({
//         type: "Organization",
//         name: org.profileInfo.organizationName,
//       })),
//     ];
//     return suggestions;
//   } catch (error) {
//     console.error("Error fetching search suggestions:", error);
//     throw error;
//   }
// };

// module.exports = {
//   getSearch,
//   getSearchSuggestion,
// };
const { default: mongoose } = require("mongoose");
const { Course, OrganizationCourse, Organization, Exam } = require("../models");

// --- UTILITIES & HELPERS ---

const buildAggregationPipeline = (
  searchTerm,
  filters = {},
  searchType,
  isExactMatch = false
) => {
  const matchQuery = {};
  const regex = isExactMatch ? `^${searchTerm}$` : searchTerm;
  const regexOptions = "i";

  if (searchType === "course") {
    matchQuery["courseId.name"] = { $regex: regex, $options: regexOptions };
  } else if (searchType === "college") {
    matchQuery["organizationId.profileInfo.organizationName"] = {
      $regex: regex,
      $options: regexOptions,
    };
  }

  if (filters.location) {
    matchQuery["organizationId.locations.city"] = filters.location;
  }
  if (filters.studyMode) {
    matchQuery.studyMode = filters.studyMode;
  }
  if (filters.courseLevel) {
    matchQuery["courseId.level"] = filters.courseLevel;
  }
  if (filters.examAccepted && mongoose.isValidObjectId(filters.examAccepted)) {
    matchQuery.examsAccepted = new mongoose.Types.ObjectId(
      filters.examAccepted
    );
  }
  if (filters.totalFees) {
    const [min, max] = filters.totalFees.split("-").map(Number);
    matchQuery.feesAmount = {};
    if (!isNaN(min) && min > 0) matchQuery.feesAmount.$gte = min;
    if (!isNaN(max) && max > 0) matchQuery.feesAmount.$lte = max;
    if (Object.keys(matchQuery.feesAmount).length === 0)
      delete matchQuery.feesAmount;
  }

  return [
    {
      $lookup: {
        from: "organizations",
        localField: "organizationId",
        foreignField: "_id",
        as: "organizationId",
      },
    },
    { $unwind: "$organizationId" },
    {
      $lookup: {
        from: "courses",
        localField: "courseId",
        foreignField: "_id",
        as: "courseId",
      },
    },
    { $unwind: "$courseId" },
    {
      $lookup: {
        from: "exams",
        localField: "examsAccepted",
        foreignField: "_id",
        as: "examsAccepted",
      },
    },
    { $match: matchQuery },
  ];
};

const getCourseByQuery = async (searchTerm, filters) => {
  const [exactMatch, relatedMatch] = await Promise.all([
    OrganizationCourse.aggregate(
      buildAggregationPipeline(searchTerm, filters, "course", true)
    ),
    OrganizationCourse.aggregate(
      buildAggregationPipeline(searchTerm, filters, "course", false)
    ),
  ]);
  return { exactMatch, relatedMatch };
};

const getCollegesByQuery = async (searchTerm, filters) => {
  const [exactMatch, relatedMatch] = await Promise.all([
    OrganizationCourse.aggregate(
      buildAggregationPipeline(searchTerm, filters, "college", true)
    ),
    OrganizationCourse.aggregate(
      buildAggregationPipeline(searchTerm, filters, "college", false)
    ),
  ]);
  return { exactMatch, relatedMatch };
};

// --- DATA SANITIZATION ---

const sanitizeCourseData = (orgCourse) => {
  if (!orgCourse || !orgCourse.courseId || !orgCourse.organizationId)
    return null;
  const formatAmount = (amount) =>
    amount && !isNaN(Number(amount))
      ? `₹${Number(amount).toLocaleString("en-IN")}`
      : "N/A";
  return {
    id: orgCourse._id.toString(),
    type: "course",
    title: orgCourse.courseId.name,
    image: orgCourse.organizationId.profileInfo?.profileImage || null,
    rating: orgCourse.organizationId.profileInfo?.rating || 0,
    duration: orgCourse.duration ? `${orgCourse.duration} Years` : "N/A",
    fees: formatAmount(orgCourse.feesAmount),
    college: orgCourse.organizationId.profileInfo?.organizationName || "",
    collegeId: orgCourse.organizationId._id.toString(),
    averagePackage: `Up to ${formatAmount(orgCourse.highestPackageAmount)}`,
    eligibility:
      orgCourse.examsAccepted?.map((e) => e.name).join(", ") || "N/A",
    location: orgCourse.organizationId.locations?.[0]?.city || "",
    nextIntake: orgCourse.nextIntake || "July 2025",
    students: orgCourse.totalSeats || 0,
    featured: orgCourse.organizationId.profileInfo?.featured || false,
    saved: false,
  };
};

const sanitizeCollegeData = (
  org,
  courseCount = 0,
  representativeOrgCourse = {}
) => {
  if (!org) return null;
  const formatAmount = (amount) =>
    amount && !isNaN(Number(amount))
      ? `₹${Number(amount).toLocaleString("en-IN")}`
      : "N/A";
  const primaryLocation = org.locations?.[0] || {};
  return {
    id: org._id.toString(),
    type: "college",
    name: org.profileInfo?.organizationName || "",
    title: org.profileInfo?.organizationName || "",
    location: primaryLocation.city
      ? `${primaryLocation.city}, ${primaryLocation.state}`
      : "N/A",
    image: org.profileInfo?.profileImage || null,
    rating: org.profileInfo?.rating || 0,
    coursesCount: courseCount,
    collegeType: org.organizationDetails?.collegeType || "N/A",
    rank: org.organizationDetails?.nirfRank || null,
    fees: org.organizationDetails?.feeRange || "N/A",
    examsAccepted:
      representativeOrgCourse.examsAccepted?.map((e) => e.name) || [],
    averagePackage: `Up to ${formatAmount(
      org.organizationDetails?.averagePackage
    )}`,
    followersCount: org.profileInfo?.followersCount || 0,
    featured: org.profileInfo?.featured || false,
    publicUrl: org.profileInfo?.publicUrl || org._id.toString(),
    saved: false,
  };
};

// --- MAIN SEARCH LOGIC (REFACTORED) ---

const getSearch = async (req) => {
  try {
    const { search, filter = {} } = req;

    // ✅ **FIX:** Always search for the term in BOTH courses and colleges
    const [coursesResult, collegesResult] = await Promise.all([
      getCourseByQuery(search, filter),
      getCollegesByQuery(search, filter),
    ]);

    // Sanitize all potential results
    let allExactCourses = coursesResult.exactMatch.map(sanitizeCourseData);
    let allRelatedCourses = coursesResult.relatedMatch.map(sanitizeCourseData);

    let allExactCollegeDocs = collegesResult.exactMatch;
    let allRelatedCollegeDocs = collegesResult.relatedMatch;

    // Cross-pollinate results: if a course is found, its college becomes a related result.
    const collegesFromCourseSearch = [
      ...coursesResult.exactMatch,
      ...coursesResult.relatedMatch,
    ];
    allRelatedCollegeDocs.push(...collegesFromCourseSearch);

    // If a college is found, its courses become related results.
    const collegeIdsFromCollegeSearch = [
      ...collegesResult.exactMatch,
      ...collegesResult.relatedMatch,
    ].map((c) => c.organizationId._id);
    if (collegeIdsFromCollegeSearch.length > 0) {
      const coursesFromColleges = await getCoursesByCollegeIds(
        collegeIdsFromCollegeSearch
      );
      allRelatedCourses.push(...coursesFromColleges);
    }

    // Process all found colleges to add course counts and sanitize
    const [exactCollegeData, relatedCollegeData] = await processCollegeResults(
      [...allExactCollegeDocs, ...allRelatedCollegeDocs],
      allExactCollegeDocs
    );

    // Final de-duplication and filtering
    const deduplicate = (arr) =>
      arr.filter((v, i, a) => v && a.findIndex((t) => t.id === v.id) === i);

    let finalExactCourses = deduplicate(allExactCourses);
    let finalExactColleges = deduplicate(exactCollegeData);

    const exactCourseIds = new Set(finalExactCourses.map((c) => c.id));
    const exactCollegeIds = new Set(finalExactColleges.map((c) => c.id));

    let finalRelatedCourses = deduplicate(allRelatedCourses).filter(
      (c) => !exactCourseIds.has(c.id)
    );
    let finalRelatedColleges = deduplicate(relatedCollegeData).filter(
      (c) => !exactCollegeIds.has(c.id)
    );

    // Generate filters based on the raw search term for a complete list
    const allPotentialMatches = await getAllOrgCoursesBySearch(search);
    const availableFilters = await generateFilters(allPotentialMatches);

    return {
      message: "Search Results Fetched Successfully",
      data: {
        exactMatch: [
          { type: "course", data: finalExactCourses },
          { type: "college", data: finalExactColleges },
        ],
        relatedMatch: [
          { type: "course", data: finalRelatedCourses },
          { type: "college", data: finalRelatedColleges },
        ],
        filters: availableFilters,
      },
    };
  } catch (error) {
    console.error("Error in getSearch:", error);
    throw error;
  }
};

// --- REMAINING HELPERS ---

const processCollegeResults = async (
  allCollegeOrgCourses,
  exactCollegeOrgCourses
) => {
  if (allCollegeOrgCourses.length === 0) return [[], []];
  const allCollegeIds = [
    ...new Set(allCollegeOrgCourses.map((c) => c.organizationId._id)),
  ];
  const exactCollegeIdsSet = new Set(
    exactCollegeOrgCourses.map((c) => c.organizationId._id.toString())
  );

  const courseCounts = await OrganizationCourse.aggregate([
    { $match: { organizationId: { $in: allCollegeIds } } },
    { $group: { _id: "$organizationId", count: { $sum: 1 } } },
  ]);
  const courseCountMap = new Map(
    courseCounts.map((item) => [item._id.toString(), item.count])
  );

  const uniqueCollegesMap = new Map();
  allCollegeOrgCourses.forEach((oc) => {
    const orgId = oc.organizationId._id.toString();
    if (!uniqueCollegesMap.has(orgId)) uniqueCollegesMap.set(orgId, oc);
  });

  const exactCollegeData = [],
    relatedCollegeData = [];
  for (const [orgId, repOrgCourse] of uniqueCollegesMap.entries()) {
    const count = courseCountMap.get(orgId) || 0;
    const collegeData = sanitizeCollegeData(
      repOrgCourse.organizationId,
      count,
      repOrgCourse
    );
    if (exactCollegeIdsSet.has(orgId)) {
      exactCollegeData.push(collegeData);
    } else {
      relatedCollegeData.push(collegeData);
    }
  }
  return [exactCollegeData, relatedCollegeData];
};

const getCoursesByCollegeIds = async (collegeIds) => {
  if (!collegeIds || collegeIds.length === 0) return [];
  return OrganizationCourse.find({ organizationId: { $in: collegeIds } })
    .populate("courseId", "name")
    .populate("organizationId")
    .populate("examsAccepted", "name")
    .then((courses) => courses.map(sanitizeCourseData));
};

const getAllOrgCoursesBySearch = async (searchTerm) => {
  const courseIds = await Course.find({
    name: { $regex: searchTerm, $options: "i" },
  }).select("_id");
  const orgIds = await Organization.find({
    "profileInfo.organizationName": { $regex: searchTerm, $options: "i" },
  }).select("_id");
  return OrganizationCourse.find({
    $or: [
      { courseId: { $in: courseIds.map((c) => c._id) } },
      { organizationId: { $in: orgIds.map((o) => o._id) } },
    ],
  })
    .populate("courseId", "name level")
    .populate("organizationId")
    .populate("examsAccepted", "name")
    .lean();
};

const generateFilters = async (organizationCourses) => {
  if (!organizationCourses || organizationCourses.length === 0) return {};
  const locations = new Set(),
    studyModes = new Set(),
    courseLevels = new Set(),
    examsSet = new Map();
  organizationCourses.forEach((oc) => {
    oc.organizationId?.locations?.forEach(
      (loc) => loc.city && locations.add(loc.city)
    );
    oc.studyMode && studyModes.add(oc.studyMode);
    oc.courseId?.level && courseLevels.add(oc.courseId.level);
    oc.examsAccepted?.forEach(
      (exam) =>
        exam &&
        !examsSet.has(exam._id.toString()) &&
        examsSet.set(exam._id.toString(), exam.name)
    );
  });
  return {
    location: [...locations].map((loc) => ({ value: loc, label: loc })),
    studyMode: [...studyModes].map((mode) => ({ value: mode, label: mode })),
    courseLevel: [...courseLevels].map((level) => ({
      value: level,
      label: level,
    })),
    examAccepted: [...examsSet.entries()].map(([value, label]) => ({
      value,
      label,
    })),
    totalFees: [
      { value: "0-50000", label: "Less than ₹50,000" },
      { value: "50001-100000", label: "₹50,000 - ₹1,00,000" },
      { value: "100001-200000", label: "₹1,00,000 - ₹2,00,000" },
      { value: "200001-", label: "More than ₹2,00,000" },
    ],
  };
};

const getSearchSuggestion = async (filter) => {
  try {
    const regex = new RegExp(filter, "i");
    const [courses, organizations] = await Promise.all([
      Course.find({ name: regex }),
      Organization.find({
        "profileInfo.organizationName": regex,
        isVerified: true,
      }),
    ]);
    const suggestions = [
      ...courses.map((course) => ({ type: "Course", name: course.name })),
      ...organizations.map((org) => ({
        type: "Organization",
        name: org.profileInfo.organizationName,
      })),
    ];
    return suggestions;
  } catch (error) {
    console.error("Error fetching search suggestions:", error);
    throw error;
  }
};

module.exports = { getSearch, getSearchSuggestion };
