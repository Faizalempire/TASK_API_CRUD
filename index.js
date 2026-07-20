const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./openapi.json");
console.log(swaggerDocument);

const app = express();
app.use(express.json());

const PORT = 3000;

// In-memory database
const tasks = [
    {
        id: 1,
        title: "Learn Express",
        done: false
    },
    {
        id: 2,
        title: "Buy Milk",
        done: true
    },
    {
        id: 3,
        title: "Finish Assignment",
        done: false
    }
];

app.get("/", (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

app.get("/health", (req, res) => {
    res.json({
        status: "ok"
    });
});

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.get("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);
    // function(task) { return task.id === id; }

    if (!task) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    res.json(task);
});

app.post("/tasks", (req, res) => {

    // Get title from request body
    const title = req.body.title;

    // Validation
    if (!title || title.trim() === "") {
        return res.status(400).json({
            error: "Title is required"
        });
    }

    // Generate next id
    const newId = tasks.length + 1;

    // Create new task object
    const newTask = {
        id: newId,
        title: title,
        done: false
    };

    // Add task to array
    tasks.push(newTask);

    // Return created task
    res.status(201).json(newTask);

});

app.put("/tasks/:id",(req,res) => {
    const id = parseInt(req.params.id);
    const task =tasks.find(task => task.id === id);

    if(!task){
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }
    const {title, done} = req.body; 
    if (
        title === undefined && title.trim() === "" && typeof done !== "boolean"
    ) {
        return res.status(400).json({
            error: "Title and done are required"
        });
    }
    
    task.title ="buy milk";
    task.done = true;

    res.json(task);
});
app.delete("/tasks/:id", (req, res) => {

    // Get id from URL
    const id = parseInt(req.params.id);

    // Find index of task
    const index = tasks.findIndex(function(task) {
        return task.id === id;
    });

    // If task doesn't exist
    if (index === -1) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    // Remove task from array
    tasks.splice(index, 1);
    // start at index 1, remove 1 element

    // Return 204 No Content
    res.status(204).send();

});
app.use(
    "/docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});