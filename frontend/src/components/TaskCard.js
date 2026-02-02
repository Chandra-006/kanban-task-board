import React, { useState } from "react";
import { useDrag } from "react-dnd";
import API from "../api/api";
import { ItemTypes } from "../dndTypes";
import { toast } from "react-toastify";

const TaskCard = ({ task, refreshTasks }) => {
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description || "",
    status: task.status,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.TASK,
    item: { id: task._id, status: task.status },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  const handleUpdate = async () => {
    try {
      await API.put(`/api/tasks/${task._id}`, formData);
      toast.success("Task updated ✅");
      setIsEditing(false);
      refreshTasks();
    } catch (error) {
      toast.error("Failed to update task ❌");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Delete this task?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/api/tasks/${task._id}`);
      toast.success("Task deleted ✅");
      refreshTasks();
    } catch (error) {
      toast.error("Failed to delete task ❌");
    }
  };

  return (
    <div
      ref={drag}
      className="card mb-3 border-0 shadow-sm"
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: "grab",
        borderLeft: "5px solid #0d6efd",
      }}
    >
      <div className="card-body p-3">
        {isEditing ? (
          <>
            <input
              className="form-control mb-2"
              name="title"
              value={formData.title}
              onChange={handleChange}
            />

            <textarea
              className="form-control mb-2"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="2"
            />

            <select
              className="form-select mb-2"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>

            <div className="d-flex gap-2">
              <button
                className="btn btn-success btn-sm w-50"
                onClick={handleUpdate}
              >
                Save
              </button>
              <button
                className="btn btn-secondary btn-sm w-50"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h6 className="fw-bold mb-1">{task.title}</h6>

            <p className="text-muted small mb-2">
              {task.description || "No description"}
            </p>

            <div className="d-flex justify-content-between">
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => setIsEditing(true)}
              >
                ✏️ Edit
              </button>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={handleDelete}
              >
                🗑️ Delete
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
