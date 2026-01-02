require("dotenv").config();

const jwt = require("jsonwebtoken");

// Generate JWT token
const JWT_SECRET = process.env.JWT_SECRET || "react-js-assessment-secret-key";

const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user.id,
      username: user.username,
    },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
};

// Verify JWT Token
const verifyToken = (token) => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return {
      success: true,
      data: decoded,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

module.exports = { generateToken, verifyToken };
