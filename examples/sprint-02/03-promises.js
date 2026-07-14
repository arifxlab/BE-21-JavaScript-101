/**
 * ============================================================================
 * Sprint 2.3
 * Understanding Promises
 * ============================================================================
 */

console.log("Application Started");

const fetchUser = new Promise((resolve, reject) => {

    console.log("Fetching user from database...");

    setTimeout(() => {

        const success = true;

        if (success) {

            resolve({
                id: 1,
                name: "Naruto",
                role: "Backend AI Engineer"
            });

        } else {

            reject("Database connection failed.");

        }

    }, 3000);

});

fetchUser
    .then((user) => {

        console.log("User Loaded:");
        console.log(user);

    })
    .catch((error) => {

        console.log(error);

    });

console.log("Application Continues...");