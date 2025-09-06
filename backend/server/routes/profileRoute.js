const express = require("express");
const userProfileController = require("../controllers/userProfileController");
const router = express.Router();
const {
  validate,
  preferencesAppearanceSchema,
  preferencesProfileInformationSchema,
  preferencesProfessionalDetailsSchema,
  preferencesAccountStatusSchema,
  preferencesAccountManagementSchema,
} = require("../utils/validation");
const multer = require("multer");
const storage = multer.memoryStorage(); // Store file in memory
const upload = multer({ storage });

// Profile Preferences Routes
router
  .route("/appearance")
  .post(
    validate(preferencesAppearanceSchema),
    userProfileController.createAccountAppearance
  );

router
  .route("/profile-information")
  .post(
    validate(preferencesProfileInformationSchema),
    userProfileController.createProfileInformation
  );

router
  .route("/professional-details")
  .post(
    validate(preferencesProfessionalDetailsSchema),
    userProfileController.createProfessionalDetails
  );

router
  .route("/account-status")
  .post(
    validate(preferencesAccountStatusSchema),
    userProfileController.createAccountStatus
  );

router
  .route("/account-management")
  .post(
    validate(preferencesAccountManagementSchema),
    userProfileController.createAccountManagement
  );

// Work Experience Routes
router
  .route("/work-experiences")
  .post(userProfileController.addWorkExperience)
  .get(userProfileController.getWorkExperiences);

router
  .route("/work-experiences/:experienceId")
  .put(userProfileController.updateWorkExperience)
  .delete(userProfileController.deleteWorkExperience);

router
  .route("/work-experiences/:experienceId/:positionId")
  .put(userProfileController.updateWorkExperiencePosition)
  .delete(userProfileController.deleteWorkExperiencePosition);

// Education Details Routes
router
  .route("/education-details")
  .post(userProfileController.addEducationDetails)
  .get(userProfileController.getEducationDetails);

router
  .route("/education-details/:educationId")
  .put(userProfileController.updateEducationDetails)
  .delete(userProfileController.deleteEducationDetails);

// eligibility Routes
router
  .route("/eligibility")
  .post(userProfileController.addEligibility)
  .get(userProfileController.getEligibility);

// Language Routes
router
  .route("/languages")
  .post(userProfileController.addLanguage)
  .get(userProfileController.getLanguages);

router
  .route("/languages/:languageId")
  .put(userProfileController.updateLanguage)
  .delete(userProfileController.deleteLanguage);

// Basic Info Routes
router
  .route("/basic-info")
  .post(userProfileController.addBasicInfo)
  .get(userProfileController.getBasicInfo);

router
  .route("/basic-info/:basicInfoId")
  .put(userProfileController.updateBasicInfo)
  .delete(userProfileController.deleteBasicInfo);

// Professional Skills and Contact Information Routes
router.post(
  "/professional-skills",
  userProfileController.addOrUpdateProfessionalSkills
);
router.post(
  "/contact-information",
  userProfileController.addOrUpdateContactInformation
);
router.post(
  "/industry-position",
  userProfileController.addOrUpdateIndustryPosition
);

// Profile Data and Image Upload Routes
router.get("/", userProfileController.getProfileData);

router.post(
  "/profile-img",
  upload.single("profileImage"),
  userProfileController.uploadProfileImage
);
router.post(
  "/cover-img",
  upload.single("coverImage"),
  userProfileController.uploadCoverImage
);

module.exports = router;
