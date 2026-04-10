import { useState, useEffect, useCallback } from "react";
import * as api from "../api/tasks";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | completed | incomplete
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.fetchTasks(filter === "all" ? null : filter);
      setTasks(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  const addTask = async (title) => {
    const task = await api.createTask(title);
    if (filter === "all" || filter === "incomplete") {
      setTasks((prev) => [...prev, task]);
    }
    return task;
  };

  const toggleTask = async (id, completed) => {
    const updated = await api.updateTask(id, { completed });
    setTasks((prev) =>
      filter === "all"
        ? prev.map((t) => (t.id === id ? updated : t))
        : prev.filter((t) => t.id !== id)
    );
  };

  const editTask = async (id, title) => {
    const updated = await api.updateTask(id, { title });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const removeTask = async (id) => {
    await api.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return { tasks, filter, setFilter, loading, error, addTask, toggleTask, editTask, removeTask };
}
