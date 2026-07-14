/**
 * ============================================================================
 * Sprint 3.7
 * Modules
 * ============================================================================
 */

const math = require("./modules/math");
const greeting = require("./modules/greeting");

console.log("======================================");
console.log(" Node.js Modules");
console.log("======================================");

console.log();

console.log(greeting.welcome("Naruto"));

console.log();

console.log("10 + 5 =", math.add(10, 5));

console.log("10 - 5 =", math.subtract(10, 5));

console.log("10 * 5 =", math.multiply(10, 5));

console.log();

console.log(greeting.goodbye("Naruto"));

console.log();

console.log("======================================");
console.log("Modules Loaded Successfully");
console.log("======================================");