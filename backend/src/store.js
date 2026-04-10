const { v4: uuidv4 } = require("uuid");

// In-memory store — seeded with a couple of example tasks
const tasks = [
  {
    id: uuidv4(),
    title: "Read the project brief",
    completed: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    title: "Set up the development environment",
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

module.exports = { tasks, uuidv4 };
