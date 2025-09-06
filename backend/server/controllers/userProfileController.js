const { uploadProfileImageInS3 } = require("../helpers/multimedia/multimedia");
const { uploadCoverImageInS3 } = require("../helpers/multimedia/multimedia");
const path = require("path");
const userProfileService = require("../services/userProfileService");
const createAccountAppearance = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.postAccountAppearance(data, userId);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createProfileInformation = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.postProfileInformation(
      data,
      userId
    );
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createProfessionalDetails = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.postProfessionalDetails(
      data,
      userId
    );
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createPreferencesInfo = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.postPreferencesInfo(data, userId);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createAccountStatus = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.postAccountStatus(data, userId);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createAccountManagement = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.postAccountManagement(data, userId);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addEducationDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = req.body;
    const result = await userProfileService.addEducationDetails(userId, data);
    res.status(201).json(result);
  } catch (error) {
    console.error(`Error adding education details: ${error.message}`);
    res.status(500).json({ message: error.message });
  }
};

const getEducationDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await userProfileService.getEducationDetails(userId);
    res.status(200).json(result);
  } catch (error) {
    console.error(`Error fetching education details: ${error.message}`);
    res.status(500).json({ message: error.message });
  }
};

const updateEducationDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = req.body;
    const educationId = req.params.educationId;
    const result = await userProfileService.updateEducationDetails(
      userId,
      educationId,
      data
    );
    res.status(200).json(result);
  } catch (error) {
    console.error(`Error updating education details: ${error.message}`);
    res.status(500).json({ message: error.message });
  }
};

const deleteEducationDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const educationId = req.params.educationId;
    await userProfileService.deleteEducationDetails(userId, educationId);
    res.status(200).json({ message: "Education details deleted successfully" });
  } catch (error) {
    console.error(`Error deleting education details: ${error.message}`);
    res.status(500).json({ message: error.message });
  }
};

