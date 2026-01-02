const express = require("express");
const router = express.Router();

const { getProfile } = require("../controllers/profileController");
const { authenticateToken } = require("../middleware/auth");

// POST /api/profile
router.post("/", authenticateToken, getProfile);

module.exports = router;
