const express = require('express');
const universityController = require('../controllers/universityController');

const router = express.Router();

router.get('/', universityController.getUniversity);
router.get('/search', universityController.searchUniversityAndCourse);
router.get('/get-suggestion', universityController.getSuggestion);

module.exports = router;
