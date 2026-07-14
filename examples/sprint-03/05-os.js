/**
 * ============================================================================
 * Sprint 3.5
 * Understanding the os Module
 * ============================================================================
 */

const os = require("os");

console.log("======================================");
console.log(" Node.js Operating System Information");
console.log("======================================");

console.log("\n💻 Operating System:");
console.log(os.type());

console.log("\n🏷️ Platform:");
console.log(os.platform());

console.log("\n🖥️ Hostname:");
console.log(os.hostname());

console.log("\n🏠 Home Directory:");
console.log(os.homedir());

console.log("\n⚙️ CPU Architecture:");
console.log(os.arch());

console.log("\n🧠 CPU Cores:");
console.log(os.cpus().length);

console.log("\n💾 Total Memory (GB):");
console.log((os.totalmem() / 1024 / 1024 / 1024).toFixed(2));

console.log("\n🟢 Free Memory (GB):");
console.log((os.freemem() / 1024 / 1024 / 1024).toFixed(2));

console.log("\n⏳ System Uptime (Hours):");
console.log((os.uptime() / 3600).toFixed(2));

console.log("\n======================================");
console.log("OS inspection complete.");
console.log("======================================");