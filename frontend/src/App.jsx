import { useTasks } from "./hooks/useTasks";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import "./styles.css";

export default function App() {
  const { tasks, filter, setFilter, loading, error, addTask, toggleTask, editTask, removeTask } =
    useTasks();

  const done = tasks.filter((t) => t.completed).length;
  const total = tasks.length;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Tasks</h1>
        {!loading && !error && (
          <span className="app__progress">
            {done}/{total} done
          </span>
        )}
      </header>

      <TaskForm onAdd={addTask} />

      <FilterBar current={filter} onChange={setFilter} />

      <TaskList
        tasks={tasks}
        loading={loading}
        error={error}
        onToggle={toggleTask}
        onEdit={editTask}
        onDelete={removeTask}
      />
    </div>
  );
}
