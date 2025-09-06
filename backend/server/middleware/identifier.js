const path = require('path');
const jwt = require('jsonwebtoken');

let jwtSecretKey = process.env.JWT_SECRET || 'heythisissecretkey';

const identifyUser = (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ error: "Unauthorized - Missing token" });
  }

    jwt.verify(token, jwtSecretKey, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Forbidden - Invalid token" });
    }

    req.for = user;
    next();
  });
};


module.exports = {
    identifyUser
};
