const logger = require("../utils/logger");
const searchService = require("../services/search.service");

const getSearch = async (req, res) => {
  const filter = req.body;
  try {
    const response = await searchService.getSearch(filter);
    res.status(200).json(response);  // ✅ No extra wrapping
  } catch (error) {
    logger.error(`Error in getSearch: ${error.message}`);
    res.status(500).send(error.message);
  }
};

const getSearchSuggestion = async (req, res) => {
  try {
    const response = await searchService.getSearchSuggestion(req.query.search);
    res
      .status(200)
      .json({
        message: "Suggestions Fetched Successfully",
        suggestions: response,
      });
  } catch (error) {
    logger.error(`Error in getSearchSuggestion: ${error.message}`);
    res.status(500).send(error.message);
  }
};

module.exports = {
  getSearch,
  getSearchSuggestion,
};
