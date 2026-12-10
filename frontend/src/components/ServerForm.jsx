import { useEffect, useState } from "react";
import api from "../services/api";

function ServerForm({ editingTask, setEditingTask, loadTasks }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title || "");
      setDescription(editingTask.description || "");
      setCompleted(editingTask.completed || false);
    } else {
      setTitle("");
      setDescription("");
      setCompleted(false);
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { title, description, completed };
      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, payload);
        if (setEditingTask) setEditingTask(null);
      } else {
        await api.post("/tasks", payload);
      }
      setTitle("");
      setDescription("");
      setCompleted(false);
      if (loadTasks) loadTasks();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  const cancelEdit = () => {
    setTitle("");
    setDescription("");
    setCompleted(false);
    if (setEditingTask) setEditingTask(null);
  };

  return (
    <div className="form-container">
      <h2>{editingTask ? "Edit Task" : "Add Task"}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input type="text" placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        <label>
          <input type="checkbox" checked={completed} onChange={(e) => setCompleted(e.target.checked)} /> Completed
        </label>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{editingTask ? "Update Task" : "Add Task"}</button>
          {editingTask && <button type="button" className="btn btn-secondary" onClick={cancelEdit}>Cancel</button>}
        </div>
      </form>
    </div>
  );
}

export default ServerForm;
