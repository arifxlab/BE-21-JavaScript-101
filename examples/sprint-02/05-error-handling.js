/**
 * ============================================================================
 * BE-21 — JavaScript 101
 * Sprint 2.5: Error Handling
 * ============================================================================
 */

console.log("🚀 Backend Service Starting...");

function fetchUser() {
    return new Promise((resolve, reject) => {

        console.log("📦 Connecting to database...");

        setTimeout(() => {

            const databaseOnline = false;

            if (databaseOnline) {

                resolve({
                    id: 1,
                    username: "Naruto",
                    role: "Backend AI Engineer"
                });

            } else {

                reject(new Error("Database connection failed."));

            }

        }, 2000);

    });
}

async function startApplication() {

    try {

        const user = await fetchUser();

        console.log("User Loaded:");
        console.log(user);

    } catch (error) {

        console.error("❌ Error:", error.message);

    } finally {

        console.log("Application shutdown complete.");

    }

}

startApplication();

console.log("Server is ready to receive requests...");