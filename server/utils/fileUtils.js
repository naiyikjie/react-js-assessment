const fs = require("node:fs");
const path = require("node:path");

// Read JSON file
const readJSONFile = (filename) => {
  try {
    const filePath = path.join(__dirname, "../data", filename);
    const rawData = fs.readFileSync(filePath);
    return JSON.parse(rawData);
  } catch (error) {
    console.log(`Error reading ${filename}:`, error);
    return [];
  }
};

// Write to JSON file
const writeJSONFile = (filename, data) => {
  try {
    const filePath = path.join(__dirname, "../data", filename);
    const jsonData = JSON.stringify(data, null, 2);
    fs.writeFileSync(filePath, jsonData);
  } catch (error) {
    console.log(`Error writing to ${filename}:`, error);
  }
};

module.exports = {
  readJSONFile,
  writeJSONFile,
};
