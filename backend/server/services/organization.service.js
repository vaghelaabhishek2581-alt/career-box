const logger = require("../utils/logger");
const organizationHelper = require("../helpers/organization.helper");

const createBusinessProfile = async (businessData) => {
  try {
    const businessInquiry = await organizationHelper.createBusinessProfile(
      businessData
    );
    return businessInquiry;
  } catch (error) {
    logger.info(`Business Inquiry processing failed: ${error.message}`);
    throw new Error(`Business Inquiry processing failed: ${error.message}`);
  }
};

const addBusinessByAdmin = async (businessData) => {
  try {
    return await organizationHelper.addBusinessByAdmin(businessData);
  } catch (error) {
    throw new Error(`Error adding business by admin: ${error.message}`);
  }
};

const getAllBusinessProfiles = async (query) => {
  try {
    return await organizationHelper.fetchAllProfiles(query);
  } catch (error) {
    throw new Error(`Error retrieving business profiles: ${error.message}`);
  }
};

const getOrganizationStats = async () => {
  try {
    return await organizationHelper.getOrganizationStats();
  } catch (error) {
    throw new Error(`Error retrieving organization stats: ${error.message}`);
  }
};

const verifyBusinessProfile = async (businessId) => {
  try {
    const data = await organizationHelper.verifyBusinessProfile(businessId);
    return data;
  } catch (error) {
    throw new Error(`Error Verifying Business Profile: ${error.message}`);
  }
};

module.exports = {
  createBusinessProfile,
  addBusinessByAdmin,
  getAllBusinessProfiles,
  verifyBusinessProfile,
  getOrganizationStats,
};
