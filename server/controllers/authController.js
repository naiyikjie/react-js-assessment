const { StatusCodes } = require("http-status-codes");
const { mapErrorToStatusCode } = require("../utils/errorMapper");
const authService = require("../services/authService");

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Username and password are required",
        data: null,
      });
    }

    const data = await authService.login(username, password);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Login successful",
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

const forgotPassword = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Username is required",
        data: null,
      });
    }

    const data = await authService.forgotPassword(username);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Password reset email sent",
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

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, confirmPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Current password, new password, and confirm password are required",
        data: null,
      });
    }

    if (newPassword !== confirmPassword) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "New password and confirm password do not match",
        data: null,
      });
    }

    const userId = req.user.userId;
    const data = await authService.changePassword(userId, currentPassword, newPassword);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Password changed successfully",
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

const logout = async (req, res) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader?.split(" ")[1];

    if (!token) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Token required for logout",
        data: null,
      });
    }

    const data = await authService.logout(token);
    res.status(StatusCodes.OK).json({
      success: true,
      message: "Logout successful",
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

module.exports = {
  login,
  forgotPassword,
  changePassword,
  logout,
};
