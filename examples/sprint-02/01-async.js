/**
 * ============================================================================
 * BE-21 — JavaScript 101
 * Sprint 2: Asynchronous JavaScript
 * ============================================================================
 *
 * Topic:
 * Synchronous vs Asynchronous Execution
 */

console.log("Application Started");

// Simulate a long-running operation
setTimeout(() => {
    console.log("Database query completed.");
}, 3000);

console.log("Application Continues Running");

console.log("Server Ready");