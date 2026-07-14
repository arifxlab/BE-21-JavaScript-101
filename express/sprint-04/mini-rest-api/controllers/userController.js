const users = require("../data/users");

const getAllUsers = (req, res) => {
    res.json(users);
};

const getUserById = (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);
};

const createUser = (req, res) => {
    const { name, role } = req.body;

    if (!name || !role) {
        return res.status(400).json({
            message: "Name and role are required"
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        role
    };

    users.push(newUser);

    res.status(201).json(newUser);
};

const updateUser = (req, res) => {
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
};

const deleteUser = (req, res) => {
    const id = Number(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted successfully"
    });
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
};