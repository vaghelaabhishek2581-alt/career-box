require("dotenv").config();
const jwt = require("jsonwebtoken");
const models = require("../models");
const { getUserOrganizationDetails } = require("../helpers/authHelper");

let jwtSecretKey = process.env.JWT_SECRET || "your_jwt_secret";

const tokenValidator = (req, res, next) => {
  const token = req.header("Authorization");
  let organizationId = req.header("organizationId");

  if (!token) {
    return res.status(401).json({ error: "Unauthorized - Missing token" });
  }
  jwt.verify(token, jwtSecretKey, async (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Forbidden - Invalid token" });
    }
    if (user.isVerified === false) {
      return res.status(403).json({ error: "Forbidden - User not onboarded" });
    }
    req.user = user;
    req.organizationId = organizationId;
    next();
  });
};

const verifyAdmin = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ error: "Unauthorized - Missing token" });
  }

  jwt.verify(token, jwtSecretKey, (err, user) => {
    console.log(user);
    if (err) {
      return res.status(403).json({ error: "Forbidden - Invalid token" });
    }
    if (!user || user.role !== "admin") {
      return res
        .status(403)
        .json({ error: "Forbidden - Admin access required" });
    }
    req.user = user;
    next();
  });
};

const verifyInstitute = (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) {
    return res.status(401).json({ error: "Unauthorized - Missing token" });
  }

  jwt.verify(token, jwtSecretKey, (err, user) => {
    if (err) {
      console.log(user);
      return res.status(403).json({ error: "Forbidden - Invalid token" });
    }
  });
};

module.exports = {
  tokenValidator,
  verifyInstitute,
  verifyAdmin,
};
