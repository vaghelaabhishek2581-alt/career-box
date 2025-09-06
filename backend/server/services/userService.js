const userHelper = require("../helpers/userHelper");

const userOnBording = async (data) => {
  try {
    const onBoard = await userHelper.onBoardUser(data);
    return onBoard;
  } catch (error) {
    throw new Error(`User onboarding failed: ${error.message}`);
  }
};

const userprofileDetails = async (
  userId,
  fullName,
  email,
  gender,
  dob,
  city
) => {
  try {
    const userProfile = await userHelper.addUserProfileData(
      userId,
      fullName,
      email,
      gender,
      dob,
      city
    );
    return userProfile;
  } catch (error) {
    throw new Error(`User profile failed: ${error.message}`);
  }
};
const createPassword = async (email, password) => {
  try {
    await userHelper.createPasswordForUser(email, password);
    return "password created successfully";
  } catch (error) {
    throw new Error(`Create password failed: ${error.message}`);
  }
};

module.exports = {
  userOnBording,
  userprofileDetails,
  createPassword,
};
