const mongoose = require("mongoose");

const languageSchema = new mongoose.Schema({
  profileLanguage: { type: String },
  languagesOfCommunication: { type: [String], default: [] },
});

const appearanceSchema = new mongoose.Schema({
  language: languageSchema,
  themePreferences: { type: String, enum: ["light", "dark"], default: "light" },
});

const basicProfileSchema = new mongoose.Schema({
  firstName: { type: String, required: false },
  middleName: { type: String, required: false },
  lastName: { type: String, required: false },
  dateOfBirth: { type: String, required: false },
  gender: {
    type: String,
    enum: ["Male", "Female", "Other", "Prefer Not to Say"],
  },
  professionalHeadline: { type: String },
  about: { type: String, maxlength: 500 },
  languagesOfCommunication: [{ type: String }],
  professionalBadges: [
    {
      value: { type: String, required: true },
      addedAt: { type: Date, default: Date.now },
    },
  ],
  interests: [
    {
      value: { type: String, required: true },
      addedAt: { type: Date, default: Date.now },
    },
  ],
  profileLanguage: { type: String },
  displayOnPublicProfile: { type: Boolean, default: false },
  publicProfileId: { type: String, default: false },
});

const contactDetailsSchema = new mongoose.Schema({
  phoneNumbers: [
    {
      countryCode: { type: String, required: false },
      number: { type: String, required: false },
      verified: { type: Boolean, default: false }, // Kept, but optional in frontend
      showOnProfile: { type: Boolean, default: false },
    },
  ],
  emailAddresses: [
    {
      email: { type: String, required: false, unique: true },
      verified: { type: Boolean, default: false }, // Kept, but optional in frontend
      showOnProfile: { type: Boolean, default: false },
    },
  ],
  locations: [
    {
      city: { type: String, required: false },
      country: { type: String, required: false },
      showOnProfile: { type: Boolean, default: false },
    },
  ],
  websites: [
    {
      url: { type: String, required: false },
      showOnProfile: { type: Boolean, default: false },
    },
  ],
  socialLinks: [
    {
      platform: { type: String, required: false },
      url: { type: String, required: false },
      showOnProfile: { type: Boolean, default: false },
    },
  ],
  customButton: {
    linkText: { type: String, required: false },
    linkUrl: { type: String, required: false },
  },
});

const perferLanguagesSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: {
    type: String,
    enum: ["Beginner", "Fluent", "Native", "Intermediate", "Conversational"],
    required: true,
  },
});

const industryPositionSchema = new mongoose.Schema({
  currentPosition: { type: String, required: true }, // Job title with company name
  industry: { type: String, required: true }, // Industry selection
});

const profileInformationSchema = new mongoose.Schema({
  basicProfile: basicProfileSchema,
  contactDetails: contactDetailsSchema,
  industryPosition: industryPositionSchema,
});

const preferencesSchema = new mongoose.Schema({
  admissionPreferences: [{ type: String }],
  jobPreferences: [{ type: String }],
});

const professionalSkillsSchema = new mongoose.Schema({
  name: {
    // Changed from skillName
    type: String,
    required: true,
  },
  level: {
    // Changed from skillLevel
    type: String,
    required: true,
  },
});
const eligibilitySchema = new mongoose.Schema({
  cast: { type: String, required: true },
  hscPass: { type: String, required: true }, // Degree Level (e.g., Bachelor's, Master's)
  examGiven: [
    {
      exam: { type: String, required: false },
      year: { type: Number, required: false },
      percentage: { type: Number, required: false },
      percentile: { type: Number, required: false },
      totalMarks: { type: Number, required: false },
      marksObtained: { type: Number, required: false },
    },
  ], // Course Name / Branch / Stream
  category: { type: String, required: true },
  subCategory: { type: String, required: true },
});
const educationDetailsSchema = new mongoose.Schema({
  courseLevel: { type: String, required: false },
  degree: { type: String, required: false }, // Degree Level (e.g., Bachelor's, Master's)
  courseName: { type: String, required: false }, // Course Name / Branch / Stream
  fieldOfStudy: { type: String, required: false }, // Specialization / Field of Study
  institution: { type: String, required: false }, // School / College / Institute
  examBoard: { type: String, required: false }, // Exam Board / University
  startYear: { type: Number }, // Start Year
  endYear: { type: Number }, // End Year

  passingYear: {
    type: mongoose.Schema.Types.Mixed, // <-- allow number or string like "Present"
  }, // Passing Year
  grade: { type: String }, // Grade (e.g., First Class, Pursuing)
});
const positionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  type: {
    type: String,
    enum: [
      "Full-time",
      "Part-time",
      "Contract",
      "Internship",
      "Freelance",
      "Other",
    ],
    required: true,
  },
  startDate: {
    type: String, // If you want to store as Date, convert in backend before saving
    required: true,
  },
  endDate: {
    type: String,
  },
  isCurrentRole: {
    type: Boolean,
    default: false,
  },
  location: {
    type: String,
    required: true,
    trim: true,
  },
  locationType: {
    type: String,
    enum: ["On-site", "Remote", "Hybrid"],
    required: true,
  },
  description: {
    type: String,
    trim: true,
  },
  skills: {
    type: [String],
    default: [],
  },
});

const workExperienceSchema = new mongoose.Schema({
  company: {
    // Changed from companyName
    type: String,
    required: true,
    trim: true,
  },
  logo: {
    type: String,
    default: "",
  },
  duration: {
    type: String,
    trim: true,
  },
  positions: [positionSchema], // Now positions is an array of objects
});

const professionalDetailsSchema = new mongoose.Schema({
  educationDetails: [educationDetailsSchema],
  workExperiences: [workExperienceSchema],
  professionalSkills: [professionalSkillsSchema],
});

const accountStatusSchema = new mongoose.Schema({
  isActive: { type: Boolean, default: true },
  isDeactivated: { type: Boolean, default: false },
  isDeleted: { type: Boolean, default: false },
});

const accountManagementSchema = new mongoose.Schema({
  canPause: { type: Boolean, default: true },
  canDeactivate: { type: Boolean, default: true },
  canDelete: { type: Boolean, default: true },
});

const userProfileSchema = new mongoose.Schema(
  {
    profileImage: { type: String },
    coverImage: { type: String },
    appearance: appearanceSchema,
    profileInformation: profileInformationSchema,
    preferences: preferencesSchema,
    professionalDetails: professionalDetailsSchema,
    accountStatus: accountStatusSchema,
    accountManagement: accountManagementSchema,
    perferLanguages: [perferLanguagesSchema],
    eligibility: eligibilitySchema,
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserProfile", userProfileSchema);
