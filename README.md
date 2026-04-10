# Task Manager

A full-stack Task Manager built with **React** (frontend) and **Node.js / Express** (backend).

---

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | React 18, Vite          |
| Backend  | Node.js, Express        |
| Storage  | In-memory (array store) |
| Styling  | Plain CSS, DM Mono/Sans |

---

## Project Structure

```
task-manager/
├── backend/
│   ├── src/
│   │   ├── controllers/taskController.js   # CRUD logic
│   │   ├── middleware/errorHandler.js       # Global error handler
│   │   ├── routes/tasks.js                 # Express router
│   │   ├── store.js                        # In-memory data store
│   │   └── index.js                        # App entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/tasks.js                    # Fetch wrappers
    │   ├── components/
    │   │   ├── FilterBar.jsx               # All / To Do / Done filter
    │   │   ├── TaskForm.jsx                # Add task form
    │   │   ├── TaskItem.jsx                # Single task row (with inline edit)
    │   │   └── TaskList.jsx                # List + loading/error/empty states
    │   ├── hooks/useTasks.js               # All task state & API calls
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── styles.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## Setup & Running

### Prerequisites
- **Node.js** v18 or higher

### 1. Backend

```bash
cd backend
npm install
npm start
# API runs at http://localhost:4000
```

For development with auto-reload:
```bash
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
# App runs at http://localhost:3000
```

The Vite dev server proxies `/tasks` requests to the backend automatically — no CORS issues.

---

## API Reference

| Method | Endpoint       | Description                         |
|--------|---------------|-------------------------------------|
| GET    | /tasks         | List tasks (optional `?status=completed\|incomplete`) |
| POST   | /tasks         | Create a task `{ title: string }`   |
| PATCH  | /tasks/:id     | Update `{ completed?, title? }`     |
| DELETE | /tasks/:id     | Delete a task                       |

### Example request

```bash
# Create a task
curl -X POST http://localhost:4000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write tests"}'

# Toggle completed
curl -X PATCH http://localhost:4000/tasks/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

---

## Features

### Core
- View all tasks
- Add a new task (with validation)
- Mark a task as complete / incomplete
- Delete a task
- Loading and error states throughout

### Bonus (all implemented)
- Filter tasks by All / To Do / Done
- Inline edit task title (double-click the title, or click the ✎ button)
- Tasks persist within the server session (in-memory store)

---

## Assumptions & Trade-offs

- **In-memory storage** — tasks reset when the backend restarts. This is intentional per the assignment scope. Swapping to SQLite or a database would only require changing `store.js` and the controller.
- **No auth** — out of scope for this exercise.
- **Vite proxy** — used in dev to avoid CORS config. In production, the backend would be deployed separately and the frontend would point to its absolute URL via an env variable.
- **Single file CSS** — kept flat and BEM-ish for readability over a CSS module setup, which would be the choice in a larger codebase.
