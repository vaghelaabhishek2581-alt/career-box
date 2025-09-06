const express = require("express");
const instituteController = require("../../controllers/admin/institute.controller");
const upload = require("../../middleware/multer");
const router = express.Router();

router.get("/inquiry", instituteController.getAllUniversityProfiles);
router.post("/add/institute", instituteController.addInstituteByAdmin);
router.post("/add/course", instituteController.addCourse);
router.get("/all-lead", instituteController.getAllLead);
router.get('/stats', instituteController.getOrganizationStats);

// router.post('/add/institute', instituteController.addInstitute);
router.post(
  "/inquiry/:universityId",
  instituteController.verifyInstituteProfile
);
router.post("/add", instituteController.verifyInstituteProfile);

module.exports = router;
