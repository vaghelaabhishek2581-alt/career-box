// routes/institute.routes.js
const express = require('express');
const { getUserStats, listUserInquiries, changeUserStatus, adminCreateUserWithVerification } = require('../../controllers/admin/user.controller');
const router = express.Router();

router.get('/', getUserStats);
router.get('/all', listUserInquiries);
router.post('/:id/status', changeUserStatus);
router.post('/add/user', adminCreateUserWithVerification);


module.exports = router;
