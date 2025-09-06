const logger = require("../utils/logger");
const model = require("../models");
const { sendOrganizationVerifiedEmail } = require("../utils/mail/mail");
const mongoose = require("mongoose");

const createInquiry = async (inquiryData) => {
  try {
    const {
      userId,
      email,
      instituteName,
      organizationType,
      universityType,
      establishmentYear,
      contactNo,
      address,
      country,
      state,
      city,
      zipCode,
      contactViaMobile,
      contactViaEmail,
      subscribeToNewsletter,
      termsAccepted,
    } = inquiryData;

    const existingOrganization = await model.Organization.findOne({
      "organizationDetails.organizationType": organizationType,
      "profileInfo.organizationName": instituteName,
    });
    console.log("existingOrganization", existingOrganization);
    if (existingOrganization) {
      throw new Error("University already registered");
    }

    const newInquiry = new model.Organization({
      userId,
      type: "institute",
      contactInformation: {
        email,
        phoneNumber: {
          countryCode: "+91",
          number: contactNo,
        },
      },
      organizationDetails: {
        organizationType,
        foundedYear: establishmentYear,
      },
      locations: [
        {
          country,
          state,
          city,
          zipCode,
          address,
          addressType: "primary",
          isPrimary: true,
        },
      ],
      profileInfo: {
        organizationName: instituteName,
        organizationCategory: universityType,
      },
      contactViaMobile,
      isVerified: false,
      contactViaEmail,
      subscribeToNewsletter,
      termsAccepted,
    });

    await newInquiry.save();
    return { success: true, message: "Inquiry created successfully" };
  } catch (error) {
    logger.error(`Error creating inquiry: ${error.message}`);
    throw new Error(error.message);
  }
};

const createCourse = async (data, userId) => {
  try {
    const institute = await model.Institute.findById(data.instituteId);
    if (!institute) {
      throw new Error("Institute not found");
    }

    const course = await model.Course.create({ ...data, createdBy: userId });
    institute.courses.push(course._id);
    await institute.save();

    return { success: true, course };
  } catch (error) {
    logger.error(`Error creating course: ${error.message}`);
    throw new Error("Error creating course: " + error.message);
  }
};

// const getAllLead = async () => {
//   try {
//     const leads = await model.Lead.find()
//       .populate({
//         path: 'userId',
//       })
//       .populate({
//         path: 'organizationCourseId',
//         populate: {
//           path: 'courseId', // assuming OrganizationCourse has a courseId ref
//           model: 'Course'
//         }
//       })
//       .populate({
//         path: 'organizationId',
//       });

//     return leads;
//   } catch (error) {
//     logger.error(`Error fetching all leads: ${error.message}`);
//     throw new Error(`Error fetching all leads: ${error.message}`);
//   }
// };


const getAllLead = async (filters = {}, { page = 1, limit = 10 }) => {
  try {
    const skip = (page - 1) * limit;

    const leads = await model.Lead.find(filters)
      .populate('userId')
      .populate({
        path: 'organizationCourseId',
        populate: {
          path: 'courseId',
          model: 'Course'
        }
      })
      .populate({
        path: 'organizationId',
        populate: {
          path: 'organizationId',
          model: 'Organization'
        }
      })
      .skip(skip)
      .limit(limit)
      .lean(); // lean() to get plain JS objects

    // Fetch and merge UserProfile for each lead
    const leadsWithProfiles = await Promise.all(
      leads.map(async (lead) => {
        const profile = await model.userProfile.findOne({ userId: lead.userId?._id }).lean();
        return {
          ...lead,
          userProfile: profile || null
        };
      })
    );

    const total = await model.Lead.countDocuments(filters);

    return {
      leads: leadsWithProfiles,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    };
  } catch (error) {
    logger.error(`Error fetching all leads: ${error.message}`);
    throw new Error(`Error fetching all leads: ${error.message}`);
  }
};

