const userHelper = require("../helpers/authHelper");
const addHelper = require("../helpers/userHelper");

const { sendEmailOtp } = require("../utils/email");
const logger = require("../utils/logger");
const { sendVerificationEmail } = require("../utils/mail/mail");

const registerUser = async (phoneNumber, email, firstName, lastName, otp) => {
  if (!phoneNumber && !email) {
    throw new Error("Either phone number or email is required.");
  }
  let userData = {};
  try {
    if (phoneNumber) userData.phoneNumber = phoneNumber;
    if (email) userData.email = email;
    if (firstName) userData.firstName = firstName;
    if (lastName) userData.lastName = lastName;

    await userHelper.saveUser(userData);
    await userHelper.updateOtp(email || phoneNumber, otp);
    if (email) {
      await sendVerificationEmail(email, otp);
    } else {
      //TO-DO: send sms otp
      // await sendSmsOtp(phoneNumber, user.otp);
    }
    return { message: "OTP sent to email and/or phone" };
  } catch (error) {
    throw new Error(`Registration failed: ${error.message}`);
  }
};

const verifyUserByToken = async(token) => {
  try {
    const data = await addHelper.verifyUserByToken(token);
    return data;
  } catch (error) {
    throw new Error(`verifying token error: ${error.message}`);

  }
}
const loginUser = async (identifier, password) => {
  try {
    const user = await userHelper.loginUser(identifier, password);

    return user;
  } catch (error) {
    logger.error(`Error in login service: ${error.message}`);
    throw new Error(error.message);
  }
};

const confirmOtp = async (identifier, otp) => {
  try {
    const isValid = await userHelper.verifyOtp(identifier, otp);
    if (isValid) {
      return isValid;
    } else {
      throw new Error("Invalid OTP");
    }
  } catch (error) {
    throw new Error(`OTP confirmation failed: ${error.message}`);
  }
};

const resendOtp = async (email, phoneNumber) => {
  const otp = Math.floor(100000 + Math.random() * 900000);

  try {
    await userHelper.checkIfUserExists(email);
    if (phoneNumber) {
      await userHelper.saveUser({ phoneNumber, otp });
    }

    if (email) {
      await sendVerificationEmail(email, otp);
      await userHelper.updateOtp(email, otp);
    }

    return {
      message: "OTP sent to email and/or phone",
    };
  } catch (error) {
    throw new Error(`Resend OTP failed: ${error.message}`);
  }
};

const onboardUser = async (email) => {
  try {
    const user = await userHelper.getUserDetails(email);
    if (!user || !user.password) {
      throw new Error("User onboarding incomplete");
    }

    return { message: "User onboarded successfully", user };
  } catch (error) {
    throw new Error(`User onboarding failed: ${error.message}`);
  }
};

const requestPasswordReset = async (email) => {
  try {
    const user = await userHelper.checkIfUserExists(email);
    const token = crypto.randomBytes(20).toString("hex");
    await userHelper.saveResetToken(user._id, token);
    // await sendPasswordResetEmail(email, token);
    return { message: "Reset token sent" };
  } catch (error) {
    logger.error(`Error in requestPasswordReset service: ${error.message}`);
    throw new Error("Failed to process password reset request");
  }
};

const resetPassword = async (token, newPassword) => {
  try {
    const user = await userHelper.validateResetToken(token);
    await userHelper.updateUserPassword(user._id, newPassword);
    return { message: "Password reset successful" };
  } catch (error) {
    logger.error(`Error in resetPassword service: ${error.message}`);
    throw new Error("Password reset failed");
  }
};

module.exports = {
  registerUser,
  loginUser,
  resendOtp,
  confirmOtp,
  onboardUser,
  requestPasswordReset,
  resetPassword,
  verifyUserByToken,
};
