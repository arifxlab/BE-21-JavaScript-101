/**
 * Sprint 2.2
 * Understanding the Call Stack
 */

console.log("Program Started");

function prepareDatabase() {
    console.log("Preparing Database...");
}

function startServer() {
    console.log("Starting Express Server...");
}

function application() {
    console.log("Application Booting...");

    prepareDatabase();

    startServer();

    console.log("Application Ready.");
}

application();

console.log("Program Finished");