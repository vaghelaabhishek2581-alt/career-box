const logger = require("../utils/logger");
const userService = require("../services/userService");

const bcrypt = require("bcrypt");

const createPassword = async (req, res) => {
  const { password } = req.body;
  const data = req.user;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const response = await userService.createPassword(
      data.email,
      hashedPassword
    );
    res.status(200).json({
      success: true,
      message: response,
    });
  } catch (error) {
    logger.error(`Error in createPassword: ${error.message}`);
    res.status(500).send(error.message);
  }
};

const profileDetails = async (req, res) => {
  const { fullName, email, gender, dob, city } = req.body;
  try {
    const response = await userService.userprofileDetails(
      req.user.id,
      fullName,
      email,
      gender,
      dob,
      city
    );
    res.status(200).json(response);
  } catch (error) {
    logger.error(`Error in onBording new user: ${error.message}`);
    res.status(500).send(error.message);
  }
};

const addEducationDetails = async (req, res) => {
  const { fullName, email, gender, dob, city } = req.body;
  try {
    const response = await userService.addEducationDetails(
      req.user.id,
      fullName,
      email,
      gender,
      dob,
      city
    );
    res.status(200).json(response);
  } catch (error) {
    logger.error(`Error in onBording new user: ${error.message}`);
    res.status(500).send(error.message);
  }
};

const userOnBording = async (req, res) => {
  const data = req.body;

  try {
    const response = await userService.userOnBording(data);
    res.status(200).json(response);
  } catch (error) {
    logger.error(`Error in onBording new user: ${error.message}`);
    res.status(500).send(error.message);
  }
};
module.exports = {
  userOnBording,
  profileDetails,
  addEducationDetails,
  createPassword,
};
