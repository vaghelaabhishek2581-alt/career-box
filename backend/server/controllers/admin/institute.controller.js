const instituteService = require("../../services/Institute.service");

const getAllUniversityProfiles = async (req, res) => {
  try {
    const profiles = await instituteService.getAllUniversityProfiles();

    if (!profiles.length) {
      return res
        .status(404)
        .json({ success: false, message: "No university profiles found" });
    }

    res.status(200).json({
      success: true,
      message: "University profiles retrieved successfully",
      data: profiles,
    });
  } catch (error) {
    console.error("Error fetching university profiles:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const getOrganizationStats = async (req, res) => {
  try {
    const stats = await instituteService.getOrganizationStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    console.error("Error fetching organization stats:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const addCourse = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user?.id; // Optional if needed for audit logging

    const result = await instituteService.createCourse(data, userId);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await instituteService.getCourseById(id);

    res.status(200).json({
      success: true,
      message: result
        ? "Course details fetched successfully"
        : "No course found with this ID",
      data: result || [],
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server Error", error: error.message });
  }
};

const getCourseByInstituteId = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await instituteService.getCourseByInstituteId(id);

    res.status(200).json({
      success: true,
      message: result
        ? "Courses fetched successfully"
        : "No course found with this InstituteId",
      course: result || [],
    });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Server Error", error: error.message });
  }
};

const verifyInstituteProfile = async (req, res) => {
  try {
    const { universityId } = req.params;

    if (!universityId) {
      return res
        .status(400)
        .json({ success: false, message: "University ID is required" });
    }

    const updatedProfile = await instituteService.verifyInstituteProfile(
      universityId
    );

    res.status(200).json({
      success: true,
      message: "University profile verified successfully",
      data: updatedProfile,
    });
  } catch (error) {
    console.error("Error verifying university profile:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAllLead = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, organizationId, courseId } = req.query;

    const filters = {};
    if (status) filters.status = status;
    if (organizationId) filters.organizationId = organizationId;
    if (courseId) filters['organizationCourseId.courseId'] = courseId;

    const paginationOptions = {
      page: parseInt(page),
      limit: parseInt(limit)
    };

    const response = await instituteService.getAllLead(filters, paginationOptions);
    res.status(200).json({ success: true, data: response });
  } catch (error) {
    console.log(`Error fetching all lead: ${error.message}`);
    res.status(500).json({ success: false, message: "Failed to fetch all lead", error: error.message });  
  }
};

const addInstituteByAdmin = async (req, res) => {
  try {
    const instituteData = req.body;
    const institute = await instituteService.addInstituteByAdmin(instituteData);
    res.status(200).json({ success: true, data: institute });
  } catch (error) {
    console.error("Error adding institute by admin:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllUniversityProfiles,
  getAllLead,
  getOrganizationStats,
  verifyInstituteProfile,
  addCourse,
  getCourseById,
  getCourseByInstituteId,
  addInstituteByAdmin,
};
