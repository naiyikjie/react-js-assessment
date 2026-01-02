const userService = require("./userService");
const { generateToken, verifyToken } = require("../utils/jwtUtils");
const { readJSONFile, writeJSONFile } = require("../utils/fileUtils");

class AuthService {
  async login(username, password) {
    const { user } = userService.findByUsername(username);

    if (user.password !== password) {
      throw new Error("Invalid credentials");
    }

    const token = generateToken(user);

    return {
      // Just return data
      token,
      user: {
        id: user.id,
        username: user.username,
      },
    };
  }

  async forgotPassword(username) {
    const { user, users } = userService.findByUsername(username);

    const tempPassword = "temp" + Math.random().toString(36).substring(2, 8);

    const updatedUsers = users.map((u) =>
      u.username === username ? { ...u, password: tempPassword, isTemporary: true } : u
    );

    writeJSONFile("users.json", updatedUsers);

    console.log(`📧 Email sent to ${user.email}: Your temporary password is ${tempPassword}`);

    return {
      // Just return data
      message: `Password reset email sent to ${user.email}`,
      tempPassword,
    };
  }

  async changePassword(userId, currentPassword, newPassword) {
    const { user, users } = userService.findById(userId);

    if (user.password !== currentPassword) {
      throw new Error("Current password is incorrect");
    }

    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, password: newPassword, isTemporary: false } : u));

    writeJSONFile("users.json", updatedUsers);

    return {
      // Just return data
      message: "Password changed successfully",
    };
  }

  async logout(token) {
    const result = verifyToken(token);

    if (!result.success) {
      throw new Error("Invalid token");
    }

    this._addToBlacklist(token, result.data.userId);

    return {
      // Just return data
      message: "Logout successful",
    };
  }

  _addToBlacklist(token, userId) {
    const blacklist = readJSONFile("blacklistedTokens.json");

    const blacklistEntry = {
      token,
      userId,
      blacklistedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    };

    blacklist.push(blacklistEntry);
    writeJSONFile("blacklistedTokens.json", blacklist);
  }
}

module.exports = new AuthService();
