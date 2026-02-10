import { useState } from "react";

function Todo() {
  const [newTodo, setNewTodo] = useState("");
  const [todo, setTodo] = useState([]);

  const handlesubmit = (e) => {
    e.preventDefault();
    if (newTodo.trim() !== "") {
      setTodo([...todo, { text: newTodo, completed: false }]);
      setNewTodo("");
    }
  };

  const handleToggle = (index) => {
    const newtodos = [...todo];
    newtodos[index].completed = !newtodos[index].completed;
    setTodo(newtodos);
  };

  return (
    <div className="container">
      <h1>Todo App</h1>

      <form onSubmit={handlesubmit} className="form">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Enter a task..."
        />
        <button type="submit">Add</button>
      </form>

      <ul className="list">
        {todo.map((item, index) => (
          <li key={index} className="list-item">
            <span className={item.completed ? "completed" : ""}>
              {item.text}
            </span>
            <button onClick={() => handleToggle(index)}>
              Toggle
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;