const model = require("../models");

const findPreferencesDetails = async (userId) => {
  try {
    const preferences = await model.userProfile.findOne({
      userId,
    });
    console.log(preferences);
    return preferences;
  } catch (error) {
    console.log(`Error while finding Preferences profileDetails`, error);
    throw error;
  }
};

const saveCovereImage = async (userId, filePath) => {
  try {
    const updatedProfile = await model.userProfile.findOneAndUpdate(
      { userId },
      { $set: { coverImage: filePath } },
      { new: true, upsert: true }
    );

    return updatedProfile;
  } catch (error) {
    console.log(`Profile Image Upload Failed: ${error.message}`);
    throw new Error(`Profile Image Upload Failed: ${error.message}`);
  }
};

const saveProfileImage = async (userId, filePath) => {
  try {
    const updatedProfile = await model.userProfile.findOneAndUpdate(
      { userId },
      { $set: { profileImage: filePath } },
      { new: true, upsert: true }
    );

    return updatedProfile;
  } catch (error) {
    console.log(`Profile Image Upload Failed: ${error.message}`);
    throw new Error(`Profile Image Upload Failed: ${error.message}`);
  }
};

const createAccountAppearance = async (preferenceData, userId) => {
  try {
    const existingProfile = await findPreferencesDetails(userId);

    if (existingProfile) {
      const updatedProfile = await model.userProfile.findOneAndUpdate(
        { userId },
        { $set: { appearance: preferenceData } },
        { new: true } // Return the updated document
      );
      return updatedProfile;
    } else {
      // Create new record if not exists
      const newProfile = new model.userProfile({
        appearance: preferenceData,
        userId, // Ensure userId is stored
      });

      await newProfile.save();
      return newProfile;
    }
  } catch (error) {
    throw new Error(`Error creating Account Appearance: ${error.message}`);
  }
};

const createProfileInformation = async (profileInformationData, userId) => {
  try {
    const existingProfileInformation = await findPreferencesDetails(userId);

    if (existingProfileInformation) {
      const updatedProfileInformation =
        await model.userProfile.findOneAndUpdate(
          { userId },
          { $set: { profileInformation: profileInformationData } },
          { new: true } // Return the updated document
        );
      return updatedProfileInformation;
    } else {
      const newProfileInformation = new model.userProfile({
        profileInformation: profileInformationData,
        userId,
      });

      await newProfileInformation.save();
      return newProfileInformation;
    }
  } catch (error) {
    throw new Error(`Error creating Account Appearance: ${error.message}`);
  }
};
const createProfessionalDetails = async (professionalDetailsData, userId) => {
  try {
    const existingProfile = await findPreferencesDetails(userId);

    if (existingProfile) {
      const updatedProfile = await model.userProfile.findOneAndUpdate(
        { userId },
        { $set: { professionalDetails: professionalDetailsData } },
        { new: true }
      );
      return updatedProfile;
    } else {
      const newProfile = new model.userProfile({
        professionalDetails: professionalDetailsData,
        userId,
      });

      await newProfile.save();
      return newProfile;
    }
  } catch (error) {
    throw new Error(`Error creating Account Appearance: ${error.message}`);
  }
};
const createPreferencesInfo = async (preferencesInfoData, userId) => {
  try {
    const existingProfile = await findPreferencesDetails(userId);

    if (existingProfile) {
      const updatedProfile = await model.userProfile.findOneAndUpdate(
        { userId },
        { $set: { preferences: preferencesInfoData } },
        { new: true } // Return the updated document
      );
      return updatedProfile;
    } else {
      // Create new record if not exists
      const newProfile = new model.userProfile({
        preferences: preferencesInfoData,
        userId, // Ensure userId is stored
      });

      await newProfile.save();
      return newProfile;
    }
  } catch (error) {
    throw new Error(`Error creating Account Appearance: ${error.message}`);
  }
};
const createAccountStatus = async (accountStatusData, userId) => {
  try {
    const existingProfile = await findPreferencesDetails(userId);

    if (existingProfile) {
      const updatedProfile = await model.userProfile.findOneAndUpdate(
        { userId },
        { $set: { accountStatus: accountStatusData } },
        { new: true } // Return the updated document
      );
      return updatedProfile;
    } else {
      // Create new record if not exists
      const newProfile = new model.userProfile({
        accountStatus: accountStatusData,
        userId, // Ensure userId is stored
      });

      await newProfile.save();
      return newProfile;
    }
  } catch (error) {
    throw new Error(`Error creating Account Appearance: ${error.message}`);
  }
};
const createAccountManagement = async (accountManagementData, userId) => {
  try {
    const existingProfile = await findPreferencesDetails(userId);

    if (existingProfile) {
      const updatedProfile = await model.userProfile.findOneAndUpdate(
        { userId },
        { $set: { accountManagement: accountManagementData } },
        { new: true }
      );
      return updatedProfile;
    } else {
      const newProfile = new model.userProfile({
        accountManagement: accountManagementData,
        userId,
      });

      await newProfile.save();
      return newProfile;
    }
  } catch (error) {
    throw new Error(`Error creating Account Appearance: ${error.message}`);
  }
};