const addEligibility = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = req.body;
    const result = await userProfileService.addEligibility(userId, data);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getEligibility = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await userProfileService.getEligibility(userId);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const addWorkExperience = async (req, res) => {
  try {
    const userId = req.user.id;
    const data = req.body;
    console.log("data", data);
    const result = await userProfileService.addWorkExperience(userId, data);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getWorkExperiences = async (req, res) => {
  try {
    const userId = req.user.id;
    const experiences = await userProfileService.getWorkExperiences(userId);
    res.status(200).json(experiences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateWorkExperience = async (req, res) => {
  try {
    const { experienceId } = req.params;
    const userId = req.user.id;
    const data = req.body;
    console.log("data", data, "userId", userId, "experienceId", experienceId);

    const updatedExperience = await userProfileService.updateWorkExperience(
      userId,
      experienceId,
      data
    );
    res.status(200).json(updatedExperience);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateWorkExperiencePosition = async (req, res) => {
  try {
    const { experienceId, positionId } = req.params;
    const userId = req.user.id;
    const data = req.body;
    const updatedPosition =
      await userProfileService.updateWorkExperiencePosition(
        userId,
        experienceId,
        positionId,
        data
      );
    res.status(200).json(updatedPosition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteWorkExperience = async (req, res) => {
  try {
    const { experienceId } = req.params;
    const userId = req.user.id;
    await userProfileService.deleteWorkExperience(userId, experienceId);
    res.status(200).json({ message: "Work experience deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const deleteWorkExperiencePosition = async (req, res) => {
  try {
    const { experienceId, positionId } = req.params;
    const userId = req.user.id;

    const result = await userProfileService.deleteWorkExperiencePosition(
      userId,
      experienceId,
      positionId
    );

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addOrUpdateProfessionalSkills = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.addOrUpdateProfessionalSkills(
      data,
      userId
    );
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addBasicInfo = async (req, res) => {
  try {
    const userId = req.user.id;
    const { basicProfile } = req.body;
    if (!basicProfile)
      return res.status(400).json({ message: "Invalid input data" });

    const result = await userProfileService.addBasicInfo(userId, basicProfile);
    return res.status(200).json(result);
  } catch (error) {
    console.error("Error adding basic info:", error.message);
    return res.status(500).json({ message: "Failed to add basic info" });
  }
};

const getBasicInfo = async (req, res) => {
  try {
    const userId = req.user.id;
    const result = await userProfileService.getBasicInfo(userId);
    return res.status(200).json({ data: result });
  } catch (error) {
    console.error("Error fetching basic info:", error.message);
    return res.status(500).json({ message: "Failed to fetch basic info" });
  }
};

const updateBasicInfo = async (req, res) => {
  try {
    const userId = req.user.id;
    const { basicInfoId } = req.params;
    const { basicProfile } = req.body;
    if (!basicProfile)
      return res.status(400).json({ message: "Invalid input data" });

    const result = await userProfileService.updateBasicInfo(
      userId,
      basicInfoId,
      basicProfile
    );
    return res.status(200).json(result);
  } catch (error) {
    console.error("Error updating basic info:", error.message);
    return res.status(500).json({ message: "Failed to update basic info" });
  }
};

const deleteBasicInfo = async (req, res) => {
  try {
    const userId = req.user.id;
    const { basicInfoId } = req.params;
    const result = await userProfileService.deleteBasicInfo(
      userId,
      basicInfoId
    );
    return res
      .status(200)
      .json({ message: "Basic info deleted successfully", data: result });
  } catch (error) {
    console.error("Error deleting basic info:", error.message);
    return res.status(500).json({ message: "Failed to delete basic info" });
  }
};

const addOrUpdateContactInformation = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.addOrUpdateContactInformation(
      data,
      userId
    );
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addOrUpdateIndustryPosition = async (req, res) => {
  try {
    const data = req.body;
    const userId = req.user.id;
    const result = await userProfileService.addOrUpdateIndustryPosition(
      data,
      userId
    );
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getProfileData = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("userId", userId);
    const result = await userProfileService.getProfileData(userId);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const uploadProfileImage = async (req, res) => {
  try {
    const userId = req.user.id;
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const filePath = await uploadProfileImageInS3(req.file, userId);
    console.log(req.file);
    const result = await userProfileService.saveProfileImage(userId, filePath);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const uploadCoverImage = async (req, res) => {
  try {
    const userId = req.user.id;
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const filePath = await uploadCoverImageInS3(req.file, userId);
    const result = await userProfileService.saveCovereImage(userId, filePath);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addLanguage = async (req, res) => {
  try {
    console.log("Received request to add language:", req.body);
    const { perferLanguages } = req.body;
    const userId = req.user.id;
    const result = await userProfileService.addLanguage(
      userId,
      perferLanguages
    );
    return res
      .status(201)
      .json({ message: "Language added successfully", data: result });
  } catch (error) {
    console.error("Error adding language:", error.message);
    return res.status(500).json({ message: "Failed to add language" });
  }
};

const getLanguages = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log("Fetching languages for user:", userId);
    const result = await userProfileService.getLanguages(userId);
    return res.status(200).json({ data: result });
  } catch (error) {
    console.error("Error fetching languages:", error.message);
    return res.status(500).json({ message: "Failed to fetch languages" });
  }
};

const updateLanguage = async (req, res) => {
  try {
    console.log("Received request to update language:", req.body);

    const { languageId } = req.params;
    const updatedData = req.body;
    const userId = req.user.id;
    const result = await userProfileService.updateLanguage(
      userId,
      languageId,
      updatedData
    );
    return res
      .status(200)
      .json({ message: "Language updated successfully", data: result });
  } catch (error) {
    console.error("Error updating language:", error.message);
    return res.status(500).json({ message: "Failed to update language" });
  }
};

const deleteLanguage = async (req, res) => {
  try {
    const { languageId } = req.params;
    const userId = req.user.id;
    const result = await userProfileService.deleteLanguage(userId, languageId);
    return res
      .status(200)
      .json({ message: "Language deleted successfully", data: result });
  } catch (error) {
    console.error("Error deleting language:", error.message);
    return res.status(500).json({ message: "Failed to delete language" });
  }
};

module.exports = {
  createAccountAppearance,
  createProfileInformation,
  createProfessionalDetails,
  createPreferencesInfo,
  createAccountStatus,
  createAccountManagement,
  addWorkExperience,
  getWorkExperiences,
  updateWorkExperience,
  deleteWorkExperience,
  addOrUpdateProfessionalSkills,
  addOrUpdateContactInformation,
  addOrUpdateIndustryPosition,
  getProfileData,
  uploadProfileImage,
  uploadCoverImage,
  addEducationDetails,
  getEducationDetails,
  updateEducationDetails,
  updateWorkExperiencePosition,
  deleteWorkExperiencePosition,
  deleteEducationDetails,
  addLanguage,
  getLanguages,
  updateLanguage,
  deleteLanguage,
  addBasicInfo,
  getBasicInfo,
  updateBasicInfo,
  deleteBasicInfo,
  addEligibility,
  getEligibility,
};
