const express = require("express");
const organizationController = require("../controllers/organization.controller");
const router = express.Router();
const multer = require("multer");
const storage = multer.memoryStorage(); // Store file in memory
const upload = multer({ storage });
const courseController = require("../controllers/course.controller");
const examController = require("../controllers/admin/exam.controller");
// Profile routes

router.get("/", organizationController.getProfile);
router.get("/list", organizationController.getOtherOrganization);

// Page info routes
router.route("/profile-info").put(organizationController.updateProfileInfo);

router
  .route("/cover-image")
  .put(upload.single("coverImage"), organizationController.uploadCoverImage);

router
  .route("/profile-image")
  .put(
    upload.single("profileImage"),
    organizationController.uploadProfileImage
  );

// Basic info routes
router
  .route("/organization-details")
  .put(organizationController.updateOrganizationDetails);

router
  .route("/organization-details/:userId")
  .get(organizationController.getOrganizationDetails);

// Specialties routes
router.post("/specialities", organizationController.addSpecialties);

// Statutory profile routes
router
  .route("/statutory-profile")
  .post(organizationController.updateStatutoryProfile);

router.put(
  "/addOrUpdateHighlights",
  organizationController.addOrUpdateHighlights
);

router.get(
  "/getOragnizationProfile/:publicUrl",
  organizationController.getOrganizationProfile
);

router.put(
  "/updatePlacementProcess",
  organizationController.updatePlacementProcess
);

router
  .route("/statutory-profile/:userId")
  .get(organizationController.getStatutoryProfile);

// Document routes
router
  .route("/document")
  .post(upload.single("document"), organizationController.uploadDocument)
  .delete(organizationController.deleteDocumentById);

// Location routes
router
  .route("/location")
  .post(organizationController.addLocation)
  .get(organizationController.getLocations)
  .put(organizationController.updateLocation)
  .delete(organizationController.deleteLocation);

router
  .route("/location/location-id/:userId/:locationId")
  .get(organizationController.getLocationByLocationId);

router.route("/course").get(courseController.getAllCourses);
router.route("/exam").get(examController.getAllExams);
router
  .route("/organization-course")
  .post(courseController.createOrUpdateOrganizationCourse)
  .get(courseController.getAllOrganizationCourse);
router
  .route("/organization-course/:organizationCourseId")
  .delete(courseController.deleteOrganizationCourse);

module.exports = router;
