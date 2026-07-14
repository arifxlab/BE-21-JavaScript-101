const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/users/:id", (req, res) => {
    res.json({
        params: req.params,
        query: req.query
    });
});

app.post("/users", (req, res) => {
    res.status(201).json({
        message: "User received successfully",
        body: req.body,
        headers: req.headers["content-type"]
    });
});

app.get("/status", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is healthy"
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});