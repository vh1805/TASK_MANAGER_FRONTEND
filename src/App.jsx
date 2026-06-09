import React from "react";
import TaskBoard from "./components/TaskBoard";
import TaskForm from "./components/TaskForm";
import { TaskProvider, useTaskContext } from "./context/TaskContext";
import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

const InnerApp = () => {
  const { loading, error, isAdding, clearError } = useTaskContext();

  return (
    <div className="min-vh-100 bg-light py-5">
      <div className="container">
        <div className="mb-5">
          <h1 className="display-4 fw-bold text-primary mb-2">
            📌 Kanban Task Manager
          </h1>
          <p className="text-muted">
            Organize your tasks into two categories: To Do and Done
          </p>
        </div>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show">
            {error}
            <button
              type="button"
              className="btn-close"
              onClick={clearError}
            ></button>
          </div>
        )}

        <TaskForm />

        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading tasks...</p>
          </div>
        )}

        {!loading && <TaskBoard />}
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

const App = () => (
  <TaskProvider>
    <InnerApp />
  </TaskProvider>
);

export default App;
