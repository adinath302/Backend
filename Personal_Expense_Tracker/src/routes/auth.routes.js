const express = require("express");
const authController = require("../controllers/auth.controller");
const router = express.Router();

// Registration
router.post("/register", authController.registerUser);

// login
router.post("/login", authController.loginUser);

// logout
router.post("/logout", authController.logout);

module.exports = router;
