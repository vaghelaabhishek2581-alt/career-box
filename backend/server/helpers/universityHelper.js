const logger = require("../utils/logger");
const model = require("../models");

// const createInquiry = async ({
//   email,
//   password,
//   instituteName,
//   organizationType,
//   universityType,
//   establishmentYear,
//   contactName,
//   contactNo,
//   address,
//   country,
//   state,
//   city,
//   zipCode,
//   contactViaMobile,
//   contactViaEmail,
//   subscribeToNewsletter,
//   termsAccepted,
// }) => {
//   try {
//     const existingUniversity = await model.Institute.findOne({ email });
//     if (existingUniversity) {
//       return { success: false, message: "University already registered" };
//     }
//     const newInquiry = new model.Institute({
//       email,
//       password,
//       instituteName,
//       organizationType,
//       universityType,
//       establishmentYear,
//       contactName,
//       contactNo,
//       address,
//       country,
//       state,
//       city,
//       zipCode,
//       contactViaMobile,
//       isVerified: false,
//       contactViaEmail,
//       subscribeToNewsletter,
//       termsAccepted,
//     });
//     console.log("newInquiry", newInquiry);
//     await newInquiry.save();

//     return newInquiry;
//   } catch (error) {
//     logger.error(`Error creating university inquiry: ${error.message}`);
//     throw new Error("Error creating inquiry");
//   }
// };

const createInquiry = async ({
  userId,
  instituteName,
  organizationType,
  universityType, // not used
  establishmentYear,
  contactName,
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
}) => {
  try {
    const existingBusiness = await model.Business.findOne({ "contactInformation.phoneNumber": contactNo });
    if (existingBusiness) {
      return { success: false, message: "Business already registered with this contact number" };
    }

    const newBusiness = new model.Business({
      userId,
      pageInfo: {
        organizationName: instituteName,
      },
      organizationDetails: {
        organizationType,
        foundedYear: establishmentYear,
      },
      contactInformation: {
        phoneNumber: contactNo,
        email: contactViaEmail ? `${contactName.toLowerCase().replace(/\s+/g, '')}@placeholder.com` : undefined, // optional dummy email if required
      },
      locations: [{
        address,
        city,
        state,
        country,
        zipCode,
        isPrimary: true,
      }],
      // Optional custom fields for inquiry status if needed
      subscribeToNewsletter,
      termsAccepted,
      isBusinessVerified: false,
      isBusinessEmailVerified: false,
    });
console.log("newBusiness", newBusiness)
    await newBusiness.save();

    return newBusiness;
  } catch (error) {
    logger.error(`Error creating business inquiry: ${error.message}`);
    throw new Error("Error creating business inquiry");
  }
};

const createCourse = async (data, userId) => {
  try {
    // Step 1: Check if institute exists
    const institute = await model.Business.findById(data.instituteId);
    if (!institute) {
      throw new Error("Institute not found");
    }
    // Step 2: Create course
    const course = await model.Course.create({ ...data, createdBy: userId });

    // Step 3: Push course ID into institute's courses array
    institute.courses.push(course._id);
    await institute.save();

    // Step 4: Return course or updated institute (based on your use case)
    return { success: true, course };
  } catch (error) {
    throw new Error("Error creating course: " + error.message);
  }
};

const getCourseById = async (id) => {
  try {
    const course = await model.Course.findById(id);
    return course;
  } catch (error) {
    throw new Error("Error fetching course by ID: " + error.message);
  }
};  

const getCourseByInstituteId = async (instituteId) => {
  try {
    const courses = await model.Course.find({ instituteId });
    console.log("courses", courses)
    return courses;
  } catch (error) {
    throw new Error("Error fetching courses for institute: " + error.message);
  }
};

const getAllUniversityProfiles = async () => {
  try {
    const profiles = await model.Institute.find({});
    console.log(profiles);
    return profiles;
  } catch (error) {
    throw new Error("Error fetching university profiles: " + error.message);
  }
};

const verifyUniversityProfile = async (universityId) => {
  try {
    const updatedProfile = await model.Institute.findByIdAndUpdate(
      universityId,
      { isUniversityVerified: true },
      { new: true }
    );

    if (!updatedProfile) {
      throw new Error("University profile not found");
    }

    return updatedProfile;
  } catch (error) {
    throw new Error(`Error verifying university profile: ${error.message}`);
  }
};

module.exports = {
  getAllUniversityProfiles,
  verifyUniversityProfile,
  createInquiry,
  createCourse,
  getCourseById,
  getCourseByInstituteId
};
