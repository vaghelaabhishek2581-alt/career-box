const express = require("express");
const authController = require("../controllers/authController");
const leadController = require("../controllers/leadController");

const {
  validate,
  registerUserSchema,
  resendOtpSchema,
  confirmOtpSchema,
  requestPasswordResetSchema,
  resetPasswordSchema,
} = require("../utils/validation");

const router = express.Router();

router.post(
  "/register",
  validate(registerUserSchema),
  authController.registerUser
);
router.post("/login", authController.loginUser);
router.post(
  "/confirm-otp",
  validate(confirmOtpSchema),
  authController.confirmOtp
);
router.post("/resend-otp", validate(resendOtpSchema), authController.resendOtp);
router.post("/lead", leadController.postLead);

router.post(
  "/request-password-reset",
  validate(requestPasswordResetSchema),
  authController.requestPasswordReset
);

router.get(
  "/email-verify", 
  authController.verifyEmail 
)
router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  authController.resetPassword
);

module.exports = router;
