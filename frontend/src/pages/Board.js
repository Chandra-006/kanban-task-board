import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import Column from "../components/Column";
import Navbar from "../components/Navbar";
import Spinner from "../components/Spinner";
import TaskToolbar from "../components/TaskToolbar";

// ✅ Toast
import { toast } from "react-toastify";

const Board = () => {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [movingTask, setMovingTask] = useState(false);

  // ✅ Search & Filter state
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

 const fetchTasks = useCallback(async () => {
  try {
    setLoading(true);
    const res = await API.get("/api/tasks");
    setTasks(res.data);
  } catch (error) {
    toast.error("Session expired. Please login again.");
    localStorage.removeItem("token");
    navigate("/login");
  } finally {
    setLoading(false);
  }
}, [navigate]);


  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const createTask = async (taskData) => {
    try {
      setLoading(true);
      await API.post("/api/tasks", taskData);
      toast.success("Task created ✅");
      fetchTasks();
    } catch (error) {
      toast.error("Failed to create task ❌");
    } finally {
      setLoading(false);
    }
  };

  const moveTask = async (taskId, newStatus) => {
    try {
      setMovingTask(true);
      await API.put(`/api/tasks/${taskId}`, { status: newStatus });
      toast.info(`Moved to ${newStatus} ✅`);
      fetchTasks();
    } catch (error) {
      toast.error("Failed to move task ❌");
    } finally {
      setMovingTask(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out ✅");
    navigate("/login");
  };

  // ✅ Apply Search + Status Filter
  const filteredTasks = useMemo(() => {
    const text = searchText.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(text) ||
        (task.description || "").toLowerCase().includes(text);

      const matchesStatus =
        statusFilter === "ALL" ? true : task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchText, statusFilter]);

  // ✅ Separate into columns after filtering
  const todoTasks = filteredTasks.filter((t) => t.status === "To Do");
  const inProgressTasks = filteredTasks.filter((t) => t.status === "In Progress");
  const doneTasks = filteredTasks.filter((t) => t.status === "Done");

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh" }}>
      <Navbar onLogout={handleLogout} />

      <div className="container py-4">
        {movingTask && (
          <div className="alert alert-warning shadow-sm">
            ⏳ Moving task...
          </div>
        )}

        <div className="row mb-4">
          <div className="col-lg-5">
            <TaskForm onTaskCreated={createTask} />
          </div>

          <div className="col-lg-7">
            <div className="alert alert-info shadow-sm">
              ✅ Drag tasks between columns to update status automatically.
            </div>

            <div className="d-flex gap-2 flex-wrap mb-3">
              <span className="badge bg-secondary p-2">
                To Do: {todoTasks.length}
              </span>
              <span className="badge bg-warning text-dark p-2">
                In Progress: {inProgressTasks.length}
              </span>
              <span className="badge bg-success p-2">
                Done: {doneTasks.length}
              </span>
            </div>

            {/* ✅ Search + Filter Toolbar */}
            <TaskToolbar
              searchText={searchText}
              setSearchText={setSearchText}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />
          </div>
        </div>

        {loading ? (
          <Spinner text="Fetching tasks..." />
        ) : (
          <div className="row g-3">
            <div className="col-md-4">
              <Column title="To Do" onDropTask={moveTask}>
                {todoTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    refreshTasks={fetchTasks}
                  />
                ))}
              </Column>
            </div>

            <div className="col-md-4">
              <Column title="In Progress" onDropTask={moveTask}>
                {inProgressTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    refreshTasks={fetchTasks}
                  />
                ))}
              </Column>
            </div>

            <div className="col-md-4">
              <Column title="Done" onDropTask={moveTask}>
                {doneTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    refreshTasks={fetchTasks}
                  />
                ))}
              </Column>
            </div>
          </div>
        )}

        {/* ✅ Optional message if no tasks found */}
        {!loading && filteredTasks.length === 0 && (
          <div className="alert alert-secondary text-center mt-4 shadow-sm">
            😕 No tasks found for your search/filter.
          </div>
        )}
      </div>
    </div>
  );
};

export default Board;
