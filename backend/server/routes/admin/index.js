const express = require("express");
const businessRoutes = require("./businessRoutes");
const instituteRoutes = require("./instituteRoutes");
const courseRoutes = require("./course.route");
const studentInquirieRoutes = require("./studentInquirie.route");
const examRoutes = require("./exam.route");
const userRoutes = require('./userRoute');
const generalInquiryRoutes = require("./generalInquiry.routes");
const adminRouter = express.Router();

adminRouter.use("/business", businessRoutes);
adminRouter.use("/user", userRoutes);
adminRouter.use("/general-inquiry", generalInquiryRoutes);
adminRouter.use("/student-inquirie", studentInquirieRoutes);
adminRouter.use("/institute", instituteRoutes);
adminRouter.use("/course", courseRoutes);
adminRouter.use("/exam", examRoutes);

module.exports = adminRouter;