const addOrUpdateLanguages = async (data, userId) => {
  try {
    if (!userId || !Array.isArray(data.perferLanguages)) {
      throw new Error("Invalid input data");
    }
    console.log(data);
    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      { $set: { perferLanguages: data.perferLanguages } }, // Ensures full replacement
      { new: true, upsert: true }
    );

    console.log("Updated preferences:", updatedPreferences);
    return updatedPreferences;
  } catch (error) {
    console.error("Error updating preferred languages:", error);
    throw error;
  }
};

// const addOrUpdateLanguages = async (data, userId) => {
//   try {
//     console.log("Received data:", data);
//     console.log("Keys in data:", Object.keys(data));

//     if (!userId || !Array.isArray(data.perferLanguages)) {
//       throw new Error("Invalid input data");
//     }

//     // Convert `level` to `proficiency`
//     const formattedLanguages = data.perferLanguages.map(lang => ({
//       name: lang.name,
//       level: lang.level,
//     }));
//     const existingPreferences = await model.userProfile.findOne({  userId });
//     if (existingPreferences) {
//       const updatedPreferences = await model.userProfile.findOneAndUpdate(
//         {  userId },
//         { $set: { preferredLanguages: formattedLanguages } },
//         { new: true }
//       );
//       return updatedPreferences;
//     } else {
//       const newPreferences = new model.userProfile({
//          userId,
//         preferredLanguages: formattedLanguages,
//       });
//       await newPreferences.save();
//       console.log("New preferences created:", newPreferences);
//       return newPreferences;
//     }
//   } catch (error) {
//     console.error("Error updating preferred languages:", error);
//     throw error;
//   }
// };

const addEducationDetails = async (userId, data) => {
  try {
    if (!userId || !Array.isArray(data.educationDetails)) {
      throw new Error("Invalid input data");
    }

    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      {
        $push: {
          "professionalDetails.educationDetails": {
            $each: data.educationDetails,
          },
        },
      },
      { new: true, upsert: true }
    );

    return updatedPreferences;
  } catch (error) {
    console.error(`Database Error - Add Education Details: ${error.message}`);
    throw error;
  }
};

const getEducationDetails = async (userId) => {
  try {
    const userPreferences = await model.userProfile
      .findOne({
        userId,
      })
      .select("professionalDetails.educationDetails");

    return userPreferences?.professionalDetails?.educationDetails || [];
  } catch (error) {
    console.error(`Database Error - Get Education Details: ${error.message}`);
    throw error;
  }
};

