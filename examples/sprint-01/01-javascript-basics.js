/**
 * ============================================================================
 * BE-21 — JavaScript 101
 * Sprint 1: JavaScript Fundamentals (ES6+)
 * ============================================================================
 *
 * This file demonstrates the core JavaScript features used in modern
 * backend development with Node.js and Express.
 *
 * Author: Arif Khan
 * Project: BE-21-JavaScript-101
 */

// ============================================================================
// 1. Variables
// ============================================================================

console.log("\n===== Variables =====");

const projectName = "BE-21-JavaScript-101";
let sprintNumber = 1;

console.log(projectName);
console.log(`Current Sprint: ${sprintNumber}`);

// let can be reassigned
sprintNumber = 2;
console.log(`Updated Sprint: ${sprintNumber}`);

// ============================================================================
// 2. Primitive Data Types
// ============================================================================

console.log("\n===== Primitive Data Types =====");

const username = "Naruto";
const age = 22;
const isBackendEngineer = true;
const score = null;
let futureGoal;

console.log(typeof username);
console.log(typeof age);
console.log(typeof isBackendEngineer);
console.log(score);
console.log(futureGoal);

// ============================================================================
// 3. Objects
// ============================================================================

console.log("\n===== Objects =====");

const user = {
    id: 1,
    name: "Naruto",
    role: "Backend AI Engineer",
    active: true
};

console.log(user);
console.log(user.name);
console.log(user.role);

// ============================================================================
// 4. Arrays
// ============================================================================

console.log("\n===== Arrays =====");

const technologies = [
    "Java",
    "Python",
    "Node.js",
    "Express",
    "PostgreSQL"
];

console.log(technologies);
console.log(technologies[2]);

// ============================================================================
// 5. Functions
// ============================================================================

console.log("\n===== Functions =====");

function greet(name) {
    return `Welcome ${name}!`;
}

console.log(greet("Naruto"));

// ============================================================================
// 6. Arrow Functions
// ============================================================================

console.log("\n===== Arrow Functions =====");

const square = (number) => number * number;

console.log(square(5));

// ============================================================================
// 7. Template Literals
// ============================================================================

console.log("\n===== Template Literals =====");

const framework = "Express";

console.log(`Learning ${framework} for backend development.`);

// ============================================================================
// 8. Destructuring
// ============================================================================

console.log("\n===== Destructuring =====");

const apiResponse = {
    status: 200,
    message: "Success",
    data: {
        id: 10,
        username: "naruto"
    }
};

const { status, message } = apiResponse;

console.log(status);
console.log(message);

// ============================================================================
// 9. Spread Operator
// ============================================================================

console.log("\n===== Spread Operator =====");

const backendStack = ["Node.js", "Express"];
const databaseStack = ["PostgreSQL", "Redis"];

const fullStack = [...backendStack, ...databaseStack];

console.log(fullStack);

// ============================================================================
// 10. Rest Parameters
// ============================================================================

console.log("\n===== Rest Parameters =====");

function total(...numbers) {
    return numbers.reduce((sum, number) => sum + number, 0);
}

console.log(total(5, 10, 15));

// ============================================================================
// 11. Default Parameters
// ============================================================================

console.log("\n===== Default Parameters =====");

function createUser(name = "Guest") {
    return `User: ${name}`;
}

console.log(createUser());
console.log(createUser("Naruto"));

// ============================================================================
// 12. Optional Chaining
// ============================================================================

console.log("\n===== Optional Chaining =====");

const developer = {
    profile: {
        github: "arifxlab"
    }
};

console.log(developer.profile?.github);
console.log(developer.social?.linkedin);

// ============================================================================
// 13. Nullish Coalescing
// ============================================================================

console.log("\n===== Nullish Coalescing =====");

const theme = null;

console.log(theme ?? "light");

// ============================================================================
// Sprint Complete
// ============================================================================

console.log("\n✅ Sprint 1 JavaScript Fundamentals Completed!");