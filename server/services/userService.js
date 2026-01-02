const { readJSONFile, writeJSONFile } = require("../utils/fileUtils");

class UserService {
  findByUsername(username) {
    const users = readJSONFile("users.json");
    const user = users.find((u) => u.username === username);

    if (!user) {
      throw new Error("User not found");
    }

    return { user, users };
  }

  findById(userId) {
    const users = readJSONFile("users.json");
    const user = users.find((u) => u.id === userId);

    if (!user) {
      throw new Error("User not found");
    }

    return { user, users };
  }

  updateUser(userId, updateData) {
    const { users } = this.findById(userId);

    const updatedUsers = users.map((u) => (u.id === userId ? { ...u, ...updateData } : u));

    writeJSONFile("users.json", updatedUsers);
    return updatedUsers.find((u) => u.id === userId);
  }
}

module.exports = new UserService();