const getCourseById = async (id) => {
  try {
    const course = await model.Course.findById(id);
    if (!course) {
      throw new Error("Course not found");
    }
    return course;
  } catch (error) {
    logger.error(`Error fetching course by ID: ${error.message}`);
    throw new Error("Error fetching course by ID: " + error.message);
  }
};

const getCourseByInstituteId = async (instituteId) => {
  try {
    const courses = await model.Course.find({ instituteId });
    return courses;
  } catch (error) {
    logger.error(`Error fetching courses for institute: ${error.message}`);
    throw new Error("Error fetching courses for institute: " + error.message);
  }
};

const getAllUniversityProfiles = async () => {
  try {
    const profiles = await model.Organization.find({
      type: "institute",
    });
    return profiles;
  } catch (error) {
    logger.error(`Error fetching university profiles: ${error.message}`);
    throw new Error("Error fetching university profiles: " + error.message);
  }
};
const verifyInstituteProfile = async (universityId) => {
  try {
    const profile = await model.Organization
      .findById(universityId)
      .select('isVerified userId type')
      .populate('userId', 'email');

    if (!profile) throw new Error('University profile not found');
    if (profile.type !== 'institute') throw new Error('Only institutes can be verified');

    const newStatus = !profile.isVerified;

    const updated = await model.Organization.findByIdAndUpdate(
      universityId,
      { $set: { isVerified: newStatus } },
      { new: true, runValidators: false } // <-- skip validators for unrelated paths
    ).lean();

    if (newStatus && profile.userId?.email) {
      await sendOrganizationVerifiedEmail(profile.userId.email);
    }
    return updated;
  } catch (error) {
    logger.error(`Error verifying university profile: ${error.message}`);
    throw new Error(`Error verifying university profile: ${error.message}`);
  }
};

const pctChange = (curr, prev) => {
  if (prev === 0) return curr > 0 ? 100 : 0;
  return Number((((curr - prev) / prev) * 100).toFixed(2));
};

const startOfMonth = (d = new Date()) => {
  const x = new Date(d);
  x.setUTCDate(1); x.setUTCHours(0, 0, 0, 0);
  return x;
};

const startOfPrevMonth = (d = new Date()) => {
  const s = startOfMonth(d);
  s.setUTCMonth(s.getUTCMonth() - 1);
  return s;
};

const getOrganizationStats = async () => {
  try {
    const now = new Date();
    const thisMonthStart = startOfMonth(now);
    const lastMonthStart = startOfPrevMonth(now);
    const ORG_MATCH = { type: "institute" };
    const [totalNow, pendingNow, verifiedNow, blockedNow] = await Promise.all([
      model.Organization.countDocuments(ORG_MATCH),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: false }),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: true }),
      model.User.countDocuments({ role: "institute", status: "blocked" }),
    ]);

    const [totalLastMonth, pendingLastMonth, verifiedLastMonth, blockedLastMonth] = await Promise.all([
      model.Organization.countDocuments({ ...ORG_MATCH, createdAt: { $lt: thisMonthStart } }),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: false, createdAt: { $lt: thisMonthStart } }),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: true, updatedAt: { $lt: thisMonthStart } }),
      model.User.countDocuments({ role: "institute", status: "blocked", updatedAt: { $lt: thisMonthStart } }),
    ]);

    return {
      success: true,
      data: {
        totalInstitutes: {
          count: totalNow,
          changePct: pctChange(totalNow, totalLastMonth),
        },
        pendingVerifications: {
          count: pendingNow,
          changePct: pctChange(pendingNow, pendingLastMonth),
        },
        verifiedInstitutes: {
          count: verifiedNow,
          changePct: pctChange(verifiedNow, verifiedLastMonth),
        },
        blockedInstitutes: {
          count: blockedNow,
          changePct: pctChange(blockedNow, blockedLastMonth),
        },
      },
    };
  } catch (error) {
    console.error("Error fetching organization stats:", error.message);
    return { success: false, message: "Failed to retrieve organization stats" };
  }
};

const slugify = (s = "") =>
  String(s)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

