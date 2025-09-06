const express = require('express');
const businessController = require("../../controllers/admin/businessController");

const router = express.Router();

router.get('/inquiry', businessController.getAllBusinessProfile);
router.get('/stats', businessController.getOrganizationStats);
router.post('/inquiry/:businessId', businessController.verifyBusinessProfile);
router.post('/addBusiness', businessController.addBusinessByAdmin);

module.exports = router;