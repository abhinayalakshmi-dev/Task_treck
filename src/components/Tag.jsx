import React from "react";
import "./Tag.css";
const Tag = ({ tag_name, select, selected }) => {
  const tagStyle = {
    HTML: { backgroundColor: "#fda821" },
    CSS: { backgroundColor: "#15d4c8" },
    JavaScript: { backgroundColor: "#ffd12c" },
    React: { backgroundColor: "#4cdafc" },
    default: { backgroundColor: "#f9f9f9" },
  };
  return (
    <button
      style={selected ? tagStyle[tag_name] : tagStyle.default}
      type="button"
      className="tag"
      onClick={() => select && select(tag_name)}
    >
      {tag_name}
    </button>
  );
};

export default Tag;
