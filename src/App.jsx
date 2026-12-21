import React from "react";
import { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskCol from "./components/TaskCol";
import todo_icon from "./assets/direct-hit.png";
import doing_icon from "./assets/glowing-star.png";
import complete_icon from "./assets/check-mark-button.png";

const App = () => {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    console.log("Updated tasks:", tasks);
  }, [tasks]);
  return (
    <div className="app">
      <TaskForm setTasks={setTasks} />
      <main className="app_main">
        <TaskCol
          title="To do"
          img_icon={todo_icon}
          tasks={tasks}
          setTasks={setTasks}
          status="todo"
        />
        <TaskCol
          title="Doing"
          img_icon={doing_icon}
          tasks={tasks}
          setTasks={setTasks}
          status="doing"
        />
        <TaskCol
          title="Done"
          img_icon={complete_icon}
          tasks={tasks}
          setTasks={setTasks}
          status="completed"
        />
      </main>
    </div>
  );
};
export default App;
