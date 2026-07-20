# Task API

A simple RESTful CRUD API built using **Node.js**, **Express.js**, and **Swagger UI**. This project demonstrates the four basic CRUD (Create, Read, Update, Delete) operations using an **in-memory array** without a database.

## Features

- Create a new task
- Read all tasks
- Read a task by ID
- Update an existing task
- Delete a task
- Input validation
- Proper HTTP status codes
- Interactive API documentation using Swagger UI

---

## Technologies Used

- Node.js
- Express.js
- Swagger UI Express
- OpenAPI 3.0
- Git & GitHub

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/Faizalempire/TASK_API_CRUD.git
```

### 2. Navigate into the project folder

```bash
cd express
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the server

```bash
node index.js
```

The server will start at:

```
http://localhost:3000
```

Swagger UI:

```
http://localhost:3000/docs
```

---

# API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | / | API Information |
| GET | /health | Health Check |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get a task by ID |
| POST | /tasks | Create a new task |
| PUT | /tasks/:id | Update an existing task |
| DELETE | /tasks/:id | Delete a task |

---

# Example curl Request

```bash
curl -i http://localhost:3000/tasks
```

Example Response

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

[
  {
    "id": 1,
    "title": "Learn Express",
    "done": false
  },
  {
    "id": 2,
    "title": "Buy Milk",
    "done": true
  },
  {
    "id": 3,
    "title": "Finish Assignment",
    "done": false
  }
]
```

---

# Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Request successful |
| 201 | Resource created successfully |
| 204 | Resource deleted successfully |
| 400 | Invalid request body |
| 404 | Resource not found |

---

# Swagger UI

Swagger provides interactive API documentation.

After running the server, open:

```
http://localhost:3000/docs
```

Take a screenshot of your Swagger UI and save it in a folder named **docs**.

Project structure:

```
express/
│
├── docs/
│   └── swagger.png
│
├── index.js
├── openapi.json
├── package.json
└── README.md
```

Below is the interactive Swagger UI documentation for the Task API.
## Swagger UI

Below is the interactive Swagger UI documentation for the Task API.

![Swagger UI](docs/Swagger.png)

---

# Project Structure

```
express/
│
├── index.js
├── openapi.json
├── package.json
├── package-lock.json
├── README.md
├── docs/
│   └── swagger.png
└── node_modules/
```

---

# Future Improvements

- Connect to MongoDB
- Add user authentication using JWT
- Store tasks permanently in a database
- Add pagination and filtering
- Deploy the API using Render or Railway

---

## Author

**Faizal S**

Backend Engineering Internship Assignment
FlyRank AI