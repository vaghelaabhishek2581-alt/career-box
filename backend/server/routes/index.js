const express = require("express");
const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const profileRoutes = require("./profileRoute");
const adminInquiryRoute = require("./admin/index");
const { tokenValidator, verifyAdmin } = require("../middleware/tokenValidator");
const organizationRoutes = require("./oragnization.route");
const inquiryRoutes = require("./inquiry.routes");
const nonAuthRouter = express.Router();
const authRouter = express.Router();
const adminRouter = express.Router();
const searchRoutes = require("./search.route");
const routerV0 = express.Router();

nonAuthRouter.use("/", authRoutes);

authRouter.use("/user", userRoutes);
authRouter.use("/profile", profileRoutes);
authRouter.use("/institute", instituteUserRoutes);

adminRouter.use("/v1", adminInquiryRoute);
instituteRouter.use("/v1", instituteAdminRoutes);

routerV0.use("/auth", nonAuthRouter);
routerV0.use("/api", tokenValidator, authRouter);
routerV0.use("/admin", verifyAdmin, adminRouter);
routerV0.use("/instituteUser", instituteRouter);

module.exports = routerV0;
