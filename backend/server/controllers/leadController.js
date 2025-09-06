const logger = require("../utils/logger");
const leadService = require("../services/leadService");

const postLead = async (req, res) => {
  const data = req.body;

  try {
    const response = await leadService.postLead(data);
    res
      .status(200)
      .json({ data: response, message: "Our Team Will Contact you Shortly" });
  } catch (error) {
    logger.error(`Error in onBording new user: ${error.message}`);
    res.status(500).send(error.message);
  }
};


const applyToCourses = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId, message = "", source = "website" } = req.body;

    if (!courseId) {
      return res.status(400).json({ message: "Course ID is required" });
    }

    const leadData = {
      userId,
      organizationCourseId: courseId,
      message,
      source
    };

    const { alreadyApplied, lead } = await leadService.applyToCourses(leadData);

    if (alreadyApplied) {
      return res.status(409).json({
        message: "You have already applied to this course."
      });
    }

    res.status(200).json({
      data: lead,
      message: "Application submitted successfully."
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = {
  postLead,
  applyToCourses,
};
