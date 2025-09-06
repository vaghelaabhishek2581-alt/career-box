const model = require("../models");

const createLead = async (leadData) => {
  try {
    const existingProfile = await model.generalInquiry.findOne({ email: leadData.email });
    if (existingProfile) {
      return existingProfile;
    }
    const newProfile = new model.generalInquiry(leadData);
    await newProfile.save();
    return newProfile;
  } catch (error) {
    throw new Error(`${error.message}`);
  }
};

const applyToCourseByUser = async (leadData) => {
  try {
    const orgCourse = await model.OrganizationCourse.findById(leadData.organizationCourseId);
    if (!orgCourse) {
      throw new Error("Invalid course ID");
    }

    // Check for existing lead
    const existingLead = await model.Lead.findOne({
      userId: leadData.userId,
      organizationCourseId: leadData.organizationCourseId
    });

    if (existingLead) {
      // Already applied
      return {
        alreadyApplied: true,
        lead: existingLead
      };
    }

    // New application
    const lead = new model.Lead({
      ...leadData,
      organizationId: orgCourse.organizationId
    });

    await lead.save();

    return {
      alreadyApplied: false,
      lead
    };
  } catch (error) {
    throw new Error(error.message);
  }
};
module.exports = {
  createLead,
  applyToCourseByUser,
};
