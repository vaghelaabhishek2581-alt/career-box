const model = require("../models");
const mongoose = require("mongoose");

const createBusinessProfile = async (businessData) => {
  try {
    const existingProfile = await model.Organization.findOne({
      "profileInfo.publicUrl": businessData.uniquePageId,
    });

    if (existingProfile) {
      throw new Error(
        `A profile with the email ${businessData.email} or unique page ID ${businessData.uniquePageId} already exists.`
      );
    }

    const newOrganization = new model.Organization({
      userId: businessData.userId,
      organizationDetails: {
        organizationType: businessData.organizationType,
        companySize: businessData.companySize,
      },
      contactInformation: {
        website: businessData.website,
        email: businessData.email,
      },
      profileInfo: {
        organizationCategory: businessData.category,
        organizationName: businessData.name,
        tagline: businessData.tagline,
        publicUrl: businessData.uniquePageId,
      },
    });

    await newOrganization.save();
    return newOrganization;
  } catch (error) {
    console.error("Error in createBusinessProfile:", error.message);
    throw new Error(`Failed to create business profile: ${error.message}`);
  }
};

const isValidId = (v) => mongoose.Types.ObjectId.isValid(v);

const slugify = (s = "") =>
  String(s)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

// ensure unique profileInfo.publicUrl
const ensureUniquePublicUrl = async (base) => {
  let slug = slugify(base) || "org";
  let i = 0;
  while (await model.Organization.exists({ "profileInfo.publicUrl": slug })) {
    i += 1;
    slug = `${slugify(base)}-${i}`;
  }
  return slug;
};

const addBusinessByAdmin = async (payload = {}) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const {
      userId,
      name,
      email,
      category,
      organizationSize,
      organizationType,
      website,
      tagline,
      uniquePageId,
      allowMultiple = true,
    } = payload;

    // --- validations
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      throw new Error("Valid 'userId' is required.");
    }
    if (!name) throw new Error("'name' is required.");
    if (!email) throw new Error("'email' is required.");

    // --- 1) ensure user exists
    const user = await model.User.findById(userId).session(session);
    if (!user) throw new Error("User not found for provided userId.");

    // --- 2) optionally prevent multiple business orgs per user
    if (!allowMultiple) {
      const already = await model.Organization.exists({
        userId: user._id,
        type: "business",
      }).session(session);
      if (already) {
        throw new Error("This user already owns a business organization.");
      }
    }

    // --- 3) unique public URL
    const publicUrl = await ensureUniquePublicUrl(uniquePageId || name);

    // --- 4) create Organization (auto-verified)
    const [org] = await model.Organization.create(
      [
        {
          userId: user._id,
          type: "business",
          isVerified: true, // auto verified
          profileInfo: {
            organizationName: name,
            organizationCategory: category,
            publicUrl,
            tagline,
          },
          contactInformation: {
            email,
            website,
          },
          organizationDetails: {
            companySize: organizationSize,
            organizationType,
          },
          termsAccepted: true,
          contactViaEmail: true,
        },
      ],
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    return org;
  } catch (err) {
    await session.abortTransaction().catch(() => {});
    session.endSession();
    return {
      success: false,
      message: `Admin create business failed: ${err.message}`,
    };
  }
};


const escapeRegex = (s = "") => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const fetchAllProfiles = async (query = {}) => {
  try {
    const {
      search,
      startDate,
      endDate,
      organizationType,
      category,
      status,            // "all" | "pending" | "verified" | "rejected" | "blocked"
      sortBy = "createdAt",
      sort = "desc",
    } = query;
    const match = { type: "business" };
    if (organizationType) {
      match["organizationDetails.organizationType"] = organizationType;
    }
    if (category) {
      match["profileInfo.organizationCategory"] = category;
    }
    const toDate = (v) => {
      const d = new Date(v);
      return isNaN(d) ? null : d;
    };
    const gte = startDate ? toDate(startDate) : null;
    const lte = endDate ? toDate(endDate) : null;
    if (gte || lte) {
      match.createdAt = {};
      if (gte) match.createdAt.$gte = gte;
      if (lte) {
        lte.setHours(23, 59, 59, 999);
        match.createdAt.$lte = lte;
      }
    }
    if (search && String(search).trim()) {
      const rx = new RegExp(escapeRegex(String(search).trim()), "i");
      match.$or = [
        { "profileInfo.organizationName": rx },
        { "profileInfo.publicUrl": rx },
        { "contactInformation.email": rx },
        { "contactInformation.phoneNumber.number": rx },
        { "locations.address": rx },
        { "locations.city": rx },
        { "locations.state": rx },
        { "locations.country": rx },
        { "locations.zipCode": rx },
        { "registrationDetails.CIN": rx },
        { "registrationDetails.PAN": rx },
        { "registrationDetails.GST": rx },
        { "registrationDetails.TAN": rx },
      ];
    }
    const allowedSort = new Set(["createdAt", "updatedAt", "profileInfo.organizationName"]);
    const sortField = allowedSort.has(sortBy) ? sortBy : "createdAt";
    const sortDir = String(sort).toLowerCase() === "asc" ? 1 : -1;
    const pipeline = [
      { $match: match },
      ...(status && String(status).toLowerCase() === "verified" ? [{ $match: { isVerified: true } }] : []),
      ...(status && String(status).toLowerCase() === "pending" ? [{ $match: { isVerified: false } }] : []),
      ...(status && String(status).toLowerCase() === "blocked"
        ? [
            {
              $lookup: {
                from: model.User.collection.name,     // <-- relies on same connection
                localField: "userId",
                foreignField: "_id",
                as: "user",
              },
            },
            { $addFields: { user: { $first: "$user" } } },
            { $match: { "user.status": "blocked" } },
          ]
        : []),

      { $sort: { [sortField]: sortDir } },
    ];
    const profiles = await model.Organization.aggregate(pipeline).allowDiskUse(true);
    return profiles;
  } catch (error) {
    console.error("Error fetching business profiles:", error.message);
    throw new Error("Failed to retrieve business profiles");
  }
};

const verifyBusinessProfile = async (businessId) => {
  try {
    const updatedProfile = await model.Organization.findByIdAndUpdate(
      businessId,
      { isVerified: true },
      { new: true }
    );

    if (!updatedProfile) {
      throw new Error("Organization profile not found");
    }

    return updatedProfile;
  } catch (error) {
    throw new Error(`Error verifying business profile: ${error.message}`);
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

    // 🔒 filter used everywhere
    const ORG_MATCH = { type: "business" };

    // current snapshot
    const [totalNow, pendingNow, verifiedNow, blockedNow] = await Promise.all([
      model.Organization.countDocuments(ORG_MATCH),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: false }),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: true }),
      // blocked = users who are business and blocked
      model.User.countDocuments({ role: "business", status: "blocked" }),
    ]);

    // last-month snapshot (as-of end of last month)
    const [totalLastMonth, pendingLastMonth, verifiedLastMonth, blockedLastMonth] = await Promise.all([
      model.Organization.countDocuments({ ...ORG_MATCH, createdAt: { $lt: thisMonthStart } }),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: false, createdAt: { $lt: thisMonthStart } }),
      model.Organization.countDocuments({ ...ORG_MATCH, isVerified: true, updatedAt: { $lt: thisMonthStart } }),
      model.User.countDocuments({ role: "business", status: "blocked", updatedAt: { $lt: thisMonthStart } }),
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


module.exports = {
  createBusinessProfile,
  addBusinessByAdmin,
  fetchAllProfiles,
  verifyBusinessProfile,
  getOrganizationStats,
};
