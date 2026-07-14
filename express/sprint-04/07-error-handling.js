const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
    {
        id: 1,
        name: "Naruto",
        role: "Backend AI Engineer"
    }
];

app.get("/users/:id", (req, res) => {

    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        data: user
    });

});

app.post("/users", (req, res) => {

    const { name, role } = req.body;

    if (!name || !role) {
        return res.status(400).json({
            success: false,
            message: "Name and role are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        role
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        data: newUser
    });

});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Global Error Handler
app.use((err, req, res, next) => {

    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });

});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});