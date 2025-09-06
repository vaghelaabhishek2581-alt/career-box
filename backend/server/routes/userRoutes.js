const express = require("express");
const profileController = require("../controllers/userController");
const {
  validate,
  onboardingSchema,
  createPasswordSchema,
  addProfileSchema,
  educationSchema,
} = require("../utils/validation");

const router = express.Router();

router.post(
  "/create-password",
  validate(createPasswordSchema),
  profileController.createPassword
);
router.post(
  "/profileDetails",
  validate(addProfileSchema),
  profileController.profileDetails
);
router.post(
  "/educationDetails",
  validate(educationSchema),
  profileController.addEducationDetails
);

module.exports = router;
