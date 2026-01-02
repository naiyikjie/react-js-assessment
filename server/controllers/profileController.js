const { StatusCodes } = require("http-status-codes");
const { mapErrorToStatusCode } = require("../utils/errorMapper");
const profileService = require("../services/profileService");

const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const data = await profileService.getProfile(userId);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Profile retrieved successfully",
      data,
    });
  } catch (error) {
    const statusCode = mapErrorToStatusCode(error.message);
    res.status(statusCode).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

module.exports = { getProfile };