const updateEducationDetails = async (userId, educationId, data) => {
  try {
    console.log("Received userId:", userId);
    console.log("Received educationId:", educationId);
    console.log("Received data:", data);

    const account = await model.userProfile.findOne({ userId });

    if (!account) {
      console.error("User account not found.");
      throw new Error("User account not found.");
    }

    console.log("Account found:", account._id);

    const educationIndex =
      account.professionalDetails.educationDetails.findIndex(
        (edu) => edu._id.toString() === educationId
      );

    console.log("Education Index:", educationIndex);

    if (educationIndex === -1) {
      console.error("Education details not found.");
      throw new Error("Education details not found.");
    }

    console.log(
      "Existing Education Data:",
      account.professionalDetails.educationDetails[educationIndex]
    );

    // Use `.set()` to properly update the subdocument
    account.professionalDetails.educationDetails.set(educationIndex, {
      ...account.professionalDetails.educationDetails[
        educationIndex
      ].toObject(), // Preserve existing fields
      ...data, // Apply updates
    });

    console.log(
      "Updated Education Data:",
      account.professionalDetails.educationDetails[educationIndex]
    );

    await account.save();

    console.log("Education details updated successfully.");
    return account.professionalDetails.educationDetails[educationIndex];
  } catch (error) {
    console.error("Error updating education details:", error.message);
    throw new Error(`Failed to update education details: ${error.message}`);
  }
};

const deleteEducationDetails = async (userId, educationId) => {
  try {
    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      {
        $pull: { "professionalDetails.educationDetails": { _id: educationId } },
      },
      { new: true }
    );

    return updatedPreferences;
  } catch (error) {
    console.error(
      `Database Error - Delete Education Details: ${error.message}`
    );
    throw error;
  }
};

const addOrUpdateProfessionalSkills = async (data, userId) => {
  try {
    if (!userId || !Array.isArray(data.professionalSkills)) {
      throw new Error("Invalid input data");
    }
    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      {
        $set: {
          "professionalDetails.professionalSkills": data.professionalSkills,
        },
      },
      { new: true, upsert: true }
    );
    console.log("Updated Education Details:", updatedPreferences);
    return updatedPreferences;
  } catch (error) {
    console.error("Error updating education details:", error);
    throw error;
  }
};

const addBasicInfo = async (userId, basicProfile) => {
  try {
    return await model.userProfile.findOneAndUpdate(
      { userId },
      { $set: { "profileInformation.basicProfile": basicProfile } },
      { new: true, upsert: true }
    );
  } catch (error) {
    throw error;
  }
};

const getBasicInfo = async (userId) => {
  try {
    const userPreferences = await model.userProfile
      .findOne({
        userId,
      })
      .select("profileInformation.basicProfile");
    return userPreferences?.profileInformation?.basicProfile || null;
  } catch (error) {
    throw error;
  }
};

const updateBasicInfo = async (userId, basicInfoId, basicProfile) => {
  try {
    return await model.userProfile.findOneAndUpdate(
      { userId, "profileInformation.basicProfile._id": basicInfoId },
      { $set: { "profileInformation.basicProfile": basicProfile } },
      { new: true }
    );
  } catch (error) {
    throw error;
  }
};

const deleteBasicInfo = async (userId, basicInfoId) => {
  try {
    return await model.userProfile.findOneAndUpdate(
      { userId },
      { $unset: { "profileInformation.basicProfile": "" } },
      { new: true }
    );
  } catch (error) {
    throw error;
  }
};

const addOrUpdateContactInformation = async (data, userId) => {
  try {
    if (!userId || !data.contactDetails) {
      throw new Error("Invalid input data");
    }

    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      { $set: { "profileInformation.contactDetails": data.contactDetails } },
      { new: true, upsert: true }
    );

    return updatedPreferences;
  } catch (error) {
    console.error("Error updating contact information:", error.message);
    throw new Error("Failed to update contact information.");
  }
};

const addOrUpdateIndustryPosition = async (data, userId) => {
  try {
    if (!userId || !data.industryPosition) {
      throw new Error("Invalid input data");
    }
    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      {
        $set: {
          "profileInformation.industryPosition": {
            currentPosition: data.industryPosition.currentPosition,
            industry: data.industryPosition.industry,
          },
          "profileInformation.basicProfile.professionalBadges":
            data.industryPosition.professionalBadges?.map((b) => ({
              value: b.badgeName,
            })),
          "profileInformation.basicProfile.interests":
            data.industryPosition.interests?.map((i) => ({
              value: i.interestName,
            })),
          "profileInformation.basicProfile.displayOnPublicProfile":
            data.industryPosition.displayOnPublicProfile,
        },
      },
      { new: true, upsert: true }
    );

    console.log("Updated Basic Info:", updatedPreferences);
    return updatedPreferences;
  } catch (error) {
    console.error("Error updating basic info:", error);
    throw error;
  }
};

