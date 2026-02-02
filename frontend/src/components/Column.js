import React from "react";
import { useDrop } from "react-dnd";
import { ItemTypes } from "../dndTypes";

const Column = ({ title, onDropTask, children }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: ItemTypes.TASK,
    drop: (item) => onDropTask(item.id, title),
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const getHeaderColor = () => {
    if (title === "To Do") return "secondary";
    if (title === "In Progress") return "warning";
    if (title === "Done") return "success";
    return "dark";
  };

  return (
    <div
      ref={drop}
      className="card shadow-sm border-0"
      style={{
        minHeight: "500px",
        background: isOver ? "#f1f3f5" : "#ffffff",
        transition: "0.2s",
      }}
    >
      <div className={`card-header bg-${getHeaderColor()} text-white fw-bold`}>
        {title}
      </div>

      <div className="card-body" style={{ padding: "12px" }}>
        {children}
      </div>
    </div>
  );
};

export default Column;
