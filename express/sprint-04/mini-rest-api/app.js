const express = require("express");

const userRoutes = require("./routes/userRoutes");

const app = express();

const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        project: "BE-21 Mini REST API",
        status: "Running"
    });
});

app.use("/users", userRoutes);

app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

app.listen(PORT, () => {
    console.log("==================================");
    console.log("🚀 Mini REST API Started");
    console.log(`🌐 http://localhost:${PORT}`);
    console.log("==================================");
});