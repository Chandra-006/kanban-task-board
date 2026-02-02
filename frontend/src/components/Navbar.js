import React from "react";

const Navbar = ({ onLogout }) => {
  return (
    <nav className="navbar navbar-dark bg-dark px-3 shadow-sm">
      <span className="navbar-brand fw-bold">✅ Kanban Task Board</span>

      <button className="btn btn-outline-light btn-sm" onClick={onLogout}>
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
