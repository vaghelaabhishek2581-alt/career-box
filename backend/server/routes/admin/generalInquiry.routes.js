// routes/institute.routes.js
const express = require('express');
const { getGeneralInquiryLeadStats, listGeneralInquiryInquiries, changeGeneralInquiryLeadStatus } = require('../../controllers/admin/generalInquiries.controller');
const router = express.Router();

router.get('/', getGeneralInquiryLeadStats);
router.get('/all', listGeneralInquiryInquiries);
router.post('/:id/status', changeGeneralInquiryLeadStatus);


module.exports = router;
