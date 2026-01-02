const { verifyToken } = require("../utils/jwtUtils");
const { readJSONFile } = require("../utils/fileUtils");
const { StatusCodes } = require("http-status-codes");

// Helper function to check if a token is blacklisted
const isTokenBlacklisted = (token) => {
  const blacklist = readJSONFile("blacklistedTokens.json");
  return blacklist.some((entry) => entry.token === token);
};

// Middleware to authenticate JWT tokens
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      success: false,
      message: "Access token required",
    });
  }

  if (isTokenBlacklisted(token)) {
    return res.status(StatusCodes.UNAUTHORIZED).json({
      success: false,
      message: "Token has been revoked",
      data: null,
    });
  }

  const result = verifyToken(token);
  if (!result.success) {
    return res.status(StatusCodes.FORBIDDEN).json({
      success: false,
      message: "Invalid or expired token",
    });
  }

  req.user = result.data;
  next();
};

module.exports = { authenticateToken };
