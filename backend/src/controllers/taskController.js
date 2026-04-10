const { tasks, uuidv4 } = require("../store");

// GET /tasks  — optionally filter by ?status=completed|incomplete
const getAllTasks = (req, res) => {
  const { status } = req.query;

  let result = tasks;
  if (status === "completed") result = tasks.filter((t) => t.completed);
  else if (status === "incomplete") result = tasks.filter((t) => !t.completed);

  res.json(result);
};

// POST /tasks
const createTask = (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "title is required and must be a non-empty string." });
  }

  const task = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  res.status(201).json(task);
};

// PATCH /tasks/:id — update completed status and/or title
const updateTask = (req, res) => {
  const { id } = req.params;
  const { completed, title } = req.body;

  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ error: "Task not found." });

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "completed must be a boolean." });
    }
    task.completed = completed;
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ error: "title must be a non-empty string." });
    }
    task.title = title.trim();
  }

  res.json(task);
};

// DELETE /tasks/:id
const deleteTask = (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) return res.status(404).json({ error: "Task not found." });

  tasks.splice(index, 1);
  res.status(204).send();
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };
