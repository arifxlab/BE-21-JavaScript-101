const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
    {
        id: 1,
        name: "Naruto",
        role: "Backend AI Engineer"
    },
    {
        id: 2,
        name: "Sasuke",
        role: "Software Engineer"
    }
];

// GET all users
app.get("/users", (req, res) => {
    res.json(users);
});

// GET user by ID
app.get("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
});

// POST new user
app.post("/users", (req, res) => {
    const { name, role } = req.body;

    const newUser = {
        id: users.length + 1,
        name,
        role
    };

    users.push(newUser);

    res.status(201).json(newUser);
});

// PUT update user
app.put("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name ?? user.name;
    user.role = req.body.role ?? user.role;

    res.json(user);
});

// DELETE user
app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    users = users.filter(user => user.id !== id);

    res.json({
        message: "User deleted successfully"
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});