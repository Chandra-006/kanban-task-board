import React from "react";

const TaskToolbar = ({
  searchText,
  setSearchText,
  statusFilter,
  setStatusFilter,
}) => {
  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-body">
        <div className="row g-2 align-items-center">
          {/* Search */}
          <div className="col-md-8">
            <input
              type="text"
              className="form-control"
              placeholder="🔍 Search tasks by title or description..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>

          {/* Filter */}
          <div className="col-md-4">
            <select
              className="form-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Status</option>
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskToolbar;
