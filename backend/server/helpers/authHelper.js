const jwt = require("jsonwebtoken");
const model = require("../models");
const logger = require("../utils/logger");
const bcrypt = require("bcrypt");

const generateJwt = (user) => {
  const payload = {
    id: user._id,
    role: user.role,
    email: user.email,
    name: user.name,
    isVerified: user.isVerified,
  };

  const options = {
    expiresIn: "24h",
  };

  return jwt.sign(
    payload,
    process.env.JWT_SECRET || "your_jwt_secret",
    options
  );
};

// const saveUser = async (userData) => {
//   try {
//     Object.keys(userData).forEach(
//       (key) => userData[key] === undefined && delete userData[key]
//     );
//     const savedUser = await new model.User(userData).save();
//     const accountPreferencesData = {
//       userID: savedUser._id,
//       profileInformation: {
//         contactDetails: {
//           emailAddresses: []
//         },
//         basicProfile: {
//           firstName: '',
//           lastName: ''
//         }

//       }
//     };

//     if (userData.email) {
//       accountPreferencesData.profileInformation.contactDetails.emailAddresses.push({
//         email: userData.email,
//         verified: false,
//         showOnProfile: false
//       });
//     }

//     if (userData.phoneNumber) {
//       accountPreferencesData.profileInformation.contactDetails.phoneNumbers.push({
//         countryCode: "+91",
//         number: userData.phoneNumber,
//         verified: false,
//         showOnProfile: false
//       });
//     }

//     const savedPreferences = await new model.userProfile(accountPreferencesData);
//     await savedPreferences.save();
//     return savedUser;
//   } catch (error) {
//     logger.error(`Error saving user: ${error.message}`);
//     throw new Error("Error saving user to the database");
//   }
// };

const saveUser = async (userData) => {
  try {
    Object.keys(userData).forEach(
      (key) => userData[key] === undefined && delete userData[key]
    );

    const savedUser = await new model.User(userData).save();
    const accountPreferencesData = {
      userId: savedUser._id,
      profileInformation: {
        contactDetails: {
          emailAddresses: [],
          phoneNumbers: [],
        },
        basicProfile: {
          firstName: userData.firstName || "",
          lastName: userData.lastName || "",
        },
      },
    };

    if (userData.email) {
      accountPreferencesData.profileInformation.contactDetails.emailAddresses.push(
        {
          email: userData.email,
          verified: false,
          showOnProfile: false,
        }
      );
    }

    if (userData.phoneNumber) {
      accountPreferencesData.profileInformation.contactDetails.phoneNumbers.push(
        {
          countryCode: "+91",
          number: userData.phoneNumber,
          verified: false,
          showOnProfile: false,
        }
      );
    }
    const savedPreferences = new model.userProfile(accountPreferencesData);
    await savedPreferences.save();

    return savedUser;
  } catch (error) {
    logger.error(`Error saving user: ${error.message}`);
    throw new Error("Error saving user to the database");
  }
};

const loginUser = async (identifier, password) => {
  try {
    const user = await model.User.findOne({
      $or: [{ email: identifier }, { phoneNumber: identifier }],
    }).lean();
    if (!user) {
      throw new Error("User not found");
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid Password");
    }
    const token = generateJwt(user);
    const otherOrganization = await getUserOrganizationDetails(user._id);

    return {
      message: "Login successful",
      token,
      user: { ...user, otherOrganization },
    };
  } catch (error) {
    logger.error(`${error.message}`);
    throw new Error(error.message);
  }
};
const getUserOrganizationDetails = async (userId) => {
  try {
    const organizations = await model.Organization.find({
      userId,
    }).populate("userId");

    if (!organizations) {
      throw new Error("Organization not found");
    }

    return organizations;
  } catch (error) {
    logger.error(`${error.message}`);
    throw new Error(error.message);
  }
};

const checkIfUserExists = async (email, phoneNumber) => {
  try {
    let query = {};

    if (email && phoneNumber) {
      query.email = email; // Prioritize email if both are present
    } else if (email) {
      query.email = email;
    } else if (phoneNumber) {
      query.phoneNumber = phoneNumber;
    } else {
      return null; // Neither email nor phoneNumber provided
    }

    const user = await model.User.findOne(query);

    if (!user) {
      return null;
    }

    console.log("user", user);
    return user;
  } catch (error) {
    logger.error(`Error checking if user exists: ${error.message}`);
    throw error;
  }
};

const updateOtp = async (identifier, otp) => {
  console.log("otp", otp);
  try {
    const user = await model.User.findOneAndUpdate(
      { $or: [{ email: identifier }, { phoneNumber: identifier }] },
      { otp },
      { new: true }
    );
    if (!user) {
      throw new Error("User not found");
    }
  } catch (error) {
    logger.error(`Error updating OTP: ${error.message}`);
    throw new Error("Error updating OTP in the database");
  }
};

const verifyOtp = async (identifier, otp) => {
  try {
    const user = await model.User.findOne({
      $or: [{ email: identifier }, { phoneNumber: identifier }],
    });
    if (!user) {
      logger.warn(`User with identifier ${identifier} not found`);
      return { success: false, message: "User not found" };
    }

    const storedOtp = String(user.otp).trim();
    const inputOtp = String(otp).trim();
    console.log(storedOtp);
    console.log(inputOtp);

    if (storedOtp !== inputOtp) {
      logger.warn(`Invalid OTP for user ${identifier}`);
      return { success: false, message: "Invalid OTP" };
    }

    if (user.otpExpiration && new Date() > new Date(user.otpExpiration)) {
      logger.warn(`Expired OTP for user ${identifier}`);
      return { success: false, message: "OTP expired" };
    }

    // user.otp = null;
    user.isVerified = true;
    user.otpExpiration = null;
    await user.save();

    const token = generateJwt(user);
    return {
      success: true,
      message: "OTP verified successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        identifier: user.identifier,
        name: user.fullName,
      },
    };
  } catch (error) {
    logger.error(
      `Error verifying OTP for user ${identifier}: ${error.message}`
    );
    throw new Error("Error verifying OTP");
  }
};

const getUserDetails = async (email) => {
  try {
    return await model.User.findOne({ email });
  } catch (error) {
    logger.error(`Error getting user details: ${error.message}`);
    throw new Error("Error retrieving user details");
  }
};

module.exports = {
  saveUser,
  loginUser,
  checkIfUserExists,
  updateOtp,
  verifyOtp,
  getUserDetails,
  getUserOrganizationDetails,
};
