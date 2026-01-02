const { StatusCodes } = require("http-status-codes");

const mapErrorToStatusCode = (errorMessage) => {
  const errorMap = {
    // Authentication errors
    "Invalid credentials": StatusCodes.UNAUTHORIZED,
    "Access token required": StatusCodes.UNAUTHORIZED,
    "Invalid or expired token": StatusCodes.FORBIDDEN,
    "Token has been revoked": StatusCodes.UNAUTHORIZED,

    // Validation errors
    "Username and password are required": StatusCodes.BAD_REQUEST,
    "Username is required": StatusCodes.BAD_REQUEST,
    "New password and confirm password do not match": StatusCodes.BAD_REQUEST,
    "Current password is incorrect": StatusCodes.BAD_REQUEST,

    // Resource errors
    "User not found": StatusCodes.NOT_FOUND,
    "Product not found": StatusCodes.NOT_FOUND,

    // Conflict errors
    "Username already exists": StatusCodes.CONFLICT,
  };

  return errorMap[errorMessage] || StatusCodes.INTERNAL_SERVER_ERROR;
};

module.exports = { mapErrorToStatusCode };
