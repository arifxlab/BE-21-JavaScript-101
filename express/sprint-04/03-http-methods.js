const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/users", (req, res) => {
    res.json({
        method: "GET",
        message: "Fetching all users"
    });
});

app.post("/users", (req, res) => {
    res.json({
        method: "POST",
        message: "Creating a new user",
        body: req.body
    });
});

app.put("/users/:id", (req, res) => {
    res.json({
        method: "PUT",
        message: `Updating user ${req.params.id}`,
        body: req.body
    });
});

app.delete("/users/:id", (req, res) => {
    res.json({
        method: "DELETE",
        message: `Deleting user ${req.params.id}`
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});