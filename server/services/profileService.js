const userService = require("../services/userService");

class ProfileService {
  // Get Profile
  async getProfile(userId) {
    const { user } = userService.findById(userId);

    const { password, ...profileData } = user;

    return profileData;
  }
}

module.exports = new ProfileService();
