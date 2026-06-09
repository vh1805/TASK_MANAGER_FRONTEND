import React, { useState } from "react";
import { useTaskContext } from "../context/TaskContext";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const { handleAddTask, isAdding } = useTaskContext();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Task title cannot be empty");
      return;
    }

    try {
      await handleAddTask(title);
      setTitle("");
    } catch (err) {
      setError("Failed to add task. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="Enter a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isAdding}
        />
        <button className="btn btn-success" type="submit" disabled={isAdding}>
          {isAdding ? "Adding..." : "+ Add Task"}
        </button>
      </div>
      {error && <div className="text-danger mt-2 small">{error}</div>}
    </form>
  );
};

export default TaskForm;
