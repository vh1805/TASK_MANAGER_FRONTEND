import React from "react";
import TaskCard from "./TaskCard";

const Column = ({ title, tasks }) => {
  return (
    <div className="col-md-6">
      <div className="card border-primary h-100">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">{title || ""}</h5>
          <small>{tasks?.length} task(s)</small>
        </div>
        <div className="card-body" style={{ minHeight: "400px" }}>
          {tasks?.length === 0 ? (
            <div className="text-muted text-center py-5">
              <p>No tasks yet</p>
            </div>
          ) : (
            tasks.map((task) => <TaskCard key={task?.id} task={task} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default Column;
