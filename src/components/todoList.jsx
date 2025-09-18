import React from "react";
import todoItem from "./todoItem";

function todoList({ tasks, onToggle, onDelete, onUpdate }) {
  return (
    <ul>
      {tasks.map(task => (
        <todoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}