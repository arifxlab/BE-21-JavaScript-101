# BE-21 JavaScript 101

A professional learning repository created as part of the **FlyRank Backend AI Engineering Internship**.

This repository documents the journey from JavaScript fundamentals to building backend applications using **Node.js** and **Express.js**. The project emphasizes practical, hands-on learning through incremental sprints that mirror real backend development workflows.

---

# Project Objectives

This project was created to:

* Learn modern JavaScript (ES6+)
* Understand backend-oriented JavaScript programming
* Master asynchronous programming concepts
* Explore the Node.js runtime and built-in modules
* Build backend applications with Express.js
* Understand routing and middleware
* Create RESTful APIs
* Apply clean project organization
* Build a strong foundation for Backend AI Engineering

---

# Topics Covered

## Sprint 1 – JavaScript Fundamentals

* Variables (`let` & `const`)
* Primitive Data Types
* Objects & Arrays
* Functions
* Arrow Functions
* Template Literals
* Destructuring
* Spread Operator
* Rest Parameters
* Default Parameters
* Optional Chaining
* Nullish Coalescing

## Sprint 2 – Asynchronous JavaScript

* Call Stack
* Event Loop
* Callbacks
* Promises
* Async / Await
* Error Handling

## Sprint 3 – Node.js Fundamentals

* Node.js Runtime
* npm & package.json
* CommonJS Modules
* Global Objects
* Process Module
* Path Module
* Operating System Module
* File System Module

## Sprint 4 – Express.js Fundamentals

* Creating an Express Server
* Routing
* HTTP Methods
* Middleware
* Request & Response Objects
* JSON APIs
* Error Handling
* Mini REST API

---

# Project Structure

```text
BE-21-JavaScript-101/
│
├── assets/
├── diagrams/
│
├── examples/
│   ├── sprint-01/
│   ├── sprint-02/
│   └── sprint-03/
│
├── express/
│   └── sprint-04/
│       ├── 01-first-server.js
│       ├── 02-routing.js
│       ├── 03-http-methods.js
│       ├── 04-middleware.js
│       ├── 05-request-response.js
│       ├── 06-json-api.js
│       ├── 07-error-handling.js
│       └── mini-rest-api/
│           ├── app.js
│           ├── controllers/
│           ├── routes/
│           └── data/
│
├── README.md
├── PRESENTATION.md
├── CHEATSHEET.md
├── package.json
├── .gitignore
└── LICENSE
```

---

# Technologies Used

* JavaScript (ES6+)
* Node.js
* Express.js
* npm
* Bruno
* Git
* GitHub

---

# Getting Started

## Clone the Repository

```bash
git clone https://github.com/arifxlab/BE-21-JavaScript-101.git
```

## Install Dependencies

```bash
npm install
```

## Run JavaScript Examples

```bash
node examples/sprint-01/01-javascript-basics.js
```

## Run the Mini REST API

```bash
node express/sprint-04/mini-rest-api/app.js
```

Server Address:

```text
http://localhost:3000
```

---

# Mini REST API Endpoints

| Method | Endpoint   | Description             |
| ------ | ---------- | ----------------------- |
| GET    | /          | Home Endpoint           |
| GET    | /users     | Retrieve All Users      |
| GET    | /users/:id | Retrieve User by ID     |
| POST   | /users     | Create a New User       |
| PUT    | /users/:id | Update an Existing User |
| DELETE | /users/:id | Delete a User           |

---

# Learning Outcomes

After completing this project, I gained practical experience with:

* Modern JavaScript syntax (ES6+)
* Asynchronous programming patterns
* The Node.js runtime
* Node.js built-in modules
* Express.js fundamentals
* HTTP request and response handling
* Middleware
* REST API development
* Modular backend architecture
* API testing using Bruno

---

# Sprint Progress

* [x] Sprint 0 – Project Setup
* [x] Sprint 1 – JavaScript Fundamentals
* [x] Sprint 2 – Asynchronous JavaScript
* [x] Sprint 3 – Node.js Fundamentals
* [x] Sprint 4 – Express.js Fundamentals
* [x] Mini REST API
* [ ] Repository Documentation
* [ ] GitHub Portfolio Polish

---

# Future Improvements

* Environment Variables (.env)
* Request Validation
* JWT Authentication
* MongoDB Integration
* PostgreSQL Integration
* Docker Support
* Logging
* Unit Testing
* Deployment

---

# Learning Philosophy

Every example in this repository was developed with backend engineering in mind.

Rather than focusing solely on JavaScript syntax, the project demonstrates how JavaScript concepts translate into real-world backend development using Node.js and Express. Each sprint builds upon the previous one, reinforcing core concepts through practical implementation.

---

# Author

**Arif Khan**

Software Engineering Student

Backend AI Engineering Intern

GitHub: https://github.com/arifxlab

---

# License

This project is licensed under the MIT License.
 