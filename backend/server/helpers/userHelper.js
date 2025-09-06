const model = require('../models');
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const crypto = require("crypto");
const moment = require("moment");
const { sendEmailOtp } = require('../utils/email');
const logger = require('../utils/logger');
const { sendSmsOtp } = require('../utils/twilio');

const onBoardUser = async (profileData) => {
  try {
    const profile = new model.Profile(profileData);
    await profile.save();
    // if (profileData.basicInfo.phoneNumber) {
    //   await sendSmsOtp(profileData.basicInfo.phoneNumber);
    // }
    // if (profileData.basicInfo.email) {
    //   await sendEmailOtp(profileData.basicInfo.email);
    // }

    return profile;
  } catch (error) {
    logger.error(`Error creating profile: ${error.message}`);
    throw new Error('Error saving profile data');
  }
};

const addUserProfileData = async (userId, fullName, email, gender, dob, city) => {
  try {
    // Create a new profile with the given data
    const profile = new model.Profile({
      basicInfo: {
        userId,
        fullName,
        email,
        gender,
        dob,
        city,   // Assuming you want to add city, though it's not in the schema
      },
    });

    // Save the profile document to the database
    await profile.save();

    // Return the saved profile
    return profile;
  } catch (error) {
    logger.error(`Error creating profile: ${error.message}`);
    throw new Error('Error saving profile data');
  }
};

const createPasswordForUser = async (email, password) => {
  try {
      const user = await model.User.findOneAndUpdate(
          { email },
          { password},
          { new: true }
      );
      if (!user) {
          throw new Error('User not found');
      }
  } catch (error) {
      logger.error(`Error creating PASSWORD: ${error.message}`);
      throw new Error('Error creating PASSWORD in the database');
  }
};

const getUserStats = async () => {
  try {
    // Current month
    const startOfMonth = moment().startOf("month").toDate();
    const endOfMonth = moment().endOf("month").toDate();

    // Last month
    const startOfLastMonth = moment().subtract(1, "month").startOf("month").toDate();
    const endOfLastMonth = moment().subtract(1, "month").endOf("month").toDate();

    // Current counts
    const totalUsers = await model.User.countDocuments();
    const activeUsers = await model.User.countDocuments({ status: "active" });
    const inactiveUsers = await model.User.countDocuments({ status: "inactive" });
    const blockedUsers = await model.User.countDocuments({ status: "blocked" });

    // Last month counts
    const lastMonthTotal = await model.User.countDocuments({
      createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth },
    });
    const lastMonthActive = await model.User.countDocuments({
      status: "active",
      createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth },
    });
    const lastMonthInactive = await model.User.countDocuments({
      status: "inactive",
      createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth },
    });
    const lastMonthBlocked = await model.User.countDocuments({
      status: "blocked",
      createdAt: { $gte: startOfLastMonth, $lte: endOfLastMonth },
    });

    // Helper for %
    const calcChange = (current, prev) => {
      if (prev === 0) return current > 0 ? 100 : 0;
      return (((current - prev) / prev) * 100).toFixed(2);
    };

    return {
      success: true,
      data: {
        meta: {
          period: "month",
          currentRange: {
            start: startOfMonth,
            end: endOfMonth,
          },
          previousRange: {
            start: startOfLastMonth,
            end: endOfLastMonth,
          },
        },
        tiles: {
          total: {
            value: totalUsers,
            changePct: calcChange(totalUsers, lastMonthTotal),
          },
          active: {
            value: activeUsers,
            changePct: calcChange(activeUsers, lastMonthActive),
          },
          inactive: {
            value: inactiveUsers,
            changePct: calcChange(inactiveUsers, lastMonthInactive),
          },
          blocked: {
            value: blockedUsers,
            changePct: calcChange(blockedUsers, lastMonthBlocked),
          },
        },
      },
    };
  } catch (error) {
    console.error("Error in getUserStats:", error);
    return {
      success: false,
      message: "Something went wrong while fetching user stats",
    };
  }
};
// Assuming you already have `model.User` registered.
// If you have a registered model for UserProfile, use `model.UserProfile.collection.name` for the `from` collection
// else fall back to the literal collection name 'userprofiles' (default Mongoose pluralization).


