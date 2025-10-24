import React, { useState } from "react";
import "./TodoItem.css";

function TodoItem({ todo, toggleCompleted, editTodo, deleteTodo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.text);

  return (
    <div
      className={`todo-item ${todo.completed ? "completed-bg" : "pending-bg"}`}
    >
 <input
  type="checkbox"
  className="todo-checkbox"
  checked={todo.completed}
  onChange={toggleCompleted}
/>


      <input
        type="text"
        className={`todo-text ${
          isTodoEditable ? "editable" : ""
        } ${todo.completed ? "strike" : ""}`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />

      {/* Edit / Save Button */}
      <button
        className="icon-btn"
        onClick={() => {
          if (todo.completed) return;
          if (isTodoEditable) {
            editTodo();
          } else {
            setIsTodoEditable((prev) => !prev);
          }
        }}
        disabled={todo.completed}
      >
        {isTodoEditable ? "📁" : "✏️"}
      </button>

      {/* Delete Button */}
      <button
        className="icon-btn"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
