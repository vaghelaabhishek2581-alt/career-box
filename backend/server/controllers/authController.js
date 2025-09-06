const userService = require("../services/authService");
const logger = require("../utils/logger");
const authHelper = require("../helpers/authHelper");
const { sendVerificationEmail } = require("../utils/mail/mail");

const registerUser = async (req, res) => {
  const { phoneNumber, email, firstName, lastName } = req.body;
  console.log(req.body);
  if (!phoneNumber && !email) {
    return res
      .status(400)
      .json({ message: "Either phone number or email is required." });
  }
  try {
    const user = await authHelper.checkIfUserExists(email, phoneNumber);
    const otp = Math.floor(100000 + Math.random() * 900000);
    if (user) {
      console.log(user, user.isVerified);
      if (user.isVerified) {
        return res.status(400).json({ message: "User already registered." });
      }
      if (email) {
        await sendVerificationEmail(email, otp);
      } else {
        //TO-DO: send sms otp
        // await sendSmsOtp(phoneNumber, user.otp);
      }
      await authHelper.updateOtp(email || phoneNumber, otp);
      return res.status(200).json({ message: "Please Verify Your Email!!!" });
    }

    const response = await userService.registerUser(
      phoneNumber,
      email,
      firstName,
      lastName,
      otp
    );
    return res.status(201).json(response);
  } catch (error) {
    logger.error(`Error in registerUser: ${error.message}`);
    return res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { identifier, password } = req.body;
  try {
    if (!identifier || !password) {
      return res
        .status(400)
        .json({ message: "Email/Phone and PASSWORD are required" });
    }
    const response = await userService.loginUser(identifier, password);

    res.json(response);
  } catch (error) {
    logger.error(`Error in login: ${error.message}`);
    res.status(500).json({ message: error.message });
  }
};
const loginBuissnessUser = async (req, res) => {
  const { identifier, password } = req.body;
  try {
    if (!identifier || !password) {
      return res
        .status(400)
        .json({ message: "Email/Phone and PASSWORD are required" });
    }
    const response = await userService.loginUser(identifier, password);
    console.log("response", response);
    if (response.user.role === "business") {
      res.cookie("token", response.token);
      res.json(response);
    } else {
      return res.status(400).json({ message: "User is not a business user" });
    }
  } catch (error) {
    logger.error(`Error in login: ${error.message}`);
    res.status(500).json({ message: error.message });
  }
};

const confirmOtp = async (req, res) => {
  const { identifier, otp } = req.body;
  try {
    const response = await userService.confirmOtp(identifier, otp);

    if (!response.token) {
      logger.error(`Error in confirmOtp: ${response.message}`);
      return res.status(500).json({
        success: false,
        message: response.message || "Error in confirmOtp",
      });
    }
    console.log("response.token", response.token);
    // Store token in cookies
    res.cookie("token", response.token);

    // Send a success response to the client
    res.status(200).json({
      success: true,
      message: "OTP confirmed successfully",
      token: response.token,
    });
  } catch (error) {
    logger.error(`Error in confirmOtp: ${error.message}`);
    res.status(500).json({
      success: false,
      message: error.message || "An error occurred while verifying OTP",
    });
  }
};

const resendOtp = async (req, res) => {
  const { email, phoneNumber } = req.body;

  try {
    const response = await userService.resendOtp(email, phoneNumber);
    res.status(200).send(response);
  } catch (error) {
    logger.error(`Error in resendOtp: ${error.message}`);
    res.status(500).send({ success: false, message: error.message });
  }
};

const onboardUser = async (req, res) => {
  const { email } = req.body;

  try {
    const response = await userService.onboardUser(email);
    res.status(200).json(response);
  } catch (error) {
    logger.error(`Error in onboardUser: ${error.message}`);
    res.status(400).send(error.message);
  }
};

const verifyEmail = async (req, res) => {
  try {
    const token =
      req.query.token ||
      req.body?.token ||
      req.headers["x-verify-token"];
    if (!token) {
      return res.status(400).json({
        success: false,
        message: "Missing verification token",
      });
    }
    const result = await userService.verifyUserByToken(token);
    const already = result?.alreadyVerified;
    return res.status(200).json({
      success: true,
      message: already ? "Email already verified" : "Email verified successfully",
      data: result.data,
    });
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: err?.message || "Verification failed",
    });
  }
};
const requestPasswordReset = async (req, res) => {
  const { email } = req.body;
  try {
    await userService.requestPasswordReset(email);
    res
      .status(200)
      .send({ message: "Password reset link sent to your email." });
  } catch (error) {
    logger.error(`Error in requestPasswordReset: ${error.message}`);
    res.status(500).send({ error: "Failed to send password reset link." });
  }
};

const resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  try {
    await userService.resetPassword(token, newPassword);
    res.status(200).send({ message: "Password has been reset successfully." });
  } catch (error) {
    logger.error(`Error in resetPassword: ${error.message}`);
    res
      .status(400)
      .send({ error: "Failed to reset password. Please check the token." });
  }
};

const postInquiry = async (req, res) => {};

module.exports = {
  registerUser,
  loginUser,
  resendOtp,
  confirmOtp,
  onboardUser,
  requestPasswordReset,
  resetPassword,
  postInquiry,
  verifyEmail,
  loginBuissnessUser,
};
