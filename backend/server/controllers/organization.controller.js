const path = require("path");
const InstituteService = require("../services/organization.service");
const model = require("../models");
const {
  uploadOrganizationProfileImageInS3,
  uploadOrganizationCoverImageInS3,
  uploadOrganizationDocumentInS3,
  deleteDocumentFromS3,
} = require("../helpers/multimedia/multimedia");
const { getUserOrganizationDetails } = require("../helpers/authHelper");

const createBusinessProfile = async (req, res) => {
  try {
    const businessData = {
      ...req.body,
      userId: req.user.id,
    };
    const response = await InstituteService.createBusinessProfile(businessData);

    res.status(201).json({
      success: true,
      message: "Business profile created successfully",
      data: response,
    });
  } catch (error) {
    console.error(`Error creating business profile: ${error.message}`);
    res.status(500).json({
      success: false,
      message: `An error occurred while creating business profile : ${error.message}`,
    });
  }
};

const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const organizationId = req.organizationId;
    console.log("object");
    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const organization = await model.Organization.findOne({
      _id: organizationId,
      userId: userId,
    })
      .lean()
      .populate("userId");
    const otherOrganization = await getUserOrganizationDetails(userId);

    if (!organization || !organization.isVerified) {
      const message = !organization
        ? "Organization not found"
        : "Organization not verified";
      return res.status(404).json({ message });
    }

    res.status(200).json({
      message: "Page info fetched successfully",
      data: { ...organization, otherOrganization },
    });
  } catch (error) {
    console.error("Error fetching page info:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getOtherOrganization = async (req, res) => {
  const userId = req.user?.id;
  const otherOrganization = await getUserOrganizationDetails(userId);
  res.status(200).json({
    message: "Other organization fetched successfully",
    data: otherOrganization,
  });
};

const uploadProfileImage = async (req, res) => {
  const userId = req.user?.id;
  const organizationId = req.organizationId;
  try {
    if (!userId) {
      return res.status(400).json({ error: "User ID not found in request" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = await uploadOrganizationProfileImageInS3(
      req.file,
      userId,
      organizationId
    );

    const updatedOrganization = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $set: { profileImage: filePath } },
      { new: true, upsert: true }
    );

    if (!updatedOrganization) {
      return res
        .status(404)
        .json({ message: "Business not found for this userId" });
    }

    res.status(200).json({
      message: "Cover image updated successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error uploading cover image:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const uploadCoverImage = async (req, res) => {
  const userId = req.user?.id;
  const organizationId = req.organizationId;
  try {
    if (!userId) {
      return res.status(400).json({ error: "User ID not found in request" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = await uploadOrganizationCoverImageInS3(
      req.file,
      userId,
      organizationId
    );

    const updatedOrganization = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $set: { coverImage: filePath } },
      { new: true, upsert: true }
    );

    if (!updatedOrganization) {
      return res
        .status(404)
        .json({ message: "Business not found for this userId" });
    }

    res.status(200).json({
      message: "Cover image updated successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error uploading cover image:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const updateProfileInfo = async (req, res) => {
  const organizationId = req.organizationId;
  try {
    const { organizationName, organizationCategory, publicUrl, tagline } =
      req.body;

    const userId = req.user.id;
    const profileInfo = {
      organizationName,
      organizationCategory,
      publicUrl,
      tagline,
    };

    const updatedOrganization = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $set: { profileInfo } },
      { new: true, upsert: true }
    );

    if (!updatedOrganization) {
      return res
        .status(404)
        .json({ message: "Business not found for this userId" });
    }

    res.status(200).json({
      message: "Page info updated successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error updating page info:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const addOrganizationDetails = async (req, res) => {
  try {
    const {
      userId,
      organizationType,
      industry,
      foundedYear,
      companySize,
      overview,
      address,
      website,
      email,
      phoneNumber,
    } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const existingOrganization = await model.Organization.findOne({ userId });

    if (!existingBusiness) {
      return res.status(404).json({ message: "Organization not found" });
    }

    if (
      existingBusiness.organizationDetails &&
      Object.keys(existingBusiness.organizationDetails).length > 0
    ) {
      return res.status(400).json({
        message: "Basic info already exists. Use update API instead.",
      });
    }

    const organizationDetails = {
      organizationType,
      industry,
      foundedYear,
      companySize,
      overview,
    };

    const contactInformation = {
      address,
      website,
      email,
      phoneNumber,
    };

    const updatedOrganization = await model.Business.findOneAndUpdate(
      { userId },
      { $set: { organizationDetails, contactInformation } },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: "Basic info added successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error adding basic info:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getOrganizationDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const business = await model.Business.findOne({ userId });

    if (!business) {
      return res.status(404).json({ message: "Business not found" });
    }

    const primaryLocation = business.locations?.find((loc) => loc.isPrimary);
    console.log(primaryLocation);
    const basicInfo = {
      organizationDetails: business.organizationDetails || {},
      contactInformation: {
        ...business.contactInformation,
        address: primaryLocation || "", // Dynamically insert address
      },
    };

    res.status(200).json({
      message: "Basic info fetched successfully",
      data: basicInfo,
    });
  } catch (error) {
    console.error("Error fetching basic info:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const updateOrganizationDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const organizationId = req.organizationId;
    const { organizationDetails, contactInformation, specialities } = req.body;
    console.log("organizationDetails", organizationDetails);
    console.log("contactInformation", contactInformation);
    console.log("specialities", specialities);
    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const existingOrganization = await model.Organization.findOne({ userId });

    if (!existingOrganization) {
      return res.status(404).json({ message: "Organization not found" });
    }

    const updatedOrganization = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $set: { organizationDetails, contactInformation, specialities } },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: "Organization details updated successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error updating organization details:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const addSpecialties = async (req, res) => {
  try {
    const { userId, specialities } = req.body;

    if (!userId || !Array.isArray(specialities)) {
      return res.status(400).json({
        message: "userId and specialities array are required",
      });
    }

    const updatedOrganization = await model.Business.findOneAndUpdate(
      { userId },
      { $set: { "organizationDetails.specialities": specialities } },
      { new: true, upsert: true }
    );
    console.log("updatedOrganization", updatedOrganization);
    if (!updatedOrganization) {
      return res.status(404).json({ message: "Business not found" });
    }

    res.status(200).json({
      message: "Specialties added successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error adding specialities:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const addOrUpdateHighlights = async (req, res) => {
  try {
    const { highlights } = req.body;
    const organizationId = req.organizationId;

    if (!organizationId) {
      return res.status(400).json({ message: "organizationId is required" });
    }

    if (!Array.isArray(highlights) || highlights.length !== 4) {
      return res
        .status(400)
        .json({ message: "Exactly 4 highlights are required" });
    }

    // Validate highlights structure (optional but recommended)
    for (const item of highlights) {
      if (!item.title || !item.value) {
        return res
          .status(400)
          .json({ message: "Each highlight must have a title and value" });
      }
    }

    const data = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $set: { highlights } },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: "Highlights saved successfully",
      data,
    });
  } catch (error) {
    console.error("Error saving highlights:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

// const getOrganizationProfile = async (req, res) => {
//   try {
//     const { organizationId } = req.params;

//     if (!organizationId) {
//       return res.status(400).json({ message: "organizationId is required in params." });
//     }

//     const getOrganizationData = await model.Organization.findById(organizationId);

//     if (!getOrganizationData) {
//       return res.status(404).json({ message: "Organization not found." });
//     }

//     res.status(200).json({ data: getOrganizationData });
//   } catch (error) {
//     console.error("Error fetching organization data:", error);
//     res.status(500).json({
//       message: "An error occurred while fetching organization data.",
//       error: error.message
//     });
//   }
// };

// const getOrganizationProfile = async (req, res) => {
//   try {
//     const { publicUrl } = req.params;
//     console.log(publicUrl);
//     if (!publicUrl) {
//       return res
//         .status(400)
//         .json({ message: "publicUrl is required in params." });
//     }
//     const org = await model.Organization.findOne({
//       "profileInfo.publicUrl": publicUrl,
//     });
//     if (!org) {
//       return res.status(404).json({ message: "Organization not found." });
//     }
//     const formattedData = {
//       id: org._id,
//       name: org.profileInfo?.organizationName || "",
//       description: org.profileInfo?.tagline || "",
//       industry: org.organizationDetails.industry || [],
//       logo: org.profileImage || "",
//       coverImage: org.coverImage || "",
//       type: org.organizationDetails?.organizationType || "",
//       category: org.profileInfo?.organizationCategory || "",
//       foundedYear: org.organizationDetails?.foundedYear || null,
//       employeeCount: org.employeeCount || null,
//       userCount: org.userCount || null,
//       revenue: org.revenue || "",
//       companyRank: org.companyRank || "",
//       status: org.status || "active",
//       createdAt: org.createdAt,
//       updatedAt: org.updatedAt,
//       verified: org.isVerified || false,
//       ranking: org.ranking || "",
//       location: org.locations?.[0]?.city
//         ? `${org.locations[0].city}, ${org.locations[0].country}`
//         : "",
//       establishedYear: org.organizationDetails?.foundedYear || null,
//       totalCourses: org.totalCourses || null,
//       rating: org.rating || null,
//       website: org.website || "",
//       phone: org.contactInformation?.phoneNumber
//         ? `+${org.contactInformation.phoneNumber.countryCode} ${org.contactInformation.phoneNumber.number}`
//         : "",
//       email: org.contactInformation?.email || "",
//       socialMedia: {
//         facebook: org.socialMedia?.facebook || "",
//         twitter: org.socialMedia?.twitter || "",
//         linkedin: org.socialMedia?.linkedin || "",
//         instagram: org.socialMedia?.instagram || "",
//       },
//       highLight: (org.highlights || []).map((h) => ({
//         label: h.title || "",
//         value: h.value || "",
//       })),
//       placementOverView: [
//         {
//           title: "Pre-Placement Training",
//           description: org.placementOverView?.prePlacementTraining || "",
//         },
//         {
//           title: "Company Registration",
//           description: org.placementOverView?.companyRegistration || "",
//         },
//         {
//           title: "Selection Process",
//           description: org.placementOverView?.selectionProcess || "",
//         },
//         {
//           title: "Offer Acceptance",
//           description: org.placementOverView?.offerAcceptance || "",
//         },
//       ],
//       statutory: {
//         CIN: org.registrationDetails?.CIN || "",
//         PAN: org.registrationDetails?.PAN || "",
//         GST: org.registrationDetails?.GST || "",
//         TAN: org.registrationDetails?.TAN || "",
//         tradeLicenseNumber: org.licenseInformation?.tradeLicenseNumber || "",
//         MSMERegistrationNumber:
//           org.licenseInformation?.MSMERegistrationNumber || "",
//         importExportCode: org.licenseInformation?.importExportCode || "",
//       },
//       specialities: org.specialities || [],
//       locations: org.locations || [],
//     };
//     res.status(200).json({ data: formattedData });
//   } catch (error) {
//     console.error("Error fetching organization data:", error);
//     res.status(500).json({
//       message: "An error occurred while fetching organization data.",
//       error: error.message,
//     });
//   }
// };
const mongoose = require("mongoose");

const getOrganizationProfile = async (req, res) => {
  try {
    const { publicUrl } = req.params;

    if (!publicUrl) {
      return res
        .status(400)
        .json({ message: "publicUrl or _id is required in params." });
    }

    let org;

    // Check if the value is a valid Mongo ObjectId
    if (mongoose.Types.ObjectId.isValid(publicUrl)) {
      org = await model.Organization.findById(publicUrl);
    }

    // If not found by ID or not a valid ObjectId, try by profileInfo.publicUrl
    if (!org) {
      org = await model.Organization.findOne({
        "profileInfo.publicUrl": publicUrl,
      });
    }

    if (!org) {
      return res.status(404).json({ message: "Organization not found." });
    }

    const formattedData = {
      id: org._id,
      name: org.profileInfo?.organizationName || "",
      description: org.profileInfo?.tagline || "",
      overView: org.organizationDetails.overview || "",
      industry: org.organizationDetails.industry || [],
      logo: org.profileImage || "",
      coverImage: org.coverImage || "",
      type: org.organizationDetails?.organizationType || "",
      category: org.profileInfo?.organizationCategory || "",
      foundedYear: org.organizationDetails?.foundedYear || null,
      employeeCount: org.employeeCount || null,
      userCount: org.userCount || null,
      revenue: org.revenue || "",
      publicUrl: org.profileInfo.publicUrl || org._id,
      companyRank: org.companyRank || "",
      status: org.status || "active",
      createdAt: org.createdAt,
      updatedAt: org.updatedAt,
      verified: org.isVerified || false,
      ranking: org.ranking || "",
      location: org.locations?.[0]?.city
        ? `${org.locations[0].city}, ${org.locations[0].country}`
        : "",
      establishedYear: org.organizationDetails?.foundedYear || null,
      totalCourses: org.totalCourses || null,
      rating: org.rating || null,
      website: org.website || "",
      phone: org.contactInformation?.phoneNumber
        ? `+${org.contactInformation.phoneNumber.countryCode} ${org.contactInformation.phoneNumber.number}`
        : "",
      email: org.contactInformation?.email || "",
      socialMedia: {
        facebook: org.socialMedia?.facebook || "",
        twitter: org.socialMedia?.twitter || "",
        linkedin: org.socialMedia?.linkedin || "",
        instagram: org.socialMedia?.instagram || "",
      },
      highLight: (org.highlights || []).map((h) => ({
        label: h.title || "",
        value: h.value || "",
      })),
      placementOverView: [
        {
          title: "Pre-Placement Training",
          description: org.placementOverView?.prePlacementTraining || "",
        },
        {
          title: "Company Registration",
          description: org.placementOverView?.companyRegistration || "",
        },
        {
          title: "Selection Process",
          description: org.placementOverView?.selectionProcess || "",
        },
        {
          title: "Offer Acceptance",
          description: org.placementOverView?.offerAcceptance || "",
        },
      ],
      statutory: {
        CIN: org.registrationDetails?.CIN || "",
        PAN: org.registrationDetails?.PAN || "",
        GST: org.registrationDetails?.GST || "",
        TAN: org.registrationDetails?.TAN || "",
        tradeLicenseNumber: org.licenseInformation?.tradeLicenseNumber || "",
        MSMERegistrationNumber:
          org.licenseInformation?.MSMERegistrationNumber || "",
        importExportCode: org.licenseInformation?.importExportCode || "",
      },
      specialities: org.specialities || [],
      locations:
        org.locations.map((organization) => {
          console.log(organization);
          return organization;
        }) || [],
    };

    res.status(200).json({ data: formattedData });
  } catch (error) {
    console.error("Error fetching organization data:", error);
    res.status(500).json({
      message: "An error occurred while fetching organization data.",
      error: error.message,
    });
  }
};

const updatePlacementProcess = async (req, res) => {
  try {
    const {
      prePlacementTraining,
      companyRegistration,
      selectionProcess,
      offerAcceptance,
    } = req.body;
    const organizationId = req.organizationId;

    if (!organizationId) {
      return res.status(400).json({ message: "organizationId is required" });
    }

    const updateData = {
      ...(prePlacementTraining && { prePlacementTraining }),
      ...(companyRegistration && { companyRegistration }),
      ...(selectionProcess && { selectionProcess }),
      ...(offerAcceptance && { offerAcceptance }),
    };

    const updatedProcess = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $set: { placementOverView: updateData } },
      { new: true }
    );

    res.status(200).json({
      message: "Placement process updated successfully",
      data: updatedProcess,
    });
  } catch (error) {
    console.error("Error updating placement process:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const updateStatutoryProfile = async (req, res) => {
  try {
    const {
      CIN,
      PAN,
      GST,
      TAN,
      tradeLicenseNumber,
      licenseExpiryDate,
      MSMERegistrationNumber,
      importExportCode,
    } = req.body;
    const organizationId = req.organizationId;
    if (!organizationId) {
      return res.status(400).json({ message: "organizationId is required" });
    }

    const existingBusiness = await model.Organization.findOne({
      _id: organizationId,
    });

    if (!existingBusiness) {
      return res.status(404).json({ message: "Organization not found" });
    }

    const updateData = {};

    if (CIN || PAN || GST || TAN) {
      updateData["registrationDetails"] = {
        ...existingBusiness.registrationDetails,
        ...(CIN && { CIN }),
        ...(PAN && { PAN }),
        ...(GST && { GST }),
        ...(TAN && { TAN }),
      };
    }

    if (
      tradeLicenseNumber ||
      licenseExpiryDate ||
      MSMERegistrationNumber ||
      importExportCode
    ) {
      updateData["licenseInformation"] = {
        ...existingBusiness.licenseInformation,
        ...(tradeLicenseNumber && { tradeLicenseNumber }),
        ...(licenseExpiryDate && { licenseExpiryDate }),
        ...(MSMERegistrationNumber && { MSMERegistrationNumber }),
        ...(importExportCode && { importExportCode }),
      };
    }

    const updatedOrganization = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $set: updateData },
      { new: true, upsert: true }
    );

    res.status(200).json({
      message: "Statutory profile updated successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error updating statutory profile:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getStatutoryProfile = async (req, res) => {
  try {
    const { userId } = req.params; // or use req.params based on your route

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const business = await model.Business.findOne({ userId });

    if (!business) {
      return res.status(404).json({ message: "Business not found" });
    }

    const statutoryProfile = {
      registrationDetails: business.registrationDetails || {},
      requiredDocuments: business.requiredDocuments || {},
      licenseInformation: business.licenseInformation || {},
    };

    res.status(200).json({
      message: "Statutory profile fetched successfully",
      data: statutoryProfile,
    });
  } catch (error) {
    console.error("Error fetching statutory profile:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const uploadDocument = async (req, res) => {
  try {
    const organizationId = req.organizationId;
    const { documentType } = req.body;
    const userId = req.user.id;
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    if (!documentType) {
      return res.status(400).json({ error: "documentType is required" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = await uploadOrganizationDocumentInS3(
      req.file,
      userId,
      organizationId,
      documentType
    );

    const document = {
      documentType,
      fileUrl: filePath,
      fileName: req.file.originalname,
      uploadedAt: new Date(),
    };

    const updatedOrganization = await model.Organization.findOneAndUpdate(
      { _id: organizationId, "requiredDocuments.documentType": documentType },
      { $set: { "requiredDocuments.$": document } },
      { new: true }
    );

    if (!updatedOrganization) {
      const newOrganization = await model.Organization.findOneAndUpdate(
        { _id: organizationId },
        { $push: { requiredDocuments: document } },
        { new: true, upsert: true }
      );

      if (!newOrganization) {
        return res.status(404).json({ message: "Business not found" });
      }

      return res.status(200).json({
        message: "Document uploaded successfully",
        data: newOrganization,
      });
    }

    res.status(200).json({
      message: "Document updated successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error uploading document:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const deleteDocumentById = async (req, res) => {
  try {
    const { documentType } = req.body;
    const userId = req.user.id;
    const organizationId = req.organizationId;
    if (!documentType) {
      return res.status(400).json({ error: "documentType is required" });
    }

    const updatedOrganization = await model.Organization.findOneAndUpdate(
      { _id: organizationId },
      { $pull: { requiredDocuments: { documentType } } },
      { new: true }
    );
    await deleteDocumentFromS3(userId, organizationId, documentType);
    if (!updatedOrganization) {
      return res
        .status(404)
        .json({ message: "Document not found or already deleted" });
    }

    res.status(200).json({
      message: "Document deleted successfully",
      data: updatedOrganization,
    });
  } catch (error) {
    console.error("Error deleting document:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const addLocation = async (req, res) => {
  try {
    const organizationId = req.organizationId;
    const { addressType, address, city, state, country, zipCode, isPrimary } =
      req.body;

    const organization = await model.Organization.findOne({
      _id: organizationId,
    });

    if (!organization) {
      return res.status(404).json({ message: "Organization not found" });
    }

    // If setting as primary, unset isPrimary from all others first
    if (isPrimary) {
      organization.locations = organization.locations.map((loc) => ({
        ...loc.toObject(), // Ensure plain object
        isPrimary: false,
      }));
    }

    const newLocation = {
      addressType,
      address,
      city,
      state,
      country,
      zipCode,
      isPrimary: !!isPrimary,
    };

    organization.locations.push(newLocation);
    await organization.save();

    res.status(200).json({
      message: "Location added successfully",
      data: organization,
    });
  } catch (error) {
    console.error("Error adding location:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const updateLocation = async (req, res) => {
  try {
    const organizationId = req.organizationId;
    const updatedFields = req.body;
    if (updatedFields.isPrimary) {
      await model.Organization.updateOne(
        { _id: organizationId },
        { $set: { "locations.$[].isPrimary": false } }
      );
    }

    const organization = await model.Organization.findOneAndUpdate(
      { _id: organizationId, "locations._id": updatedFields._id },
      {
        $set: Object.fromEntries(
          Object.entries(updatedFields).map(([key, value]) => [
            `locations.$.${key}`,
            value,
          ])
        ),
      },
      { new: true }
    );
    res.status(200).json({ message: "Location updated", data: organization });
  } catch (error) {
    console.error("Update location error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const deleteLocation = async (req, res) => {
  try {
    const organizationId = req.organizationId;
    const { locationId } = req.body;
    const organization = await model.Organization.findOne({
      _id: organizationId,
    });
    if (!organization) {
      return res.status(404).json({ message: "Organization not found" });
    }

    const locationToDelete = organization.locations.id(locationId);
    if (!locationToDelete) {
      return res.status(404).json({ message: "Location not found" });
    }

    organization.locations.pull(locationId);

    if (locationToDelete.isPrimary && organization.locations.length > 0) {
      organization.locations[
        organization.locations.length - 1
      ].isPrimary = true;
    }

    await organization.save();

    res.status(200).json({ message: "Location deleted", data: organization });
  } catch (error) {
    console.error("Delete location error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getLocations = async (req, res) => {
  try {
    const organizationId = req.organizationId;

    const organization = await model.Organization.findOne({
      _id: organizationId,
    });
    if (!organization)
      return res.status(404).json({ message: "Organization not found" });

    res.status(200).json({ data: organization.locations });
  } catch (error) {
    console.error("Get locations error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

const getLocationByLocationId = async (req, res) => {
  try {
    const organizationId = req.organizationId;
    const { locationId } = req.params;

    if (!organizationId || !locationId) {
      return res
        .status(400)
        .json({ message: "organizationId and locationId are required" });
    }

    const organization = await model.Organization.findOne({
      _id: organizationId,
    });
    if (!organization) {
      return res.status(404).json({ message: "Organization not found" });
    }

    const location = organization.locations.id(locationId);

    if (!location) {
      return res.status(404).json({ message: "Location not found" });
    }

    res.status(200).json({ data: location });
  } catch (error) {
    console.error("Get location by ID error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

module.exports = {
  getProfile,
  getOtherOrganization,
  addOrUpdateHighlights,
  createBusinessProfile,
  getLocationByLocationId,
  addOrganizationDetails,
  getOrganizationDetails,
  updateProfileInfo,
  uploadCoverImage,
  uploadProfileImage,
  updateOrganizationDetails,
  addSpecialties,
  uploadDocument,
  updateStatutoryProfile,
  getStatutoryProfile,
  deleteDocumentById,
  addLocation,
  getLocations,
  updateLocation,
  deleteLocation,
  updatePlacementProcess,
  getOrganizationProfile,
};
