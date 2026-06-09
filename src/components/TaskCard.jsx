import React from "react";
import { useTaskContext } from "../context/TaskContext";

const TaskCard = ({ task }) => {
  const { handleStatusChange, handleDeleteTask } = useTaskContext();

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h6 className="card-title mb-3">{task?.title || ""}</h6>
        <div className="d-flex gap-2">
          <button
            className="btn btn-sm btn-primary flex-grow-1"
            onClick={() =>
              handleStatusChange(
                task?.id,
                task?.status === "todo" ? "done" : "todo",
              )
            }
          >
            {task?.status === "todo" ? "✓ Mark Done" : "← Move Back"}
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDeleteTask(task?.id)}
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
