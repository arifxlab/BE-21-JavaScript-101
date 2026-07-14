/**
 * ============================================================================
 * Sprint 3.6
 * File System Module
 * ============================================================================
 */

const fs = require("fs");
const path = require("path");

console.log("======================================");
console.log(" Node.js File System");
console.log("======================================");

const dataDirectory = path.join(__dirname, "data");
const filePath = path.join(dataDirectory, "student.txt");

// Create directory if it doesn't exist
if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory);
    console.log("📁 Data directory created.");
}

// Write a file
fs.writeFileSync(
    filePath,
    "Name: Naruto\nTrack: Backend AI Engineering\nSprint: 3"
);

console.log("✅ File written successfully.");

// Read the file
const content = fs.readFileSync(filePath, "utf8");

console.log("\n📄 File Content:");
console.log(content);

// Append additional content
fs.appendFileSync(filePath, "\nStatus: Learning Node.js");

console.log("\n✍️ New line appended.");

// Read again
const updatedContent = fs.readFileSync(filePath, "utf8");

console.log("\n📄 Updated File:");

console.log(updatedContent);

console.log("\n======================================");
console.log("File System demonstration complete.");
console.log("======================================");