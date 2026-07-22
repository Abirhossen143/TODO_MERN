const router = require("express").Router();

const taskRoute = require("./routes");
const authRoute = require("./authRoute");

// @ task Route
router.use("/api/v1", taskRoute);
// @ auth Route
router.use("/api/v1/auth", authRoute);
module.exports = router;
