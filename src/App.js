import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "./features/todo/todoslice.js";

function App() {
  const [text, setText] = useState("");
  const todos = useSelector(state => state.todo.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch(addTodo(text));
      setText("");
    }
  };

  return (
    <div className="container">
      <h2>Redux Todo App</h2>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter todo..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo.id))}
            />

            <span onClick={() => dispatch(toggleTodo(todo.id))}>
              {todo.text}
            </span>

            <button
              className="delete-btn"
              onClick={() => dispatch(deleteTodo(todo.id))}
            >
              ❌
            </button>

          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
