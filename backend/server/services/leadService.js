const logger = require("../utils/logger");
const leadHelper = require("../helpers/leadHelper");

const postLead = async (leadData) => {
  try {
    const lead = await leadHelper.createLead(leadData);
    return lead;
  } catch (error) {
    logger.info(`Lead processing failed: ${error.message}`);
    throw new Error(`${error.message}`);
  }
};

const applyToCourses = async (leadData) => {
  try {
    const lead = await leadHelper.applyToCourseByUser(leadData);
    return lead;
  } catch (error) {
    logger.error(`Lead processing failed: ${error.message}`);
    throw new Error(error.message);
  }
};

module.exports = {
  postLead,
  applyToCourses,
};
