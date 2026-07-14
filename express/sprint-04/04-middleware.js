const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

// Custom Middleware
app.use((req, res, next) => {
    console.log("--------------------------------");
    console.log(`${req.method} ${req.url}`);
    console.log("Request received at:", new Date().toLocaleString());
    console.log("--------------------------------");

    next();
});

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Express Middleware!"
    });
});

app.get("/users", (req, res) => {
    res.json({
        users: [
            {
                id: 1,
                name: "Naruto"
            },
            {
                id: 2,
                name: "Sasuke"
            }
        ]
    });
});

app.post("/users", (req, res) => {
    res.status(201).json({
        message: "User created successfully",
        data: req.body
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});