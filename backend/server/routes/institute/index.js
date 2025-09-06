const express = require("express");
const instituteRoutes = require("./instituteRoutes");

const instituteRouter = express.Router();

instituteRouter.use("/institute", instituteRoutes);

module.exports = instituteRouter;
