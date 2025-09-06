// routes/institute.routes.js
const express = require('express');
const { getLeadStats, listStudentInquiries, changeLeadStatus } = require('../../controllers/admin/student.controller');
const router = express.Router();

router.get('/', getLeadStats);
router.get('/all', listStudentInquiries);
router.post('/:id/status', changeLeadStatus);


module.exports = router;
