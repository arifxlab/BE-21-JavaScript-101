# BE-21 JavaScript 101 Cheat Sheet

A quick reference guide for the core JavaScript, Node.js, and Express.js concepts covered throughout the FlyRank Backend AI Engineering Internship.

---

# JavaScript Fundamentals

## Variables

```javascript
let age = 21;
const name = "Naruto";
```

* `let` → Mutable variable
* `const` → Immutable reference

---

## Primitive Data Types

* String
* Number
* Boolean
* Null
* Undefined
* BigInt
* Symbol

---

## Objects

```javascript
const user = {
    name: "Naruto",
    role: "Backend AI Engineer"
};
```

Access properties:

```javascript
user.name
```

---

## Arrays

```javascript
const skills = ["Java", "Python", "Node.js"];
```

Useful methods:

```javascript
push()
pop()
find()
filter()
map()
forEach()
```

---

## Functions

```javascript
function greet(name) {
    return `Hello ${name}`;
}
```

Arrow Function:

```javascript
const greet = (name) => `Hello ${name}`;
```

---

## ES6 Features

### Template Literals

```javascript
`Hello ${name}`
```

### Destructuring

```javascript
const { name, role } = user;
```

### Spread Operator

```javascript
const newArray = [...skills];
```

### Rest Parameters

```javascript
function sum(...numbers) {}
```

### Default Parameters

```javascript
function greet(name = "Guest") {}
```

### Optional Chaining

```javascript
user?.profile?.email
```

### Nullish Coalescing

```javascript
const theme = userTheme ?? "light";
```

---

# Asynchronous JavaScript

## Callback

```javascript
setTimeout(() => {
    console.log("Done");
}, 1000);
```

---

## Promise

```javascript
fetchData()
    .then(result => console.log(result))
    .catch(error => console.error(error));
```

---

## Async / Await

```javascript
async function loadData() {
    const data = await fetchData();
    console.log(data);
}
```

---

## Try / Catch

```javascript
try {
    await loadData();
} catch (error) {
    console.error(error);
}
```

---

# Node.js

## Import Module

```javascript
const fs = require("fs");
```

---

## Export Module

```javascript
module.exports = calculator;
```

---

## Built-in Modules

* fs
* path
* os
* process

---

## package.json

Initialize project:

```bash
npm init -y
```

Install dependency:

```bash
npm install express
```

Install development dependency:

```bash
npm install --save-dev nodemon
```

---

# Express.js

## Create Server

```javascript
const express = require("express");

const app = express();

app.listen(3000);
```

---

## Middleware

```javascript
app.use(express.json());
```

Custom Middleware:

```javascript
app.use((req, res, next) => {
    next();
});
```

---

## Routes

```javascript
app.get("/", handler);

app.post("/users", handler);

app.put("/users/:id", handler);

app.delete("/users/:id", handler);
```

---

## Route Parameters

```javascript
req.params.id
```

---

## Query Parameters

```javascript
req.query
```

Example:

```text
/users?role=admin
```

---

## Request Body

```javascript
req.body
```

---

## JSON Response

```javascript
res.json({
    message: "Success"
});
```

---

## Status Codes

```javascript
res.status(201).json(data);
```

Common codes:

| Code | Meaning               |
| ---: | --------------------- |
|  200 | OK                    |
|  201 | Created               |
|  400 | Bad Request           |
|  404 | Not Found             |
|  500 | Internal Server Error |

---

# REST API Pattern

| Method | Purpose |
| ------ | ------- |
| GET    | Read    |
| POST   | Create  |
| PUT    | Update  |
| DELETE | Delete  |

---

# Useful npm Commands

```bash
npm install
```

Install project dependencies.

```bash
npm run dev
```

Start development server.

```bash
npm start
```

Run the application.

---

# Bruno API Testing

### GET

```
GET http://localhost:3000/users
```

### POST

```
POST http://localhost:3000/users
```

```json
{
  "name": "Naruto",
  "role": "Backend AI Engineer"
}
```

### PUT

```
PUT http://localhost:3000/users/1
```

### DELETE

```
DELETE http://localhost:3000/users/1
```

---

# Project Architecture

```
Client
   │
   ▼
Express Server
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Data
```

---

# Quick Revision Checklist

* Modern JavaScript (ES6+)
* Asynchronous Programming
* Node.js Runtime
* Built-in Modules
* CommonJS Modules
* Express Server
* Routing
* Middleware
* Request & Response
* JSON APIs
* REST Architecture
* Error Handling
* Mini REST API

---

**FlyRank Backend AI Engineering Internship — BE-21 JavaScript 101**
