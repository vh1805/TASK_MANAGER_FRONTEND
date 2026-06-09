import React from "react";
import Column from "./Column";
import { useTaskContext } from "../context/TaskContext";

const TaskBoard = () => {
  const { todoTasks, doneTasks } = useTaskContext();

  return (
    <div className="row g-4">
      <Column title="📝 To Do" tasks={todoTasks} />
      <Column title="✅ Done" tasks={doneTasks} />
    </div>
  );
};

export default TaskBoard;
