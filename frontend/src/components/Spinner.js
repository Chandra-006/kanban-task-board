import React from "react";

const Spinner = ({ text = "Loading..." }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-4">
      <div className="spinner-border" role="status"></div>
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
};

export default Spinner;
