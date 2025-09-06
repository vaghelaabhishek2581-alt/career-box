const Joi = require("joi");
require("joi-objectid")(Joi);

const registerUserSchema = Joi.object({
  fullName: Joi.string().optional(),
  firstName: Joi.string().optional(),
  lastName: Joi.string().optional(),
  phoneNumber: Joi.string()
    .pattern(/^\+?[1-9]\d{1,14}$/)
    .messages({
      "string.empty": "Phone number is required",
      "string.pattern.base": "Please enter a valid phone number",
    }),
  email: Joi.string().email().messages({
    "string.email": "Please enter a valid email address",
  }),
  course: Joi.string().optional(),
}).or("phoneNumber", "email"); // Ensures at least one is required

// https://commonbucket001.s3.ap-south-1.amazonaws.com/careerbox-logo.png
const resendOtpSchema = Joi.object({
  email: Joi.string().email(),
  phoneNumber: Joi.string()
    .pattern(/^\+?[1-9]\d{1,14}$/)
    .messages({
      "string.empty": "Phone number is required",
      "string.pattern.base": "Please enter a valid phone number",
    }),
}).or("phoneNumber", "email");

const confirmOtpSchema = Joi.object({
  identifier: Joi.string().required(),
  otp: Joi.number().integer().required().messages({
    "number.base": "OTP is required",
  }),
});

const createPasswordSchema = Joi.object({
  // email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const addProfileSchema = Joi.object({
  fullName: Joi.string().required(),
  email: Joi.string().email().required(),
  gender: Joi.string().valid("male", "female", "other").required(), // Assuming these are the allowed values
  dob: Joi.date().iso().required(), // Assuming the date is in ISO format
  city: Joi.string().required(), // Assuming a simple string for city
});

const educationSchema = Joi.object({
  latestPassout: Joi.string().valid("10th", "12th", "Graduation").required(), // Assuming 10th, 12th, Graduation as options
  stream: Joi.string().valid("Science", "Commerce", "Arts", "Other").required(), // Assuming valid streams
  specializeSubject: Joi.string().optional(), // Optional field for specialization
  examBoard: Joi.string().required(), // The board name (e.g., CBSE, ICSE)
  passingYear: Joi.number()
    .integer()
    .min(1900)
    .max(new Date().getFullYear())
    .required(), // Valid year
  domicile: Joi.string().valid("India", "Other").required(), // Assuming India or Other as options for domicile
});

const onboardUserSchema = Joi.object({
  email: Joi.string().email().required(),
});

const requestPasswordResetSchema = Joi.object({
  email: Joi.string().email().required(),
});

const resetPasswordSchema = Joi.object({
  token: Joi.string().required().messages({
    "string.empty": "Reset token is required",
  }),
  newPassword: Joi.string().min(6).required().messages({
    "string.empty": "New password is required",
    "string.min": "New password must be at least 6 characters long",
  }),
});

const onboardingSchema = Joi.object({
  userId: Joi.required(), // MongoDB ObjectId validation
  basicInfo: Joi.object({
    fullName: Joi.string().required(),
    email: Joi.string().email().required(),
    phoneNumber: Joi.string()
      .pattern(/^\+?[1-9]\d{1,14}$/)
      .required(),
    otp: Joi.number().optional(),
    phoneVerified: Joi.boolean().optional(),
  }).required(),
  educationInfo: Joi.array().items(
    Joi.object({
      educationLevel: Joi.string()
        .valid("10th", "11th", "12th", "Other")
        .required(),
      passOutYear: Joi.number().required(),
      examBoard: Joi.string().required(),
      stream: Joi.string()
        .valid("Science", "Commerce", "Arts", null)
        .allow(null),
      group: Joi.string().allow(null),
    })
  ),
  eligibilityInfo: Joi.object({
    caste: Joi.string().required(),
    lastExamScore: Joi.number().required(),
    marks: Joi.number().required(),
    percentage: Joi.number().required(),
    percentile: Joi.number().required(),
    entranceExams: Joi.array().items(
      Joi.object({
        name: Joi.string().required(),
        rank: Joi.number().optional(),
        marks: Joi.number().optional(),
        percentage: Joi.number().optional(),
        percentile: Joi.number().optional(),
      })
    ),
  }).required(),
  preferenceInfo: Joi.object({
    stream: Joi.string().valid("B.Sc", "B.Tech", "Other").required(),
    branch: Joi.string().valid("Civil", "Computer", "AI", "Other").required(),
    colleges: Joi.array().items(Joi.string().pattern(/^[a-f\d]{24}$/i)), // MongoDB ObjectId validation
  }).required(),
});

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).send({ error: error.details[0].message });
  }
  next();
};
const preferencesAppearanceSchema = Joi.object({
  language: Joi.object({
    profileLanguage: Joi.string().required().messages({
      "string.empty": "Profile language is required",
    }),
    languagesOfCommunication: Joi.array()
      .items(Joi.string())
      .min(1)
      .required()
      .messages({
        "array.min": "At least one language of communication is required",
      }),
  }).required(),

  themePreferences: Joi.string().valid("light", "dark").optional().messages({
    "any.only": "Theme preference must be either 'light' or 'dark'",
  }),
});

