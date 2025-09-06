const express = require("express");
const organizationController = require("../controllers/organization.controller");
const instituteController = require("../controllers/institute.controller");
const router = express.Router();

router.post("/institute", instituteController.createInstituteProfile);
router.post("/business", organizationController.createBusinessProfile);
module.exports = router;
