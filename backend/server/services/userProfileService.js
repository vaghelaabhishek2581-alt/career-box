const logger = require("../utils/logger");
const userProfileHelper = require("../helpers/userProfileHelper");

const postAccountAppearance = async (preferenceData, userId) => {
  try {
    const lead = await userProfileHelper.createAccountAppearance(
      preferenceData,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Account Appearance failed: ${error.message}`);
    throw new Error(`Preference Account Appearance failed: ${error.message}`);
  }
};

const postProfileInformation = async (profileInformationData, userId) => {
  try {
    const lead = await userProfileHelper.createProfileInformation(
      profileInformationData,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Profile Information failed: ${error.message}`);
    throw new Error(`Preference Profile Information failed: ${error.message}`);
  }
};
const postProfessionalDetails = async (professionalDetailsData, userId) => {
  try {
    const lead = await userProfileHelper.createProfessionalDetails(
      professionalDetailsData,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Professional Details failed: ${error.message}`);
    throw new Error(
      `Preference  Professional Details failed: ${error.message}`
    );
  }
};
const postPreferencesInfo = async (preferencesInfoData, userId) => {
  try {
    const lead = await userProfileHelper.createPreferencesInfo(
      preferencesInfoData,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Info failed: ${error.message}`);
    throw new Error(`Preference Info failed: ${error.message}`);
  }
};
const postAccountStatus = async (accountStatusData, userId) => {
  try {
    const lead = await userProfileHelper.createAccountStatus(
      accountStatusData,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Account Status failed: ${error.message}`);
    throw new Error(`Preference Account Status failed: ${error.message}`);
  }
};
const postAccountManagement = async (accountManagementData, userId) => {
  try {
    const lead = await userProfileHelper.createAccountManagement(
      accountManagementData,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Account Management failed: ${error.message}`);
    throw new Error(`Preference Account Management failed: ${error.message}`);
  }
};

const addEducationDetails = async (userId, data) => {
  try {
    return await userProfileHelper.addEducationDetails(userId, data);
  } catch (error) {
    console.error(`Service Error - Add Education Details: ${error.message}`);
    throw new Error("Failed to add education details.");
  }
};

const getEducationDetails = async (userId) => {
  try {
    return await userProfileHelper.getEducationDetails(userId);
  } catch (error) {
    console.error(`Service Error - Get Education Details: ${error.message}`);
    throw new Error("Failed to fetch education details.");
  }
};

const updateEducationDetails = async (userId, educationId, data) => {
  try {
    return await userProfileHelper.updateEducationDetails(
      userId,
      educationId,
      data
    );
  } catch (error) {
    console.error(`Service Error - Update Education Details: ${error.message}`);
    throw new Error("Failed to update education details.");
  }
};

const deleteEducationDetails = async (userId, educationId) => {
  try {
    return await userProfileHelper.deleteEducationDetails(userId, educationId);
  } catch (error) {
    console.error(`Service Error - Delete Education Details: ${error.message}`);
    throw new Error("Failed to delete education details.");
  }
};

const addWorkExperience = async (data, userId) => {
  try {
    const lead = await userProfileHelper.addWorkExperience(data, userId);
    return lead;
  } catch (error) {
    logger.info(`Adding Work Experience failed: ${error.message}`);
    throw new Error(`Adding Work Experience failed: ${error.message}`);
  }
};

const getWorkExperiences = async (userId) => {
  try {
    const lead = await userProfileHelper.getWorkExperiences(userId);
    return lead;
  } catch (error) {
    logger.info(`Fetching Work Experiences failed: ${error.message}`);
    throw new Error(`Fetching Work Experiences failed: ${error.message}`);
  }
};

const updateWorkExperience = async (data, userId, experienceId) => {
  try {
    console.log("data", data, "userId", userId, "experienceId", experienceId);
    const lead = await userProfileHelper.updateWorkExperience(
      data,
      userId,
      experienceId
    );
    return lead;
  } catch (error) {
    logger.info(`Updating Work Experience failed: ${error.message}`);
    throw new Error(`Updating Work Experience failed: ${error.message}`);
  }
};

const updateWorkExperiencePosition = async (
  data,
  userId,
  experienceId,
  positionId
) => {
  try {
    const lead = await userProfileHelper.updateWorkExperiencePosition(
      data,
      userId,
      experienceId,
      positionId
    );
    return lead;
  } catch (error) {
    logger.info(`Updating Work Experience Position failed: ${error.message}`);
    throw new Error(
      `Updating Work Experience Position failed: ${error.message}`
    );
  }
};

const deleteWorkExperience = async (userId, experienceId) => {
  try {
    const lead = await userProfileHelper.deleteWorkExperience(
      userId,
      experienceId
    );
    return lead;
  } catch (error) {
    logger.info(`Deleting Work Experience failed: ${error.message}`);
    throw new Error(`Deleting Work Experience failed: ${error.message}`);
  }
};
const deleteWorkExperiencePosition = async (
  userId,
  experienceId,
  positionId
) => {
  try {
    const updatedExperience =
      await userProfileHelper.deleteWorkExperiencePosition(
        userId,
        experienceId,
        positionId
      );
    return updatedExperience;
  } catch (error) {
    logger.info(`Deleting Work Experience Position failed: ${error.message}`);
    throw new Error(
      `Deleting Work Experience Position failed: ${error.message}`
    );
  }
};

