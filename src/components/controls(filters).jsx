import React from "react";

function Controls({ filter, setFilter, clearCompleted }) {
  return (
    <div className="controls">
      <button
        className={filter === "all" ? "active" : ""}
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        className={filter === "active" ? "active" : ""}
        onClick={() => setFilter("active")}
      >
        Active
      </button>
      <button
        className={filter === "completed" ? "active" : ""}
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>

      <button onClick={clearCompleted}>Clear Completed</button>
    </div>
  );
}