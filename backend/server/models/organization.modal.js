const mongoose = require("mongoose");
function arrayLimit(val) {
  return val.length === 4;
}
const addressSchema = new mongoose.Schema(
  {
    addressType: { type: String, required: false },
    address: { type: String, required: false },
    city: { type: String, required: false },
    state: { type: String, required: false },
    country: { type: String, required: false },
    zipCode: { type: String, required: false },
    isPrimary: { type: Boolean, default: false },
  },
  { timestamps: true }
);
const highlightSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);
const OrganizationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["institute", "business"],
    },
    website: { type: String },
    profileInfo: {
      organizationName: { type: String, required: true },
      organizationCategory: { type: String },
      publicUrl: { type: String, unique: false },
      tagline: { type: String, maxlength: 144 },
    },
    coverImage: { type: String },
    profileImage: { type: String },
    organizationDetails: {
      organizationType: { type: String },
      industry: [{ type: String }],
      foundedYear: { type: Number },
      companySize: { type: String },
      overview: { type: String, maxlength: 1000 },
    },
    specialities: [{ type: String }],
    contactInformation: {
      website: { type: String },
      email: { type: String },
      phoneNumber: { countryCode: { type: String }, number: { type: String } },
    },
    registrationDetails: {
      CIN: { type: String, required: false }, // 21-digit
      PAN: { type: String, required: false }, // 10-character
      GST: { type: String, required: false }, // 15-digit
      TAN: { type: String, required: false }, // 10-character
    },
    licenseInformation: {
      tradeLicenseNumber: { type: String, required: false },
      licenseExpiryDate: { type: Date, required: false },
      MSMERegistrationNumber: { type: String, required: false },
      importExportCode: { type: String, required: false },
    },
    requiredDocuments: [
      {
        documentType: {
          type: String,
          required: false,
        },
        fileUrl: {
          type: String,
          required: false,
        },
        fileName: { type: String },
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    highlights: {
      type: [highlightSchema],
      // validate: [arrayLimit, "{PATH} must have exactly 4 highlights"],
    },
    placementOverView: {
      prePlacementTraining: {
        type: String,
        maxlength: 500,
      },
      companyRegistration: {
        type: String,
        maxlength: 500,
      },
      selectionProcess: {
        type: String,
        maxlength: 500,
      },
      offerAcceptance: {
        type: String,
        maxlength: 500,
      },
    },
    locations: [addressSchema],
    isVerified: { type: Boolean, default: false },
    contactViaMobile: { type: Boolean, default: false },
    contactViaEmail: { type: Boolean, default: false },
    subscribeToNewsletter: { type: Boolean, default: false },
    termsAccepted: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Organization", OrganizationSchema);