const addOrUpdateProfessionalSkills = async (data, userId) => {
  try {
    const lead = await userProfileHelper.addOrUpdateProfessionalSkills(
      data,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Account Management failed: ${error.message}`);
    throw new Error(`Preference Account Management failed: ${error.message}`);
  }
};

const addBasicInfo = async (userId, basicProfile) => {
  try {
    return await userProfileHelper.addBasicInfo(userId, basicProfile);
  } catch (error) {
    throw new Error(`Adding Basic Info failed: ${error.message}`);
  }
};

const getBasicInfo = async (userId) => {
  try {
    return await userProfileHelper.getBasicInfo(userId);
  } catch (error) {
    throw new Error(`Fetching Basic Info failed: ${error.message}`);
  }
};

const updateBasicInfo = async (userId, basicInfoId, basicProfile) => {
  try {
    return await userProfileHelper.updateBasicInfo(
      userId,
      basicInfoId,
      basicProfile
    );
  } catch (error) {
    throw new Error(`Updating Basic Info failed: ${error.message}`);
  }
};

const deleteBasicInfo = async (userId, basicInfoId) => {
  try {
    return await userProfileHelper.deleteBasicInfo(userId, basicInfoId);
  } catch (error) {
    throw new Error(`Deleting Basic Info failed: ${error.message}`);
  }
};

const addOrUpdateContactInformation = async (data, userId) => {
  try {
    const lead = await userProfileHelper.addOrUpdateContactInformation(
      data,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Account Management failed: ${error.message}`);
    throw new Error(`Preference Account Management failed: ${error.message}`);
  }
};

const addOrUpdateIndustryPosition = async (data, userId) => {
  try {
    const lead = await userProfileHelper.addOrUpdateIndustryPosition(
      data,
      userId
    );
    return lead;
  } catch (error) {
    logger.info(`Preference Account Management failed: ${error.message}`);
    throw new Error(`Preference Account Management failed: ${error.message}`);
  }
};

const getProfileData = async (userId) => {
  try {
    const lead = await userProfileHelper.findPreferencesDetails(userId);
    return lead;
  } catch (error) {
    logger.info(`Preference Account Management failed: ${error.message}`);
    throw new Error(`Preference Account Management failed: ${error.message}`);
  }
};

const saveProfileImage = async (userId, file) => {
  try {
    const lead = await userProfileHelper.saveProfileImage(userId, file);
    return lead;
  } catch (error) {
    logger.info(`Preference Account Management failed: ${error.message}`);
    throw new Error(`Preference Account Management failed: ${error.message}`);
  }
};

const saveCovereImage = async (userId, file) => {
  try {
    const lead = await userProfileHelper.saveCovereImage(userId, file);
    return lead;
  } catch (error) {
    logger.info(`Preference Account Management failed: ${error.message}`);
    throw new Error(`Preference Account Management failed: ${error.message}`);
  }
};

const addLanguage = async (userId, language) => {
  try {
    const lead = await userProfileHelper.addLanguage(userId, language);
    return lead;
  } catch (error) {
    logger.info(`Adding Language failed: ${error.message}`);
    throw new Error(`Adding Language failed: ${error.message}`);
  }
};
const getLanguages = async (userId) => {
  try {
    const languages = await userProfileHelper.getLanguages(userId);
    return languages;
  } catch (error) {
    logger.info(`Fetching Languages failed: ${error.message}`);
    throw new Error(`Fetching Languages failed: ${error.message}`);
  }
};

const updateLanguage = async (userId, languageId, data) => {
  try {
    const updatedLanguage = await userProfileHelper.updateLanguage(
      userId,
      languageId,
      data
    );
    return updatedLanguage;
  } catch (error) {
    logger.info(`Updating Language failed: ${error.message}`);
    throw new Error(`Updating Language failed: ${error.message}`);
  }
};

const deleteLanguage = async (userId, languageId) => {
  try {
    const result = await userProfileHelper.deleteLanguage(userId, languageId);
    return result;
  } catch (error) {
    logger.info(`Deleting Language failed: ${error.message}`);
    throw new Error(`Deleting Language failed: ${error.message}`);
  }
};

const addEligibility = async (userId, data) => {
  try {
    const eligibility = await userProfileHelper.addEligibility(userId, data);
    return eligibility;
  } catch (error) {
    logger.info(`Adding Eligibility failed: ${error.message}`);
    throw new Error(`Adding Eligibility failed: ${error.message}`);
  }
};

const getEligibility = async (userId) => {
  try {
    const eligibility = await userProfileHelper.getEligibility(userId);
    return eligibility;
  } catch (error) {
    logger.info(`Fetching Eligibility failed: ${error.message}`);
    throw new Error(`Fetching Eligibility failed: ${error.message}`);
  }
};

module.exports = {
  postAccountAppearance,
  postProfileInformation,
  postProfessionalDetails,
  postPreferencesInfo,
  postAccountStatus,
  postAccountManagement,
  addWorkExperience,
  getWorkExperiences,
  updateWorkExperience,
  updateWorkExperiencePosition,
  deleteWorkExperience,
  addOrUpdateProfessionalSkills,
  addOrUpdateContactInformation,
  addOrUpdateIndustryPosition,
  getProfileData,
  saveProfileImage,
  saveCovereImage,
  addEducationDetails,
  getEducationDetails,
  updateEducationDetails,
  deleteEducationDetails,
  addLanguage,
  getLanguages,
  updateLanguage,
  deleteLanguage,
  addBasicInfo,
  getBasicInfo,
  updateBasicInfo,
  deleteBasicInfo,
  deleteWorkExperiencePosition,
  addEligibility,
  getEligibility,
};