const addWorkExperience = async (userId, data) => {
  try {
    let account = await model.userProfile.findOne({ userId });
    if (!account) {
      account = new model.userProfile({
        userId,
        professionalDetails: { workExperiences: [] },
      });
    }

    if (!account.professionalDetails) {
      account.professionalDetails = { workExperiences: [] };
    }

    if (!account.professionalDetails.workExperiences) {
      account.professionalDetails.workExperiences = [];
    }

    const existingCompanyIndex =
      account.professionalDetails.workExperiences.findIndex(
        (experience) => experience.company === data.company
      );

    if (existingCompanyIndex !== -1) {
      // Company exists, add new position to the existing company
      const existingCompany =
        account.professionalDetails.workExperiences[existingCompanyIndex];
      existingCompany.positions.push(data.positions[0]);

      // Sort positions by endDate, placing those without an endDate last
      existingCompany.positions.sort((a, b) => {
        if (!a.endDate) return 1;
        if (!b.endDate) return -1;
        return new Date(a.endDate) - new Date(b.endDate);
      });
    } else {
      // Company does not exist, add new work experience
      account.professionalDetails.workExperiences.push(data);
    }

    await account.save();
    return account;
  } catch (error) {
    throw new Error(`Failed to add work experience: ${error.message}`);
  }
};

const getWorkExperiences = async (userId) => {
  try {
    const account = await model.userProfile
      .findOne({
        userId,
      })
      .select("professionalDetails.workExperiences");
    if (!account) throw new Error("No work experiences found for this user.");
    return account.professionalDetails.workExperiences;
  } catch (error) {
    throw new Error(`Failed to retrieve work experiences: ${error.message}`);
  }
};

const updateWorkExperience = async (userId, experienceId, data) => {
  try {
    console.log("userId", userId, "experienceId", experienceId, "data", data);
    const account = await model.userProfile.findOne({ userId });

    if (!account) throw new Error("User account not found.");

    const experienceIndex =
      account.professionalDetails.workExperiences.findIndex(
        (exp) => exp._id.toString() === experienceId
      );

    if (experienceIndex === -1) throw new Error("Work experience not found.");

    account.professionalDetails.workExperiences[experienceIndex] = {
      ...account.professionalDetails.workExperiences[experienceIndex],
      ...data,
    };

    await account.save();
    return account;
  } catch (error) {
    throw new Error(`Failed to update work experience: ${error.message}`);
  }
};

const updateWorkExperiencePosition = async (
  userId,
  experienceId,
  positionId,
  data
) => {
  try {
    const account = await model.userProfile.findOne({ userId });

    if (!account) throw new Error("User account not found.");
    const experienceIndex =
      account.professionalDetails.workExperiences.findIndex(
        (exp) => exp._id.toString() === experienceId
      );

    if (experienceIndex === -1) throw new Error("Work experience not found.");

    const positionIndex = account.professionalDetails.workExperiences[
      experienceIndex
    ].positions.findIndex((pos) => pos._id.toString() === positionId);
    if (positionIndex === -1) throw new Error("Position not found.");
    console.log("data", data);
    account.professionalDetails.workExperiences[experienceIndex].positions[
      positionIndex
    ] = {
      ...account.professionalDetails.workExperiences[experienceIndex].positions[
        positionIndex
      ],
      ...data,
    };

    await account.save();
    return account;
  } catch (error) {
    throw new Error(
      `Failed to update work experience position: ${error.message}`
    );
  }
};

