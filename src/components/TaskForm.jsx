import React from "react";
import "./TaskForm.css";
import Tag from "./Tag";
import { useState, useEffect } from "react";

const TaskForm = ({ setTasks }) => {
  const [taskData, setTaskData] = useState({
    task: "",
    status: "todo",
    tags: [],
  });
  const checkTag = (tag) => {
    return taskData.tags.some((item) => item === tag);
  };
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setTaskData((prev) => {
      return { ...prev, [name]: value };
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!taskData.task.trim()) return;
    setTasks((prev) => [
      ...prev,
      { ...taskData, id: Date.now() },
    ]);
    setTaskData({ task: "", status: taskData.status, tags: [] });
  };
  const selectTag = (tag) => {
    if (taskData.tags.some((item) => item === tag)) {
      const filterTags = taskData.tags.filter((item) => item !== tag);
      setTaskData((prev) => {
        return { ...prev, tags: filterTags };
      });
    } else {
      setTaskData((prev) => {
        return { ...prev, tags: [...prev.tags, tag] };
      });
    }
  };

  return (
    <>
      <header className="app_header">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="task"
            value={taskData.task}
            className="task_input"
            placeholder="Enter your task"
            onChange={handleChange}
          ></input>
          <div className="choose_task">
            <div>
              <Tag
                tag_name="HTML"
                selected={checkTag("HTML")}
                select={selectTag}
              />
              <Tag
                tag_name="CSS"
                select={selectTag}
                selected={checkTag("CSS")}
              />
              <Tag
                tag_name="JavaScript"
                select={selectTag}
                selected={checkTag("JavaScript")}
              />
              <Tag
                tag_name="React"
                select={selectTag}
                selected={checkTag("React")}
              />
            </div>
            <div>
              <select
                className="task_status"
                name="status"
                onChange={handleChange}
              >
                <option value="todo">todo</option>
                <option value="doing">doing</option>
                <option value="completed">completed</option>
              </select>
              <button type="submit" className="task_submit">
                +Add Task
              </button>
            </div>
          </div>
        </form>
      </header>
    </>
  );
};

export default TaskForm;
