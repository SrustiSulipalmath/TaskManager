import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldError, setFieldError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setFieldError("Task title cannot be empty.");
      return;
    }
    setFieldError("");
    setSubmitting(true);
    try {
      await onAdd(trimmed);
      setTitle("");
    } catch (err) {
      setFieldError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__row">
        <input
          className="task-form__input"
          type="text"
          placeholder="Add a new task…"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (fieldError) setFieldError("");
          }}
          disabled={submitting}
          maxLength={200}
        />
        <button className="task-form__btn" type="submit" disabled={submitting}>
          {submitting ? "Adding…" : "+ Add"}
        </button>
      </div>
      {fieldError && <p className="task-form__error">{fieldError}</p>}
    </form>
  );
}