const deleteWorkExperience = async (userId, experienceId) => {
  try {
    const account = await model.userProfile.findOne({ userId });

    if (!account) throw new Error("User account not found.");

    account.professionalDetails.workExperiences =
      account.professionalDetails.workExperiences.filter(
        (exp) => exp._id.toString() !== experienceId
      );

    await account.save();
    return account;
  } catch (error) {
    throw new Error(`Failed to delete work experience: ${error.message}`);
  }
};
const deleteWorkExperiencePosition = async (
  userId,
  experienceId,
  positionId
) => {
  try {
    const account = await model.userProfile.findOne({ userId });

    if (!account) throw new Error("User account not found.");

    const experienceIndex =
      account.professionalDetails.workExperiences.findIndex(
        (exp) => exp._id.toString() === experienceId
      );

    if (experienceIndex === -1) throw new Error("Work experience not found.");

    const positions =
      account.professionalDetails.workExperiences[experienceIndex].positions;

    const positionIndex = positions.findIndex(
      (pos) => pos._id.toString() === positionId
    );

    if (positionIndex === -1) throw new Error("Position not found.");

    // Remove position
    positions.splice(positionIndex, 1);

    // If positions array is now empty, remove the whole experience
    if (positions.length === 0) {
      account.professionalDetails.workExperiences.splice(experienceIndex, 1);
    }

    await account.save();

    return account;
  } catch (error) {
    throw new Error(
      `Failed to delete work experience position: ${error.message}`
    );
  }
};

const addLanguage = async (userId, data) => {
  console.log(data);
  try {
    if (!userId || !Array.isArray(data)) {
      throw new Error("Invalid input data");
    }
    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      { $set: { perferLanguages: data } }, // Ensures full replacement
      { new: true, upsert: true }
    );
    return updatedPreferences;
  } catch (error) {
    console.error("Error updating preferred languages:", error);
    throw error;
  }
};

const getLanguages = async (userId) => {
  try {
    const userPreferences = await model.userProfile
      .findOne({
        userId,
      })
      .select("perferLanguages");

    return userPreferences?.perferLanguages || [];
  } catch (error) {
    console.error(`Database Error - Get Languages: ${error.message}`);
    throw error;
  }
};

const updateLanguage = async (userId, languageId, data) => {
  try {
    const account = await model.userProfile.findOne({ userId });

    if (!account) {
      console.error("User account not found.");
      throw new Error("User account not found.");
    }

    const languageIndex = account.perferLanguages.findIndex(
      (lang) => lang._id.toString() === languageId
    );

    if (languageIndex === -1) {
      console.error("Language not found.");
      throw new Error("Language not found.");
    }

    account.perferLanguages.set(languageIndex, {
      ...account.perferLanguages[languageIndex].toObject(), // Preserve existing fields
      ...data, // Apply updates
    });

    await account.save();

    console.log("Language updated successfully.");
    return account.perferLanguages[languageIndex];
  } catch (error) {
    console.error("Error updating language:", error.message);
    throw new Error(`Failed to update language: ${error.message}`);
  }
};

const deleteLanguage = async (userId, languageId) => {
  try {
    const updatedPreferences = await model.userProfile.findOneAndUpdate(
      { userId },
      {
        $pull: { perferLanguages: { _id: languageId } },
      },
      { new: true }
    );

    if (!updatedPreferences) {
      throw new Error("User preferences not found");
    }

    return updatedPreferences;
  } catch (error) {
    console.error(`Database Error - Delete Language: ${error.message}`);
    throw error;
  }
};

const addEligibility = async (userId, data) => {
  try {
    const eligibility = await model.userProfile.findOneAndUpdate(
      { userId },
      { $set: { eligibility: data } },
      { new: true, upsert: true }
    );
    return eligibility;
  } catch (error) {
    throw new Error(`Failed to add eligibility: ${error.message}`);
  }
};

const getEligibility = async (userId) => {
  try {
    const eligibility = await model.userProfile.findOne({ userId });
    return eligibility;
  } catch (error) {
    throw new Error(`Failed to get eligibility: ${error.message}`);
  }
};
module.exports = {
  saveProfileImage,
  saveCovereImage,
  findPreferencesDetails,
  createAccountAppearance,
  createProfileInformation,
  createProfessionalDetails,
  createPreferencesInfo,
  createAccountStatus,
  createAccountManagement,
  addOrUpdateLanguages,
  addOrUpdateProfessionalSkills,
  addOrUpdateContactInformation,
  addOrUpdateIndustryPosition,
  addWorkExperience,
  getWorkExperiences,
  updateWorkExperience,
  updateWorkExperiencePosition,
  deleteWorkExperience,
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
