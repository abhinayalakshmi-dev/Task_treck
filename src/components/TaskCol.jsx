import React from "react";
import "./TaskCol.css";
import TaskCard from "./TaskCard";

const TaskCol = ({ title, img_icon, tasks, setTasks, status }) => {
  const handleDelete = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  return (
    <section className="task_col">
      <h2 className="task_heading">
        <img className="task_icon" src={img_icon} />
        {title}
      </h2>
      {tasks.map(
        (task, index) =>
          task.status === status && (
            <TaskCard
              key={task.id ?? index}
              title={task.task}
              tags={task.tags}
              handleDelete={() => handleDelete(task.id)}
            />
          ),
      )}
    </section>
  );
};

export default TaskCol;
