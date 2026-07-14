/**
 * ============================================================================
 * Sprint 3.3
 * Understanding the process Object
 * ============================================================================
 */

console.log("======================================");
console.log(" Node.js Process Information");
console.log("======================================");

console.log("\n📦 Node Version:");
console.log(process.version);

console.log("\n💻 Platform:");
console.log(process.platform);

console.log("\n🏗️ Architecture:");
console.log(process.arch);

console.log("\n📂 Current Working Directory:");
console.log(process.cwd());

console.log("\n🆔 Process ID:");
console.log(process.pid);

console.log("\n📝 Command Line Arguments:");
console.log(process.argv);

console.log("\n🌍 Environment:");
console.log(process.env.NODE_ENV || "Not Set");

console.log("\n======================================");
console.log("Process inspection complete.");
console.log("======================================");