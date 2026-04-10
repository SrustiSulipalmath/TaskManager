import { useState } from "react";

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const [busy, setBusy] = useState(false);

  const handleToggle = async () => {
    setBusy(true);
    try { await onToggle(task.id, !task.completed); }
    finally { setBusy(false); }
  };

  const handleDelete = async () => {
    setBusy(true);
    try { await onDelete(task.id); }
    finally { setBusy(false); }
  };

  const handleEditSave = async () => {
    const trimmed = draft.trim();
    if (!trimmed || trimmed === task.title) { setEditing(false); return; }
    setBusy(true);
    try {
      await onEdit(task.id, trimmed);
      setEditing(false);
    } finally {
      setBusy(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleEditSave();
    if (e.key === "Escape") { setDraft(task.title); setEditing(false); }
  };

  return (
    <li className={`task-item${task.completed ? " task-item--done" : ""}`}>
      <button
        className="task-item__check"
        onClick={handleToggle}
        disabled={busy}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
      >
        {task.completed ? "✓" : ""}
      </button>

      <div className="task-item__body">
        {editing ? (
          <input
            className="task-item__edit-input"
            value={draft}
            autoFocus
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleEditSave}
            onKeyDown={handleKeyDown}
            maxLength={200}
          />
        ) : (
          <span
            className="task-item__title"
            onDoubleClick={() => { setDraft(task.title); setEditing(true); }}
            title="Double-click to edit"
          >
            {task.title}
          </span>
        )}
        <span className="task-item__date">
          {new Date(task.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
        </span>
      </div>

      <div className="task-item__actions">
        {!editing && (
          <button
            className="task-item__action task-item__action--edit"
            onClick={() => { setDraft(task.title); setEditing(true); }}
            disabled={busy}
            aria-label="Edit task"
          >
            ✎
          </button>
        )}
        <button
          className="task-item__action task-item__action--delete"
          onClick={handleDelete}
          disabled={busy}
          aria-label="Delete task"
        >
          ✕
        </button>
      </div>
    </li>
  );
}
