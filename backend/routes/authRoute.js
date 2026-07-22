const express = require("express");

const router = express.Router();
const {
  registerController,
  loginController,
  logoutController,
  profileController,
} = require("../controllers/authcontroller");
const { authMiddleware } = require("../middleware/authMiddleware");

router.post("/register", registerController);

router.post("/login", loginController);

router.post("/logout", logoutController);

router.get("/me", authMiddleware, profileController);

module.exports = router;
