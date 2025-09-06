const express = require("express");
const instituteController = require("../../controllers/admin/universityController");
const router = express.Router();

// router.get('/', instituteController.getAllUniversityProfiles);
// router.get('/:id', instituteController.getUniversityProfileById);
// router.post('/', instituteController.createUniversityProfile);
// router.put('/:id', instituteController.updateUniversityProfile);
// router.delete('/:id', instituteController.deleteUniversityProfile);
router.post("/course", instituteController.addCourse);
// router.get('/course/:instituteId', instituteController.getAllCoursesByInstituteId);
router.get("/course/:id", instituteController.getCourseById);
// router.put('/course/:id', instituteController.updateCourse);
// router.delete('/course/:id', instituteController.deleteCourse);
router.get("/course/institute/:id", instituteController.getCourseByInstituteId);

module.exports = router;
