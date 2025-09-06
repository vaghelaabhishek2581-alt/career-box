const logger = require("../utils/logger");
const instituteHelper = require("../helpers/institute.helper");

const postInquiry = async (inquiryData) => {
  try {
    const inquiry = await instituteHelper.createInquiry(inquiryData);
    if (!inquiry) {
      throw new Error("Inquiry submission failed");
    }
    return {
      success: true,
      message: "Inquiry submitted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};
const getOrganizationStats = async () => {
  try {
    return await instituteHelper.getOrganizationStats();
  } catch (error) {
    throw new Error(`Error retrieving organization stats: ${error.message}`);
  }
};


const getAllLead = async (filters, paginationOptions) => {
  try {
    const lead = await instituteHelper.getAllLead(filters, paginationOptions);
    return lead;
  } catch (error) {
    logger.info(`Lead retrieval failed: ${error.message}`);
    throw new Error(`Lead retrieval failed: ${error.message}`);
  }
};

const createCourse = async (data, userId) => {
  try {
    const course = await instituteHelper.createCourse(data, userId);
    return course;
  } catch (error) {
    logger.info(`Course creation failed: ${error.message}`);
    throw new Error(`Course creation failed: ${error.message}`);
  }
};

const getCourseByInstituteId = async (instituteId) => {
  try {
    const course = await instituteHelper.getCourseByInstituteId(instituteId);
    return course;
  } catch (error) {
    logger.info(`Course creation failed: ${error.message}`);
    throw new Error(`Course creation failed: ${error.message}`);
  }
};

const getCourseById = async (id) => {
  try {
    const course = await instituteHelper.getCourseById(id);
    return course;
  } catch (error) {
    logger.info(`Course retrieval failed: ${error.message}`);
    throw new Error(`Course retrieval failed: ${error.message}`);
  }
};

const getAllUniversityProfiles = async () => {
  try {
    const inquiry = await instituteHelper.getAllUniversityProfiles();
    return inquiry;
  } catch (error) {
    logger.info(`Inquiry processing failed: ${error.message}`);
    throw new Error(`Inquiry processing failed: ${error.message}`);
  }
};

const verifyInstituteProfile = async (inquiryData) => {
  try {
    const inquiry = await instituteHelper.verifyInstituteProfile(inquiryData);
    return inquiry;
  } catch (error) {
    logger.info(`Inquiry processing failed: ${error.message}`);
    throw new Error(`Inquiry processing failed: ${error.message}`);
  }
};

const addInstituteByAdmin = async (instituteData) => {
  try {
    const institute = await instituteHelper.addInstituteByAdmin(instituteData);
    return institute;
  } catch (error) {
    throw new Error(`Error adding institute by admin: ${error.message}`);
  }
};
module.exports = {
  getAllLead,
  getOrganizationStats,
  postInquiry,
  getAllUniversityProfiles,
  verifyInstituteProfile,
  createCourse,
  getCourseById,
  getCourseByInstituteId,
  addInstituteByAdmin,
};
