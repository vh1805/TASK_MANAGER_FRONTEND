import React, { createContext, useContext, useEffect, useState } from "react";
import taskService from "../services/taskService";
import { toast } from "react-toastify";

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (title) => {
    try {
      setIsAdding(true);
      const res = await taskService.createTask({ title });
      // show success toast (backend returns message)
      if (res && res?.message) toast.success(res.message);
      else toast.success("Task created successfully");
      await fetchTasks();
    } catch (err) {
      setError("Failed to add task. Please try again.");
      console.error(err);
    } finally {
      setIsAdding(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updatedTask = await taskService.updateTask(id, {
        status: newStatus,
      });
      await fetchTasks();
      toast.success(updatedTask?.message || "Task updated successfully");
    } catch (err) {
      setError("Failed to update task. Please try again.");
      console.error(err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      const res = await taskService.deleteTask(id);
      if (res && res.message) toast.success(res.message);
      else toast.success("Task deleted successfully");
      await fetchTasks();
    } catch (err) {
      setError("Failed to delete task. Please try again.");
      console.error(err);
    }
  };

  const clearError = () => setError(null);

  const todoTasks = tasks.filter((task) => task?.status === "todo");
  const doneTasks = tasks.filter((task) => task?.status === "done");

  return (
    <TaskContext.Provider
      value={{
        tasks,
        loading,
        error,
        isAdding,
        todoTasks,
        doneTasks,
        handleAddTask,
        handleStatusChange,
        handleDeleteTask,
        clearError,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};