const listUserInquiries = async (query = {}) => {
  try {
    const {
      search,          // name/email/phone (supports both User + UserProfile)
      status,          // from User.status
      plan,            // from User.subscriptionPlan
      role,            // from User.role
      page = 1,        // pagination
      limit = 10       // pagination
    } = query;

    const pageNum  = Math.max(parseInt(page, 10) || 1, 1);
    const pageSize = Math.max(parseInt(limit, 10) || 10, 1);
    const skip     = (pageNum - 1) * pageSize;

    // Build base match (User-level filters)
    const matchAnd = [];

    if (status) matchAnd.push({ status });
    if (role)   matchAnd.push({ role });
    if (plan)   matchAnd.push({ subscriptionPlan: plan });

    // Text-like search across User and UserProfile
    // - User: name/email/phone
    // - Profile: basicProfile.(first/middle/last/professionalHeadline), contactDetails.(emails/phones/locations), interests/badges
    if (search && String(search).trim()) {
      const s = String(search).trim();

      // Regex for case-insensitive partial matches
      const rx = new RegExp(s, 'i');

      matchAnd.push({
        $or: [
          // ---- User fields
          { name:  rx },
          { email: rx },
          { phone: rx },

          // ---- Profile fields (joined later; we’ll re-run search after $lookup using $match in $pipeline)
          // Placeholders to enable $expr trick later if needed
        ]
      });
    }

    const userMatchStage = matchAnd.length ? { $match: { $and: matchAnd } } : { $match: {} };

    // Determine the UserProfile collection name safely
    // Prefer whatever is registered; fall back to 'userprofiles'
    let userProfileCollection = 'userprofiles';
    try {
      const UserProfileModel = mongoose.models.UserProfile || mongoose.model('UserProfile');
      if (UserProfileModel?.collection?.name) {
        userProfileCollection = UserProfileModel.collection.name;
      }
    } catch {
      // ignore – we’ll use the fallback collection name
    }

    // Build the aggregation
    const pipeline = [
      userMatchStage,

      // Join UserProfile by userId
      {
        $lookup: {
          from: userProfileCollection,
          localField: '_id',
          foreignField: 'userId',
          as: 'profile'
        }
      },
      { $addFields: { profile: { $first: '$profile' } } },

      // If `search` is provided, also match inside profile fields
      ...(search && String(search).trim()
        ? [{
            $match: {
              $or: [
                // already matched on user fields above; but in case that matched too broadly,
                // also allow profile-side matches explicitly:
                { 'profile.profileInformation.basicProfile.firstName':         { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.basicProfile.middleName':        { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.basicProfile.lastName':          { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.basicProfile.professionalHeadline': { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.contactDetails.phoneNumbers.number': { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.contactDetails.emailAddresses.email': { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.contactDetails.locations.city':     { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.contactDetails.locations.country':  { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.basicProfile.about':             { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.basicProfile.interests.value':   { $regex: search, $options: 'i' } },
                { 'profile.profileInformation.basicProfile.professionalBadges.value': { $regex: search, $options: 'i' } },
              ]
            }
          }]
        : []),

      // Shape the final output
      {
        $project: {
          // --- User fields you were already returning
          name: 1,
          email: 1,
          phone: 1,
          location: 1,
          role: 1,
          subscriptionPlan: 1,
          subscriptionStatus: 1,
          lastActive: 1,
          status: 1,

          // --- Useful profile fields (add/remove as needed)
          profile: {
            _id: 1,
            profileImage: 1,
            coverImage: 1,
            'appearance.themePreferences': 1,

            'profileInformation.basicProfile.firstName': 1,
            'profileInformation.basicProfile.middleName': 1,
            'profileInformation.basicProfile.lastName': 1,
            'profileInformation.basicProfile.professionalHeadline': 1,
            'profileInformation.basicProfile.about': 1,
            'profileInformation.basicProfile.languagesOfCommunication': 1,
            'profileInformation.basicProfile.profileLanguage': 1,
            'profileInformation.basicProfile.displayOnPublicProfile': 1,
            'profileInformation.basicProfile.publicProfileId': 1,

            'profileInformation.contactDetails.phoneNumbers': 1,
            'profileInformation.contactDetails.emailAddresses': 1,
            'profileInformation.contactDetails.locations': 1,
            'profileInformation.contactDetails.websites': 1,
            'profileInformation.contactDetails.socialLinks': 1,
            'profileInformation.contactDetails.customButton': 1,

            'profileInformation.industryPosition': 1,

            'professionalDetails.educationDetails': 1,
            'professionalDetails.workExperiences': 1,
            'professionalDetails.professionalSkills': 1,

            'preferences': 1,
            'perferLanguages': 1,       // note: schema uses "perferLanguages"
            'eligibility': 1,

            'accountStatus': 1,
            'accountManagement': 1
          }
        }
      },

      // Pagination & total in one trip
      {
        $facet: {
          items: [
            { $skip: skip },
            { $limit: pageSize }
          ],
          totalCount: [
            { $count: 'count' }
          ]
        }
      },
      {
        $project: {
          items: 1,
          total: { $ifNull: [{ $arrayElemAt: ['$totalCount.count', 0] }, 0] }
        }
      }
    ];

    const [result] = await model.User.aggregate(pipeline).allowDiskUse(true);

    const users = result?.items || [];
    const total = result?.total || 0;

    return {
      success: true,
      data: {
        users,
        pagination: {
          total,
          page: pageNum,
          limit: pageSize,
          totalPages: Math.ceil(total / pageSize)
        }
      }
    };
  } catch (error) {
    console.error('Error in listUserInquiries:', error);
    return {
      success: false,
      message: 'Something went wrong while fetching user inquiries'
    };
  }
};

const changeUserStatusHelper = async (id, status) => {
  try {
    const allowedStatuses = ["active", "inactive", "blocked"];
    if (!allowedStatuses.includes(status)) {
      throw new Error(`Invalid status: ${status}. Allowed: ${allowedStatuses.join(", ")}`);
    }

    const updatedUser = await model.User.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).lean();

    if (!updatedUser) {
      return { success: false, message: "User not found" };
    }

    return { success: true, data: updatedUser };
  } catch (error) {
    console.error("Error in changeUserStatusHelper:", error);
    return { success: false, message: error.message };
  }
};

const VERIFY_TOKEN_SECRET = process.env.VERIFY_TOKEN_SECRET || "this is new token";
const APP_BASE_URL = process.env.APP_BASE_URL || "http://localhost:3000";
const SIX_MONTHS = "180d";

const signVerificationToken = ({ userId, email }) => {
  if (!VERIFY_TOKEN_SECRET) {
    throw new Error("VERIFY_TOKEN_SECRET is not configured");
  }
  const jti = crypto.randomBytes(16).toString("hex");

  return jwt.sign(
    {
      sub: String(userId),
      email,
      purpose: "email-verify",
    },
    VERIFY_TOKEN_SECRET,
    {
      expiresIn: SIX_MONTHS,
      jwtid: jti,
    }
  );
};

const adminCreateUserWithVerification = async (payload = {}) => {
  const {
    fullName,
    userName,       // optional
    email,
    phoneNumber,    // optional
    role = "student",
    plan = "free",
    status = "active",
  } = payload;
  if (!email) throw new Error("'email' is required");
  const normalizedEmail = String(email).trim().toLowerCase();
  let user = await model.User.findOne({ email: normalizedEmail });

  if (user) {
    if (user.isVerified) {
      throw new Error("User with this email is already verified.");
    }
    const token = signVerificationToken({ userId: user._id, email: normalizedEmail });
    user.verifiedToken = token;
    if (fullName) user.fullName = fullName;
    if (userName) user.userName = userName;
    if (phoneNumber) user.phoneNumber = phoneNumber;
    user.role = role;
    user.plan = plan;
    user.status = status;

    await user.save({ validateBeforeSave: false }); // skip unrelated validators
    const verifyUrl = `${APP_BASE_URL}/verify-email?token=${encodeURIComponent(token)}`;
    return {
      success: true,
      data: {
        user: sanitizeUser(user),
        token,
        verifyUrl,
      },
    };
  }
  const created = await model.User.create({
    fullName,
    userName,
    email: normalizedEmail,
    phoneNumber: phoneNumber || undefined,
    password: null,
    otp: null,
    active: true,
    onboarded: false,
    isVerified: false,
    status,
    role,
    plan,
  });

  const token = signVerificationToken({ userId: created._id, email: normalizedEmail });
  created.verifiedToken = token;
  await created.save({ validateBeforeSave: false });
  const verifyUrl = `${APP_BASE_URL}/verify-email?token=${encodeURIComponent(token)}`;
  return {
    success: true,
    data: {
      user: sanitizeUser(created),
      token,
      verifyUrl,
    },
  };
};

const verifyUserByToken = async (token) => {
  if (!token) throw new Error("Missing token");
  let payload;
  try {
    payload = jwt.verify(token, VERIFY_TOKEN_SECRET);
  } catch (err) {
    throw new Error(`Invalid or expired token: ${err.message}`);
  }
  const { sub: userId, purpose } = payload || {};
  if (purpose !== "email-verify") {
    throw new Error("Invalid token purpose");
  }
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new Error("Invalid token subject");
  }
  const user = await model.User.findById(userId);
  if (!user) throw new Error("User not found");
  if (user.isVerified) {
    if (user.verifiedToken) {
      user.verifiedToken = null;
      await user.save({ validateBeforeSave: false });
    }
    return  { alreadyVerified: true, user: sanitizeUser(user) };
  }
  if (!user.verifiedToken || user.verifiedToken !== token) {
    throw new Error("Verification token does not match the latest token for this user");
  }
  user.isVerified = true;
  user.verifiedToken = null;
  await user.save({ validateBeforeSave: false });
  return { success: true, data: { user: sanitizeUser(user) } };
};

const sanitizeUser = (u) => {
  const obj = u.toObject ? u.toObject() : u;
  delete obj.password;
  delete obj.otp;
  delete obj.verifiedToken;
  return obj;
};

module.exports = {
  onBoardUser,
  addUserProfileData,
  createPasswordForUser,
  verifyUserByToken,
  getUserStats,
  sanitizeUser,
  listUserInquiries,
  changeUserStatusHelper,
  adminCreateUserWithVerification,
 };