const preferencesProfileInformationSchema = Joi.object({
  basicProfile: Joi.object({
    firstName: Joi.string().required().messages({
      "string.empty": "First name is required",
    }),
    middleName: Joi.string().allow(null, "").optional(),
    lastName: Joi.string().required().messages({
      "string.empty": "Last name is required",
    }),
    dateOfBirth: Joi.date().iso().required().messages({
      "date.base": "Date of birth must be a valid date",
      "any.required": "Date of birth is required",
    }),
    gender: Joi.string().valid("Male", "Female", "Other").required().messages({
      "any.only": "Gender must be 'Male', 'Female', or 'Other'",
    }),
    professionalHeadline: Joi.string().optional().allow(""),
    userId: Joi.string().required().messages({
      "string.empty": "User ID is required",
    }),
    aboutMe: Joi.string().optional().allow(""),
    languagesOfCommunication: Joi.array()
      .items(Joi.string())
      .min(1)
      .required()
      .messages({
        "array.min": "At least one language of communication is required",
      }),
    profileLanguage: Joi.string().required().messages({
      "string.empty": "Profile language is required",
    }),
  }).required(),

  contactDetails: Joi.object({
    phoneNumbers: Joi.array()
      .items(
        Joi.object({
          countryCode: Joi.string()
            .pattern(/^\+\d+$/)
            .required()
            .messages({
              "string.pattern.base": "Invalid country code format",
            }),
          number: Joi.string()
            .pattern(/^\d{7,15}$/)
            .required()
            .messages({
              "string.pattern.base": "Phone number must be between 7-15 digits",
            }),
          verified: Joi.boolean().default(false),
          showOnProfile: Joi.boolean().default(false),
        })
      )
      .optional(),

    emailAddresses: Joi.array()
      .items(
        Joi.object({
          email: Joi.string().email().required().messages({
            "string.email": "Invalid email address",
          }),
          verified: Joi.boolean().default(false),
          showOnProfile: Joi.boolean().default(false),
        })
      )
      .optional(),

    locations: Joi.array()
      .items(
        Joi.object({
          city: Joi.string().required().messages({
            "string.empty": "City is required",
          }),
          country: Joi.string().required().messages({
            "string.empty": "Country is required",
          }),
          showOnProfile: Joi.boolean().default(false),
        })
      )
      .optional(),

    websites: Joi.array()
      .items(
        Joi.object({
          url: Joi.string().uri().required().messages({
            "string.uri": "Invalid website URL",
          }),
          showOnProfile: Joi.boolean().default(false),
        })
      )
      .optional(),

    socialLinks: Joi.array()
      .items(
        Joi.object({
          platform: Joi.string().required().messages({
            "string.empty": "Social platform is required",
          }),
          url: Joi.string().uri().required().messages({
            "string.uri": "Invalid social link URL",
          }),
          showOnProfile: Joi.boolean().default(false),
        })
      )
      .optional(),

    customButton: Joi.object({
      linkText: Joi.string().required().messages({
        "string.empty": "Custom button text is required",
      }),
      linkUrl: Joi.string().uri().required().messages({
        "string.uri": "Invalid custom button URL",
      }),
    }).optional(),
  }).optional(),

  industryPosition: Joi.object({
    currentPosition: Joi.string().required().messages({
      "string.empty": "Current position is required",
    }),
    industry: Joi.string().required().messages({
      "string.empty": "Industry is required",
    }),
    displayOnPublicProfile: Joi.boolean().default(false),
  }).optional(),
});
const preferencesInfoSchema = Joi.object({
  admissionPreferences: Joi.array().items(Joi.string().trim()).optional(),
  jobPreferences: Joi.array().items(Joi.string().trim()).optional(),
});
const preferencesProfessionalDetailsSchema = Joi.object({
  educationDetails: Joi.array()
    .items(
      Joi.object({
        degree: Joi.string().required().messages({
          "string.empty": "Degree is required",
        }),
        university: Joi.string().required().messages({
          "string.empty": "University name is required",
        }),
        yearOfCompletion: Joi.number()
          .integer()
          .min(1900)
          .max(new Date().getFullYear())
          .required()
          .messages({
            "number.base": "Year of completion must be a valid number",
            "number.min": "Year of completion must be at least 1900",
            "number.max": `Year of completion cannot be greater than ${new Date().getFullYear()}`,
            "any.required": "Year of completion is required",
          }),
      })
    )
    .optional(),

  workExperiences: Joi.array()
    .items(
      Joi.object({
        company: Joi.string().required().messages({
          "string.empty": "Company name is required",
        }),
        role: Joi.string().required().messages({
          "string.empty": "Role is required",
        }),
        duration: Joi.string().required().messages({
          "string.empty": "Duration is required",
        }),
      })
    )
    .optional(),

  professionalSkills: Joi.array().items(Joi.string().trim()).optional(),
});
const preferencesAccountStatusSchema = Joi.object({
  isActive: Joi.boolean().optional().messages({
    "boolean.base": "isActive must be a boolean",
  }),
  isDeactivated: Joi.boolean().optional().messages({
    "boolean.base": "isDeactivated must be a boolean",
  }),
  isDeleted: Joi.boolean().optional().messages({
    "boolean.base": "isDeleted must be a boolean",
  }),
});
const preferencesAccountManagementSchema = Joi.object({
  canPause: Joi.boolean().optional().messages({
    "boolean.base": "canPause must be a boolean",
  }),
  canDeactivate: Joi.boolean().optional().messages({
    "boolean.base": "canDeactivate must be a boolean",
  }),
  canDelete: Joi.boolean().optional().messages({
    "boolean.base": "canDelete must be a boolean",
  }),
});
module.exports = {
  validate,
  registerUserSchema,
  onboardingSchema,
  resendOtpSchema,
  confirmOtpSchema,
  createPasswordSchema,
  onboardUserSchema,
  requestPasswordResetSchema,
  resetPasswordSchema,
  addProfileSchema,
  educationSchema,
  preferencesAppearanceSchema,
  preferencesProfileInformationSchema,
  preferencesInfoSchema,
  preferencesProfessionalDetailsSchema,
  preferencesAccountStatusSchema,
  preferencesAccountManagementSchema,
};
