/**
 * ============================================================================
 * Sprint 4.1
 * Your First Express Server
 * ============================================================================
 */

const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (request, response) => {

    response.send("🍥 Welcome to BE-21 Express Server!");

});

app.listen(PORT, () => {

    console.log("======================================");
    console.log("🚀 Express Server Started");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("======================================");

});