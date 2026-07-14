/**
 * ============================================================================
 * Sprint 3.4
 * Understanding the path Module
 * ============================================================================
 */

const path = require("path");

console.log("======================================");
console.log(" Node.js Path Module");
console.log("======================================");

console.log("\n📂 Current Directory:");
console.log(__dirname);

console.log("\n📄 Current File:");
console.log(__filename);

const assetsPath = path.join(__dirname, "..", "..", "assets");

console.log("\n📁 Assets Folder:");
console.log(assetsPath);

const readmePath = path.join(process.cwd(), "README.md");

console.log("\n📘 README Path:");
console.log(readmePath);

console.log("\n🧩 File Name:");
console.log(path.basename(__filename));

console.log("\n📦 Extension:");
console.log(path.extname(__filename));

console.log("\n📂 Directory Name:");
console.log(path.dirname(__filename));

console.log("\n======================================");
console.log("Path module demonstration complete.");
console.log("======================================");