/**
 * ============================================================================
 * BE-21 — JavaScript 101
 * Sprint 2.4: Async / Await
 * ============================================================================
 */

console.log("🚀 Backend Service Starting...");

// Simulate fetching a user from a database
function fetchUser() {
    return new Promise((resolve) => {

        console.log("📦 Querying database...");

        setTimeout(() => {

            resolve({
                id: 1,
                username: "Naruto",
                role: "Backend AI Engineer"
            });

        }, 3000);

    });
}

// Async function
async function startApplication() {

    console.log("Starting application...");

    const user = await fetchUser();

    console.log("User Loaded:");
    console.log(user);

    console.log("Application Ready!");
}

startApplication();

console.log("Server Accepting Requests...");