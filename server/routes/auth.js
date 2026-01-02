const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { authenticateToken } = require("../middleware/auth");

// POST /api/auth/login
router.post("/login", authController.login);

// POST /api/auth/forgot-password
router.post("/forgot-password", authController.forgotPassword);

// POST /api/auth/reset-password
router.post("/change-password", authenticateToken, authController.changePassword);

// POST /api/auth/logout
router.post("/logout", authenticateToken, authController.logout);

module.exports = router;
