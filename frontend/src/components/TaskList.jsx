import TaskItem from "./TaskItem";

export default function TaskList({ tasks, loading, error, onToggle, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Loading tasks…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box state-box--error">
        <span className="state-box__icon">⚠</span>
        <p>{error}</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="state-box">
        <span className="state-box__icon">○</span>
        <p>No tasks here. Add one above.</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
