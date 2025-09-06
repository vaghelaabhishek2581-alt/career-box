const express = require("express");
const searchController = require("../controllers/search.controller");
const leadController = require("../controllers/leadController");


const router = express.Router();

router.post("/", searchController.getSearch);
router.get("/suggestion", searchController.getSearchSuggestion);
router.post("/apply", leadController.applyToCourses);

module.exports = router;
