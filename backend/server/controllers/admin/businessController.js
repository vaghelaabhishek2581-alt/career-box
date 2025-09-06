const businessProfileService = require("../../services/organization.service");

const getAllBusinessProfile = async (req, res) => {
  try {
    const profiles = await businessProfileService.getAllBusinessProfiles(req.query || {});

    if (!profiles.length) {
      return res
        .status(404)
        .json({ success: false, message: "No business profiles found" });
    }

    res.status(200).json({
      success: true,
      message: "Business profiles retrieved successfully",
      data: profiles,
    });
  } catch (error) {
    console.error("Error fetching business profiles:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

const addBusinessByAdmin = async (req, res) => {
  try {
    const businessData = req.body;
    const business = await businessProfileService.addBusinessByAdmin(businessData);
    res.status(200).json({ success: true, data: business });
  } catch (error) {
    console.error("Error adding business by admin:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};


const verifyBusinessProfile = async (req, res) => {
  try {
    const { businessId } = req.params;

    if (!businessId) {
      return res
        .status(400)
        .json({ success: false, message: "Business ID is required" });
    }
    const updatedProfile = await businessProfileService.verifyBusinessProfile(
      businessId
    );

    res.status(200).json({
      success: true,
      message: "Business profile verified successfully",
      data: updatedProfile,
    });
  } catch (error) {
    console.error("Error verifying business profile:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

const getOrganizationStats = async (req, res) => {
  try {
    const stats = await businessProfileService.getOrganizationStats();
    res.status(200).json({ success: true, data: stats });
  } catch (error) {
    console.error("Error fetching organization stats:", error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

module.exports = {
  getAllBusinessProfile,
  verifyBusinessProfile,
  getOrganizationStats,
  addBusinessByAdmin,
};