const ensureUniquePublicUrl = async (base, model) => {
  let slug = slugify(base) || "org";
  let i = 0;
  // model.Organization is assumed in the caller's scope
  while (await model.Organization.exists({ "profileInfo.publicUrl": slug })) {
    i += 1;
    slug = `${slugify(base)}-${i}`;
  }
  return slug;
};

/**
 * Admin creates an Institute organization (auto-verified) assigned to a given userId.
 *
 * Expected payload:
 * {
 *   "userId": "66fb7b4a12ab34c567890123",
 *   "email": "info@gbs.edu",
 *   "instituteName": "Government Engineering College(BHUJ)",
 *   "organizationType": "University",
 *   "universityType": "Public",
 *   "establishmentYear": 1987,
 *   "contactName": "Michael Brown",        // <- not in schema; ignored unless you add a field
 *   "contactNo": "919283746509",
 *   "address": "78 Finance Ave, Business Park",
 *   "country": "USA",
 *   "state": "New York",
 *   "city": "New York City",
 *   "zipCode": "10001",
 *   "contactViaMobile": false,
 *   "contactViaEmail": true,
 *   "subscribeToNewsletter": false,
 *   "isAgreed": true,
 *   "uniquePageId": "government-engineering-college-bhuj"
 * }
 */
const addInstituteByAdmin = async (payload = {}) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const {
      userId,
      email,
      instituteName,
      organizationType,
      universityType,
      establishmentYear,
      contactNo,
      address,
      country,
      state,
      city,
      zipCode,
      contactViaMobile = false,
      contactViaEmail = false,
      subscribeToNewsletter = false,
      isAgreed = false,
      uniquePageId,
    } = payload;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      throw new Error("Valid 'userId' is required.");
    }
    if (!instituteName) throw new Error("'instituteName' is required.");
    if (!email) throw new Error("'email' is required.");

    // 1) ensure user exists
    const user = await model.User.findById(userId).session(session);
    if (!user) throw new Error("User not found for provided userId.");

    // (optional) normalize role for institute owners
    if (user.role !== "institute") {
      await model.User.updateOne(
        { _id: user._id },
        { $set: { role: "institute" } },
        { session }
      );
    }

    // 3) unique public URL
    const publicUrl = await ensureUniquePublicUrl(
      uniquePageId || instituteName,
      model
    );

    // 4) create Organization (auto-verified)
    const [org] = await model.Organization.create(
      [
        {
          userId: user._id,
          type: "institute",
          isVerified: true, // auto-verified
          profileInfo: {
            organizationName: instituteName,
            // use universityType as category (fits your schema)
            organizationCategory: universityType || undefined,
            publicUrl,
            // no tagline in payload; omit
          },
          contactInformation: {
            email,
            // website not in payload; omit
            phoneNumber: contactNo
              ? { number: String(contactNo) }
              : undefined,
          },
          organizationDetails: {
            organizationType,                 // e.g., "University"
            foundedYear: establishmentYear,   // number
            // If you want to keep "Public/Private" too, you can also stash it here:
            industry: universityType ? [universityType] : undefined,
          },
          locations: [
            {
              addressType: "primary",
              address,
              city,
              state,
              country,
              zipCode,
              isPrimary: true,
            },
          ],
          contactViaMobile: !!contactViaMobile,
          contactViaEmail: !!contactViaEmail,
          subscribeToNewsletter: !!subscribeToNewsletter,
          termsAccepted: !!isAgreed,
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();
    return org 
    // { success: true, data:  ? org.toObject() : org };
  } catch (err) {
    await session.abortTransaction().catch(() => {});
    session.endSession();
    return {
      success: false,
      message: `Admin create institute failed: ${err.message}`,
    };
  }
};

module.exports = {
  getAllLead,
  getAllUniversityProfiles,
  verifyInstituteProfile,
  createInquiry,
  createCourse,
  getCourseById,
  getOrganizationStats,
  getCourseByInstituteId,
  addInstituteByAdmin,
};
