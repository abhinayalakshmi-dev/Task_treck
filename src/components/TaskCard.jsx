import React from "react";
import "./TaskCard.css";
import Tag from "./Tag";
import delete_icon from "../assets/delete.png";

const TaskCard = ({ title, tags = [], handleDelete }) => {
  return (
    <article className="task_card">
      <p className="task_text">{title}</p>
      <div className="task_bottom">
        <div className="task_card_icon">
          {tags.map((tag, index) => (
            <Tag key={index} tag_name={tag} selected={true} />
          ))}
        </div>
        <div className="task_delete" onClick={handleDelete}>
          <img className="delete_icon" src={delete_icon} />
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
