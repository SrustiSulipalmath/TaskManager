const BASE = "/tasks";

const handleResponse = async (res) => {
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
};

export const fetchTasks = (status) => {
  const url = status ? `${BASE}?status=${status}` : BASE;
  return fetch(url).then(handleResponse);
};

export const createTask = (title) =>
  fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then(handleResponse);

export const updateTask = (id, changes) =>
  fetch(`${BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  }).then(handleResponse);

export const deleteTask = (id) =>
  fetch(`${BASE}/${id}`, { method: "DELETE" }).then(handleResponse);
